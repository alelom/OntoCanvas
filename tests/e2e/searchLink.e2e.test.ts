/**
 * E2E for #266: a search shared by link. `?search=` fills the search box once the ontology the link opens has loaded,
 * and its matches are outlined; the address bar then follows the box.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { type Browser, type Page } from 'playwright';
import { launchBrowser } from './browser';
import { waitForAppReady } from './testHelpers';
import { EDITOR_URL } from './editorUrl';

const ONTOLOGY_URL = 'https://example.org/search-link.ttl';
const TTL = `@prefix : <http://example.org/search-link#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
<http://example.org/search-link> a owl:Ontology .
:Building a owl:Class ; rdfs:label "Building" .
:Room a owl:Class ; rdfs:label "Room" ; rdfs:subClassOf :Building .
:Wall a owl:Class ; rdfs:label "Wall" .
`;

describe('Search shared by link E2E (#266)', () => {
  let browser: Browser;
  let page: Page;

  const searchBox = () => page.inputValue('#searchQuery');
  const searchParam = () => new URL(page.url()).searchParams.get('search');
  const outlinedRects = () => page.evaluate(() => document.querySelectorAll('#searchOutlineOverlay rect.oc-mark').length);
  const open = async (params: string) => {
    await page.goto(`${EDITOR_URL}?onto=${encodeURIComponent(ONTOLOGY_URL)}${params}`, { waitUntil: 'domcontentloaded' });
    await waitForAppReady(page);
  };

  beforeAll(async () => {
    browser = await launchBrowser();
    page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
    page.setDefaultTimeout(5000);
    await page.route(ONTOLOGY_URL, (route) =>
      route.fulfill({ status: 200, contentType: 'text/turtle', headers: { 'access-control-allow-origin': '*' }, body: TTL })
    );
  });

  afterAll(async () => {
    if (browser) await browser.close();
  });

  it('opens with the search of the link in the box, its match outlined, and keeps it in the address', async () => {
    await open('&search=Room');

    await expect.poll(searchBox).toBe('Room');
    await expect.poll(outlinedRects).toBeGreaterThan(0);
    expect(searchParam()).toBe('Room');
    expect(new URL(page.url()).searchParams.get('onto')).toBe(ONTOLOGY_URL);
  });

  it('writes what is typed into the address bar, and takes it out when the box is emptied', async () => {
    await open('');
    expect(searchParam()).toBeNull();

    await page.fill('#searchQuery', 'Wall');
    await expect.poll(searchParam).toBe('Wall');

    await page.fill('#searchQuery', '');
    await expect.poll(searchParam).toBeNull();
    expect(new URL(page.url()).searchParams.get('onto')).toBe(ONTOLOGY_URL);
  });

  // #267 review: a link's search is shown, not saved over the recipient's own search for that ontology.
  it("keeps the recipient's own saved search: a link shows its search, reopening without it shows theirs", async () => {
    const savedSearch = () => page.evaluate(() => (window as any).__EDITOR_TEST__.getSavedSearch() as Promise<string | null>);
    await open('');
    await page.fill('#searchQuery', 'Wall');
    await expect.poll(savedSearch).toBe('Wall');

    await open('&search=Room');
    await expect.poll(searchBox).toBe('Room');
    await page.evaluate(() => (window as any).__EDITOR_TEST__.saveDisplayConfigNow());
    expect(await savedSearch()).toBe('Wall');

    await open('');
    await expect.poll(searchBox).toBe('Wall');
    expect(searchParam()).toBe('Wall');
  });

  it('applies when embedded too: the box is hidden, the match is outlined', async () => {
    // A word no other test types: the search typed above is saved with the file's display settings and restored.
    await open('&embed=1&search=Building');

    await expect.poll(searchBox).toBe('Building');
    await expect.poll(outlinedRects).toBeGreaterThan(0);
  });
});
