// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi, type Mock } from 'vitest';
import { attachTouchGestures, LONG_PRESS_MS, touchCentroid, pannedViewPosition, type TouchGestureView } from './touchGestures';

type Point = { clientX: number; clientY: number };

/** A touch event with the touches still on the screen; jsdom has no Touch constructor, so `touches` is set by hand. */
function touch(container: HTMLElement, type: string, touches: Point[]): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'touches', { value: touches });
  container.dispatchEvent(event);
  return event;
}

function fakeView(scale = 2): TouchGestureView & { position: { x: number; y: number } } {
  const view = {
    position: { x: 100, y: 50 },
    getViewPosition: () => ({ ...view.position }),
    getScale: () => scale,
    moveTo: vi.fn((options: { position: { x: number; y: number } }) => {
      view.position = { ...options.position };
    }),
  };
  return view;
}

describe('touchCentroid and pannedViewPosition', () => {
  it('is the mean of the touches', () => {
    expect(touchCentroid([{ clientX: 0, clientY: 0 }, { clientX: 10, clientY: 20 }])).toEqual({ x: 5, y: 10 });
  });

  it('moves the view against the fingers, in canvas units', () => {
    // Fingers 20px right at scale 2: the canvas follows them, so the view centre moves 10 canvas units left.
    expect(pannedViewPosition({ x: 100, y: 50 }, { x: 20, y: -10 }, 2)).toEqual({ x: 90, y: 55 });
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
