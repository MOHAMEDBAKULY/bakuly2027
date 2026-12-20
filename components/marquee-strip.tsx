"use client";

import { useRef } from "react";

const VISIBLE_SLOTS = 4;

/**
 * Marquee pause is CSS. This island only shifts the paused animation on focus
 * so the focused logo stays inside the visible 4 slots.
 */
export function MarqueeStrip({ children }: { children: React.ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={viewport}
      className="marquee"
      onFocus={(e) => {
        const el = viewport.current;
        const logo = (e.target as Element).closest<HTMLElement>(".marquee-logo");
        const track = el?.querySelector(".marquee-track");
        const slot = logo?.closest(".marquee-slot");
        const animation = track?.getAnimations()[0];
        if (el && slot?.parentElement && animation) {
          const count = slot.parentElement.children.length;
          const index = Array.prototype.indexOf.call(slot.parentElement.children, slot);
          const timing = animation.effect?.getComputedTiming();
          const duration = Number(timing?.duration);
          // progress is null during the initial rest (animation-delay), i.e. still at the first frame.
          const delay = Number(timing?.delay ?? 0);
          const offset = (timing?.progress ?? 0) * count;
          const position = index - offset;
          let target = offset;
          if (position < 0) target = index;
          else if (position > VISIBLE_SLOTS - 1) target = index - (VISIBLE_SLOTS - 1);
          if (target !== offset) animation.currentTime = delay + (target / count) * duration;
        }
        if (!logo || animation) return;
        // Reduced motion: the strip scrolls. Bring the focused logo into view.
        requestAnimationFrame(() => {
          logo.scrollIntoView({ block: "nearest", inline: "nearest" });
        });
      }}
    >
      <div className="marquee-track">{children}</div>
    </div>
  );
}
