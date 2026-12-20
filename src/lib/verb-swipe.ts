import { type PointerEvent, useRef } from 'react';

/** Shortest horizontal travel, in CSS pixels, that counts as a swipe. */
const MIN_DISTANCE = 48;

type Start = { x: number; y: number; pointerId: number };

/**
 * Pointer handlers that call `onSwipe(1)` for a left swipe and `onSwipe(-1)` for a right one.
 * Touch only. Pair with `touch-action: pan-y` so vertical scrolling stays with the browser.
 */
export function useVerbSwipe(onSwipe: (step: 1 | -1) => void) {
  const start = useRef<Start | null>(null);

  return {
    onPointerDown(event: PointerEvent) {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      start.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    },
    onPointerUp(event: PointerEvent) {
      const begin = start.current;
      start.current = null;
      if (!begin || begin.pointerId !== event.pointerId) return;
      const dx = event.clientX - begin.x;
      const dy = event.clientY - begin.y;
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      onSwipe(dx < 0 ? 1 : -1);
    },
    onPointerCancel() {
      start.current = null;
    },
  };
}
