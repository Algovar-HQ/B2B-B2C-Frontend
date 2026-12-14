// coding-standard: maintained
"use client";

import { useRef, type TouchEvent } from "react";

/** Shortest sideways move, in pixels, that counts as a swipe. */
const MIN_DISTANCE = 40;

/**
 * Touch handlers for a track: a swipe to the left calls `onSwipe(1)`, to the right `onSwipe(-1)`. A move that is more
 * vertical than sideways is left to the page, which scrolls.
 */
export function useSwipe(onSwipe: (direction: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart: (event: TouchEvent) => {
      const touch = event.touches[0];
      start.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd: (event: TouchEvent) => {
      const touch = event.changedTouches[0];
      const origin = start.current;
      start.current = null;
      if (!touch || !origin) return;
      const distanceX = touch.clientX - origin.x;
      const distanceY = touch.clientY - origin.y;
      if (Math.abs(distanceX) < MIN_DISTANCE || Math.abs(distanceX) < Math.abs(distanceY)) return;
      onSwipe(distanceX < 0 ? 1 : -1);
    },
  };
}
