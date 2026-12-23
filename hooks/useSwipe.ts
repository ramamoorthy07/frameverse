"use client";

import { useRef } from "react";

interface SwipeHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeDown?: () => void;
  /** Return false to ignore swipes, e.g. while zoomed in. */
  enabled?: boolean;
  threshold?: number;
}

export function useSwipe({ onSwipeLeft, onSwipeRight, onSwipeDown, enabled = true, threshold = 50 }: SwipeHandlers) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart: (event: React.TouchEvent) => {
      if (!enabled || event.touches.length !== 1) return;
      start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    },
    onTouchEnd: (event: React.TouchEvent) => {
      if (!enabled || !start.current) return;
      const dx = event.changedTouches[0].clientX - start.current.x;
      const dy = event.changedTouches[0].clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
        if (dx < 0) onSwipeLeft?.();
        else onSwipeRight?.();
      } else if (dy > threshold * 1.6) {
        onSwipeDown?.();
      }
    },
  };
}
