"use client";

import { useRef } from "react";

const VISIBLE_SLOTS = 4;
/** Matches the 6% mask fade on .marquee. */
const EDGE_FADE = 0.06;

/** Shift the tooltip horizontally so it stays clear of the marquee's faded, clipped edges. */
function placeTip(viewport: HTMLElement, logo: HTMLElement) {
  const tip = logo.querySelector<HTMLElement>(".marquee-tip");
  const anchor = tip?.parentElement;
  if (!tip || !anchor) return;
  logo.style.removeProperty("--tip-dx");
  const bounds = viewport.getBoundingClientRect();
  const box = anchor.getBoundingClientRect();
  const center = box.left + box.width / 2;
  const half = tip.offsetWidth / 2;
  const min = bounds.left + bounds.width * EDGE_FADE;
  const max = bounds.right - bounds.width * EDGE_FADE;
  let dx = 0;
  if (center - half < min) dx = min - (center - half);
  else if (center + half > max) dx = max - (center + half);
  if (dx) logo.style.setProperty("--tip-dx", `${Math.round(dx)}px`);
}

/**
 * Animation, pausing and tooltips are pure CSS (see .marquee-* in globals.css).
 * This island only adds what CSS can't express:
 * - data-instant: once a tooltip is open, the next hovered logo opens with no transition.
 * - on focus, shifts the paused animation so the focused logo is inside the visible 4 slots.
 * - keeps each tooltip inside the strip (placeTip), measured while the track is paused.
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
        const logo = (e.target as Element).closest<HTMLElement>(".marquee-logo");
        if (!el || !logo || logo === hovered.current) return;
        if (hovered.current) el.dataset.instant = "true";
        hovered.current = logo;
        placeTip(el, logo);
      }}
      onPointerLeave={() => {
        hovered.current = null;
        if (viewport.current) delete viewport.current.dataset.instant;
      }}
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
        if (!el || !logo) return;
        if (animation) {
          placeTip(el, logo);
          return;
        }
        // Reduced motion: the strip scrolls. Setting --tip-dx changes layout, which makes Chrome
        // re-snap to the previous snap target, so scroll the logo in explicitly, then measure.
        requestAnimationFrame(() => {
          logo.scrollIntoView({ block: "nearest", inline: "nearest" });
          placeTip(el, logo);
        });
      }}
    >
      <div className="marquee-track">{children}</div>
    </div>
  );
}
