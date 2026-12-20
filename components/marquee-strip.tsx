"use client";

import { useRef } from "react";

const VISIBLE_SLOTS = 4;

/**
 * Animation, pausing and tooltips are pure CSS (see .marquee-* in globals.css).
 * This island only adds two behaviours CSS can't express:
 * - data-instant: once a tooltip is open, the next hovered logo opens with no transition.
 * - on focus, shifts the paused animation so the focused logo is inside the visible 4 slots.
 */
export function MarqueeStrip({ children }: { children: React.ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const hovered = useRef<Element | null>(null);

  return (
    <div
      ref={viewport}
      className="marquee"
      onPointerOver={(e) => {
        const el = viewport.current;
        const logo = (e.target as Element).closest(".marquee-logo");
        if (!el || !logo || logo === hovered.current) return;
        if (hovered.current) el.dataset.instant = "true";
        hovered.current = logo;
      }}
      onPointerLeave={() => {
        hovered.current = null;
        if (viewport.current) delete viewport.current.dataset.instant;
      }}
      onFocus={(e) => {
        const track = viewport.current?.querySelector(".marquee-track");
        const slot = (e.target as Element).closest(".marquee-slot");
        const animation = track?.getAnimations()[0];
        if (!track || !slot?.parentElement || !animation) return;
        const count = slot.parentElement.children.length;
        const index = Array.prototype.indexOf.call(slot.parentElement.children, slot);
        const duration = Number(animation.effect?.getTiming().duration);
        const offset = ((Number(animation.currentTime) % duration) / duration) * count;
        const position = index - offset;
        let target = offset;
        if (position < 0) target = index;
        else if (position > VISIBLE_SLOTS - 1) target = index - (VISIBLE_SLOTS - 1);
        if (target !== offset) animation.currentTime = (target / count) * duration;
      }}
    >
      <div className="marquee-track">{children}</div>
    </div>
  );
}
