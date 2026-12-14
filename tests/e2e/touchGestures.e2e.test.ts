/**
 * Touch screens (#256): two fingers pan the view, one finger does not, and touch and hold opens the context menu.
 * The touches are real touch events, sent through Chromium's DevTools protocol.
 */
import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { type Browser, type Page, type CDPSession } from 'playwright';
import { launchBrowser } from './browser';
import { openEditorWithTtl, waitForGraphRender } from './testHelpers';

const TTL = `@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix ex: <http://example.org/touch#> .
<http://example.org/touch> a owl:Ontology .
ex:Alpha a owl:Class ; rdfs:label "Alpha" .
ex:Beta a owl:Class ; rdfs:label "Beta" ; rdfs:subClassOf ex:Alpha .
`;

type Point = { x: number; y: number };

describe('Touch gestures on the canvas E2E', () => {
  let browser: Browser;
  let page: Page;
  let cdp: CDPSession;

  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: Point[]) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map((p, id) => ({ ...p, id })) });

  /** Two fingers, or one, moved from `from` by `by` in a few steps, then lifted. */
  const drag = async (from: Point[], by: Point) => {
    await touch('touchStart', from);
    for (let step = 1; step <= 5; step++) {
      await touch('touchMove', from.map((p) => ({ x: p.x + (by.x * step) / 5, y: p.y + (by.y * step) / 5 })));
    }
    await touch('touchEnd', []);
  };

  const viewPosition = () => page.evaluate(() => (window as any).__EDITOR_TEST__.getNetwork().getViewPosition() as Point);
  const scale = () => page.evaluate(() => (window as any).__EDITOR_TEST__.getNetwork().getScale() as number);
  const menuVisible = () =>
    page.evaluate(() => {
      const menu = document.getElementById('contextMenu');
      return !!menu && menu.style.display !== 'none';
    });
  /** A point of empty canvas: the top left corner of the graph area, which the fitted graph leaves empty. */
  const emptyCanvasPoint = () =>
    page.evaluate(() => {
      const rect = document.getElementById('network')!.getBoundingClientRect();
      return { x: rect.left + 30, y: rect.top + 30 };
    });

  beforeAll(async () => {
    browser = await launchBrowser();
    const context = await browser.newContext({ viewport: { width: 1200, height: 800 }, hasTouch: true });
    page = await context.newPage();
    page.setDefaultTimeout(5000);
    cdp = await context.newCDPSession(page);
    await openEditorWithTtl(page, TTL);
    await waitForGraphRender(page);
  });

  afterAll(async () => {
    if (browser) await browser.close();
  });

  beforeEach(async () => {
    await page.keyboard.press('Escape');
  });

  it('pans the view with a two-finger drag', async () => {
    const start = await emptyCanvasPoint();
    const before = await viewPosition();
    const zoom = await scale();

    await drag([start, { x: start.x + 60, y: start.y }], { x: 100, y: 40 });

    const after = await viewPosition();
    // The canvas follows the fingers, so the view centre moves the other way, in canvas units.
    expect(after.x).toBeCloseTo(before.x - 100 / zoom, 0);
    expect(after.y).toBeCloseTo(before.y - 40 / zoom, 0);
  });

  it('does not pan with a one-finger drag on empty canvas', async () => {
    const start = await emptyCanvasPoint();
    const before = await viewPosition();

    await drag([start], { x: 100, y: 40 });

    expect(await viewPosition()).toEqual(before);
  });

  it("opens a node's context menu on touch and hold, and keeps it open when the finger lifts", async () => {
    const beta = await page.evaluate(() => {
      const net = (window as any).__EDITOR_TEST__.getNetwork();
      const id = (window as any).__EDITOR_TEST__.getRawData().nodes.find((n: { label: string }) => n.label === 'Beta').id;
      const dom = net.canvasToDOM(net.getPositions([id])[id]);
      const rect = document.getElementById('network')!.getBoundingClientRect();
      return { x: rect.left + dom.x, y: rect.top + dom.y };
    });

    await touch('touchStart', [beta]);
    await expect.poll(menuVisible).toBe(true);
    await touch('touchEnd', []);

    // The menu is the node's: it offers to select its parents.
    await page.locator('#contextMenu').getByText('Select all parents', { exact: false }).waitFor({ state: 'visible' });
    // Two frames after the lift, a click it had turned into would have closed the menu.
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    expect(await menuVisible()).toBe(true);
  });
});
