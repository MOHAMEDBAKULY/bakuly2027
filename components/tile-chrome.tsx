"use client";

import { useRef, type TouchEvent } from "react";

/** Image tiles: the outer card is the only frame; media is clipped to its radius. */
export const mediaCard = "relative min-h-0 overflow-hidden rounded-2xl border border-line bg-card";

/** Slide count only: small type, readable on any artwork. */
export function TileCount({
  index,
  count,
  placement = "bottom-right",
}: {
  index: number;
  count: number;
  placement?: "bottom-right" | "footer-center";
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-1.5 z-20 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.88)] px-1.5 py-0.5 font-mono text-2xs tabular-nums text-[#F2F2F2] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md ${
        placement === "footer-center" ? "left-1/2 -translate-x-1/2" : "right-1.5"
      }`}
    >
      {index + 1} / {count}
    </span>
  );
}

const SWIPE_PX = 40;

/** Horizontal swipe for overlay pagers. Vertical pans stay with the page. */
export function useOverlaySwipe(onSwipe: (dir: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart: (e: TouchEvent) => {
      const t = e.changedTouches[0];
      start.current = t ? { x: t.clientX, y: t.clientY } : null;
    },
    onTouchEnd: (e: TouchEvent) => {
      const origin = start.current;
      start.current = null;
      const t = e.changedTouches[0];
      if (!origin || !t) return;
      const dx = t.clientX - origin.x;
      const dy = t.clientY - origin.y;
      if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
      onSwipe(dx < 0 ? 1 : -1);
    },
  };
}
