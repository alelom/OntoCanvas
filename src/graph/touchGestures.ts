/**
 * Touch gestures on the canvas (#256), for the gestures a touch screen cannot make with a mouse:
 * - two fingers drag the view (the mouse pans with the right button). vis-network still zooms on a pinch, so one
 *   gesture can pan and zoom. One finger is left alone: it moves a node, and a drag on empty canvas is kept for a
 *   later selection window;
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

/** The view centre after the fingers moved by `delta` screen pixels: the canvas follows the fingers. */
export function pannedViewPosition(viewPosition: Point, delta: Point, scale: number): Point {
  return { x: viewPosition.x - delta.x / scale, y: viewPosition.y - delta.y / scale };
}

/** The gestures attached to each container, so that the graph drawn next in it replaces them rather than adding more. */
const detachers = new WeakMap<HTMLElement, () => void>();

export function attachTouchGestures(
  view: TouchGestureView,
  container: HTMLElement,
  handlers: { onLongPress: (clientX: number, clientY: number) => void; onPan?: () => void }
): void {
  detachers.get(container)?.();

  let panFrom: Point | null = null;
  let holdFrom: Point | null = null;
  let holdTimer: ReturnType<typeof setTimeout> | undefined;
  let held = false;

  const cancelHold = () => {
    clearTimeout(holdTimer);
    holdFrom = null;
  };

  const onTouchStart = (e: TouchEvent) => {
    cancelHold();
    // A second finger starts a pan from where the two fingers are now, whatever the first did before.
    panFrom = e.touches.length === 2 ? touchCentroid(e.touches) : null;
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
    if (!panFrom || e.touches.length !== 2) return;
    const to = touchCentroid(e.touches);
    // The scale read now keeps the zoom vis-network applied for a pinch in the same gesture.
    const scale = view.getScale();
    view.moveTo({
      position: pannedViewPosition(view.getViewPosition(), { x: to.x - panFrom.x, y: to.y - panFrom.y }, scale),
      scale,
      animation: false,
    });
    panFrom = to;
    handlers.onPan?.();
  };

  const onTouchEnd = (e: TouchEvent) => {
    cancelHold();
    panFrom = e.touches.length === 2 ? touchCentroid(e.touches) : null;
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
