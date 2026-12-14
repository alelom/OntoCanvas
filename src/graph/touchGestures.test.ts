// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi, type Mock } from 'vitest';
import { attachTouchGestures, ignoreTouchHold, LONG_PRESS_MS, touchCentroid, anchoredViewPosition, type TouchGestureView } from './touchGestures';

type Point = { clientX: number; clientY: number };

/** A touch event with the touches still on the screen; jsdom has no Touch constructor, so `touches` is set by hand. */
function touch(container: HTMLElement, type: string, touches: Point[]): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'touches', { value: touches });
  container.dispatchEvent(event);
  return event;
}

/** A view whose centre is at the container's top left corner (jsdom lays nothing out), at `scale`. */
function fakeView(scale = 2): TouchGestureView & { position: { x: number; y: number }; scale: number } {
  const view = {
    position: { x: 100, y: 50 },
    scale,
    getViewPosition: () => ({ ...view.position }),
    getScale: () => view.scale,
    DOMtoCanvas: (dom: { x: number; y: number }) => ({ x: view.position.x + dom.x / view.scale, y: view.position.y + dom.y / view.scale }),
    moveTo: vi.fn((options: { position: { x: number; y: number } }) => {
      view.position = { ...options.position };
    }),
  };
  return view;
}

describe('touchCentroid and anchoredViewPosition', () => {
  it('is the mean of the touches', () => {
    expect(touchCentroid([{ clientX: 0, clientY: 0 }, { clientX: 10, clientY: 20 }])).toEqual({ x: 5, y: 10 });
  });

  it('moves the view so that the anchor is under the fingers again', () => {
    // The fingers are now over the graph's (110, 45), and were over (100, 50): the view moves by the difference.
    expect(anchoredViewPosition({ x: 100, y: 50 }, { x: 110, y: 45 }, { x: 100, y: 50 })).toEqual({ x: 90, y: 55 });
  });
});

describe('attachTouchGestures', () => {
  let container: HTMLElement;
  let view: ReturnType<typeof fakeView>;
  let onLongPress: Mock<(clientX: number, clientY: number) => void>;

  beforeEach(() => {
    vi.useFakeTimers();
    container = document.createElement('div');
    document.body.appendChild(container);
    view = fakeView();
    onLongPress = vi.fn<(clientX: number, clientY: number) => void>();
    attachTouchGestures(view, container, { onLongPress });
  });

  afterEach(() => {
    container.remove();
    vi.useRealTimers();
  });

  describe('two-finger pan', () => {
    it('pans the view by the movement of the two fingers', () => {
      touch(container, 'touchstart', [{ clientX: 10, clientY: 10 }, { clientX: 30, clientY: 10 }]);
      touch(container, 'touchmove', [{ clientX: 30, clientY: 0 }, { clientX: 50, clientY: 0 }]);
      // Centroid moved (+20, -10) at scale 2: the view centre moves (-10, +5).
      expect(view.position).toEqual({ x: 90, y: 55 });
      touch(container, 'touchmove', [{ clientX: 40, clientY: 0 }, { clientX: 60, clientY: 0 }]);
      expect(view.position).toEqual({ x: 85, y: 55 });
    });

    it('keeps the graph under the fingers when another handler moved the view in the same move (vis-network on a pinch)', () => {
      touch(container, 'touchstart', [{ clientX: 10, clientY: 10 }, { clientX: 30, clientY: 10 }]);
      // vis-network's pinch moved the view by (7, 3) before the move reached the gestures.
      view.position = { x: 107, y: 53 };
      touch(container, 'touchmove', [{ clientX: 30, clientY: 0 }, { clientX: 50, clientY: 0 }]);
      // The same place as without the other handler: the graph's point under the fingers is the one they came down on.
      expect(view.position).toEqual({ x: 90, y: 55 });
    });

    it('keeps the graph under the fingers through a pinch and a pan in the same move', () => {
      // The fingers come down around (20, 10), over the graph's (110, 55) at scale 2.
      touch(container, 'touchstart', [{ clientX: 10, clientY: 10 }, { clientX: 30, clientY: 10 }]);
      // vis-network zooms to 4 around the fingers' new centre, (120, 10): the graph's point there stays put.
      const pivot = view.DOMtoCanvas({ x: 120, y: 10 });
      view.scale = 4;
      view.position = { x: pivot.x - 120 / 4, y: pivot.y - 10 / 4 };
      touch(container, 'touchmove', [{ clientX: 90, clientY: 0 }, { clientX: 150, clientY: 20 }]);

      expect(view.DOMtoCanvas({ x: 120, y: 10 })).toEqual({ x: 110, y: 55 });
      expect(view.moveTo).toHaveBeenLastCalledWith(expect.objectContaining({ scale: 4 }));
    });

    it('keeps the zoom another handler set during the gesture', () => {
      touch(container, 'touchstart', [{ clientX: 0, clientY: 0 }, { clientX: 20, clientY: 0 }]);
      touch(container, 'touchmove', [{ clientX: 10, clientY: 0 }, { clientX: 30, clientY: 0 }]);
      expect(view.moveTo).toHaveBeenLastCalledWith(expect.objectContaining({ scale: 2, animation: false }));
    });

    it('does not pan with one finger: that drag is kept for nodes and a later selection window', () => {
      touch(container, 'touchstart', [{ clientX: 10, clientY: 10 }]);
      touch(container, 'touchmove', [{ clientX: 60, clientY: 60 }]);
      expect(view.moveTo).not.toHaveBeenCalled();
    });

    it('does not jump when the second finger lands after the first has moved', () => {
      touch(container, 'touchstart', [{ clientX: 10, clientY: 10 }]);
      touch(container, 'touchmove', [{ clientX: 40, clientY: 10 }]);
      touch(container, 'touchstart', [{ clientX: 40, clientY: 10 }, { clientX: 80, clientY: 10 }]);
      expect(view.moveTo).not.toHaveBeenCalled();
      touch(container, 'touchmove', [{ clientX: 44, clientY: 10 }, { clientX: 84, clientY: 10 }]);
      expect(view.position).toEqual({ x: 98, y: 50 });
    });

    it('stops when a finger lifts, and starts afresh when two are down again', () => {
      touch(container, 'touchstart', [{ clientX: 0, clientY: 0 }, { clientX: 20, clientY: 0 }]);
      touch(container, 'touchend', [{ clientX: 0, clientY: 0 }]);
      touch(container, 'touchmove', [{ clientX: 50, clientY: 0 }]);
      touch(container, 'touchstart', [{ clientX: 50, clientY: 0 }, { clientX: 90, clientY: 0 }]);
      expect(view.moveTo).not.toHaveBeenCalled();
    });
  });

  describe('touch and hold', () => {
    it('opens the context menu where the finger is held', () => {
      touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }]);
      vi.advanceTimersByTime(LONG_PRESS_MS - 1);
      expect(onLongPress).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(onLongPress).toHaveBeenCalledWith(40, 70);
    });

    it('allows the small movement of a finger held still', () => {
      touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }]);
      touch(container, 'touchmove', [{ clientX: 44, clientY: 73 }]);
      vi.advanceTimersByTime(LONG_PRESS_MS);
      expect(onLongPress).toHaveBeenCalledTimes(1);
    });

    it.each([
      ['the finger moves', () => touch(container, 'touchmove', [{ clientX: 70, clientY: 70 }])],
      ['the finger lifts early', () => touch(container, 'touchend', [])],
      ['the touch is cancelled', () => touch(container, 'touchcancel', [])],
      ['a second finger lands', () => touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }, { clientX: 90, clientY: 70 }])],
    ])('does not open when %s', (_what, interrupt) => {
      touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }]);
      interrupt();
      vi.advanceTimersByTime(LONG_PRESS_MS * 2);
      expect(onLongPress).not.toHaveBeenCalled();
    });

    it('stops the lift after a hold from counting as a tap, and only that lift', () => {
      touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }]);
      vi.advanceTimersByTime(LONG_PRESS_MS);
      expect(touch(container, 'touchend', []).defaultPrevented).toBe(true);

      touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }]);
      expect(touch(container, 'touchend', []).defaultPrevented).toBe(false);
    });
  });

  it('replaces the gestures attached earlier to the same container, so a new graph does not pan twice', () => {
    const second = fakeView();
    attachTouchGestures(second, container, { onLongPress });
    touch(container, 'touchstart', [{ clientX: 0, clientY: 0 }, { clientX: 20, clientY: 0 }]);
    touch(container, 'touchmove', [{ clientX: 10, clientY: 0 }, { clientX: 30, clientY: 0 }]);
    expect(view.moveTo).not.toHaveBeenCalled();
    expect(second.moveTo).toHaveBeenCalledTimes(1);

    touch(container, 'touchend', []);
    touch(container, 'touchstart', [{ clientX: 40, clientY: 70 }]);
    vi.advanceTimersByTime(LONG_PRESS_MS);
    expect(onLongPress).toHaveBeenCalledTimes(1);
  });
});

describe('ignoreTouchHold', () => {
  // vis-network's own "press" (about 250 ms) adds the node under the finger to the selection and emits a click, before the
  // menu opens: a right click does neither, and the click would open the Add Node dialog in add-node mode.
  const network = () => {
    const onHold = vi.fn();
    return { net: { body: { eventListeners: { onHold } } }, onHold };
  };

  it.each(['touch', 'pen'])('drops the hold vis-network reacts to for a %s press', (pointerType) => {
    const { net, onHold } = network();
    ignoreTouchHold(net);
    net.body.eventListeners.onHold({ pointerType });
    expect(onHold).not.toHaveBeenCalled();
  });

  it('keeps it for the mouse', () => {
    const { net, onHold } = network();
    ignoreTouchHold(net);
    const event = { pointerType: 'mouse' };
    net.body.eventListeners.onHold(event);
    expect(onHold).toHaveBeenCalledWith(event);
  });
});
