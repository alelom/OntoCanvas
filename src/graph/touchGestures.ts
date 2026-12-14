/**
 * Touch gestures on the canvas (#256), for the gestures a touch screen cannot make with a mouse:
 * - two fingers drag the view (the mouse pans with the right button): the point of the graph under the fingers stays
 *   under them. vis-network still zooms on a pinch, so one gesture can pan and zoom. One finger is left alone: it moves
 *   a node, and a drag on empty canvas is kept for a later selection window;
 * - touch and hold opens the context menu, as a right click does. iOS/iPadOS fires no `contextmenu` on a long press.
 */

/** How long a finger is held still before the context menu opens. */
export const LONG_PRESS_MS = 500;
/** How far a held finger may drift, in CSS pixels, and still count as held still. */
const LONG_PRESS_SLOP_PX = 10;

type Point = { x: number; y: number };
type TouchPoint = { clientX: number; clientY: number };

/** The part of the vis-network Network the gestures use. */
export interface TouchGestureView {
  getViewPosition(): Point;
  getScale(): number;
  moveTo(options: { position: Point; scale: number; animation: false }): void;
  /** The graph's point at a point of the container (CSS pixels from its top left corner). */
  DOMtoCanvas(point: Point): Point;
}

export function touchCentroid(touches: ArrayLike<TouchPoint>): Point {
  let x = 0;
  let y = 0;
  for (let i = 0; i < touches.length; i++) {
    x += touches[i].clientX;
    y += touches[i].clientY;
  }
  return { x: x / touches.length, y: y / touches.length };
}

/** The view centre that brings `anchor`, a point of the graph, to where `underFingers` is now: the graph follows the fingers. */
export function anchoredViewPosition(viewPosition: Point, underFingers: Point, anchor: Point): Point {
  return { x: viewPosition.x - (underFingers.x - anchor.x), y: viewPosition.y - (underFingers.y - anchor.y) };
}

/** The part of vis-network's Network that reacts to a held pointer. */
export interface VisHoldListeners {
  body: { eventListeners: { onHold: (event: { pointerType?: string }) => void } };
}

/**
 * vis-network's own reaction to a held pointer (Hammer's "press", about 250 ms), for the mouse only. On a touch screen it
 * would, before the context menu opens, add the node under the finger to the selection (`multiselect`) and emit a
 * `click`, which in add-node mode opens the Add Node dialog. A right click does neither. vis-network looks the listener
 * up on each press, as its own manipulation mode does when it swaps it.
 */
export function ignoreTouchHold(net: VisHoldListeners): void {
  const listeners = net.body.eventListeners;
  const onHold = listeners.onHold;
  listeners.onHold = (event) => {
    if (event.pointerType === 'mouse') onHold(event);
  };
}

/** The gestures attached to each container, so that the graph drawn next in it replaces them rather than adding more. */
const detachers = new WeakMap<HTMLElement, () => void>();

export function attachTouchGestures(
  view: TouchGestureView,
  container: HTMLElement,
  handlers: { onLongPress: (clientX: number, clientY: number) => void; onPan?: () => void }
): void {
  detachers.get(container)?.();

  /** The point of the graph under the two fingers when they came down. */
  let panAnchor: Point | null = null;
  let holdFrom: Point | null = null;
  let holdTimer: ReturnType<typeof setTimeout> | undefined;
  let held = false;

  /** The graph's point under the centroid of `touches`, at the view as it is now. */
  const graphPointUnder = (touches: ArrayLike<TouchPoint>) => {
    const centroid = touchCentroid(touches);
    const rect = container.getBoundingClientRect();
    return view.DOMtoCanvas({ x: centroid.x - rect.left, y: centroid.y - rect.top });
  };

  const cancelHold = () => {
    clearTimeout(holdTimer);
    holdFrom = null;
  };

  const onTouchStart = (e: TouchEvent) => {
    cancelHold();
    // A second finger starts a pan from where the two fingers are now, whatever the first did before.
    panAnchor = e.touches.length === 2 ? graphPointUnder(e.touches) : null;
    if (e.touches.length !== 1) return;
    const { clientX, clientY } = e.touches[0];
    holdFrom = { x: clientX, y: clientY };
    holdTimer = setTimeout(() => {
      holdFrom = null;
      held = true;
      handlers.onLongPress(clientX, clientY);
    }, LONG_PRESS_MS);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (holdFrom && e.touches.length === 1) {
      const { clientX, clientY } = e.touches[0];
      if (Math.hypot(clientX - holdFrom.x, clientY - holdFrom.y) > LONG_PRESS_SLOP_PX) cancelHold();
    }
    if (!panAnchor || e.touches.length !== 2) return;
    // The view is read now, after vis-network handled the same move as a pinch (pointer events come before touch events):
    // its zoom is kept, and whatever it moved, the anchor is brought back under the fingers.
    view.moveTo({
      position: anchoredViewPosition(view.getViewPosition(), graphPointUnder(e.touches), panAnchor),
      scale: view.getScale(),
      animation: false,
    });
    handlers.onPan?.();
  };

  const onTouchEnd = (e: TouchEvent) => {
    cancelHold();
    panAnchor = e.touches.length === 2 ? graphPointUnder(e.touches) : null;
    // The lift that ends a hold opened the menu: it is not also a tap, which would select or close the menu.
    if (held && e.cancelable) e.preventDefault();
    held = false;
  };

  container.addEventListener('touchstart', onTouchStart, { passive: true });
  container.addEventListener('touchmove', onTouchMove, { passive: true });
  container.addEventListener('touchend', onTouchEnd);
  container.addEventListener('touchcancel', onTouchEnd);
  detachers.set(container, () => {
    cancelHold();
    container.removeEventListener('touchstart', onTouchStart);
    container.removeEventListener('touchmove', onTouchMove);
    container.removeEventListener('touchend', onTouchEnd);
    container.removeEventListener('touchcancel', onTouchEnd);
  });
}
