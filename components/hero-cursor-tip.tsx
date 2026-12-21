"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const OFFSET_X = 16;
const OFFSET_Y = 18;
const EDGE = 8;

type Tip = { action: string; name: string };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Cursor-following two-pill label for the four hero project cards. Fine pointers only. */
export function HeroCursorTip() {
  const tipRef = useRef<HTMLDivElement>(null);
  const point = useRef({ x: 0, y: 0 });
  const [tip, setTip] = useState<Tip | null>(null);
  const [visible, setVisible] = useState(false);
  const [instant, setInstant] = useState(false);
  const visibleRef = useRef(false);
  visibleRef.current = visible;

  const place = () => {
    const el = tipRef.current;
    if (!el) return;
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    const { x, y } = point.current;
    let left = x + OFFSET_X;
    let top = y + OFFSET_Y;
    if (left + width > window.innerWidth - EDGE) left = x - width - OFFSET_X;
    if (top + height > window.innerHeight - EDGE) top = y - height - 12;
    left = clamp(left, EDGE, Math.max(EDGE, window.innerWidth - width - EDGE));
    top = clamp(top, EDGE, Math.max(EDGE, window.innerHeight - height - EDGE));
    el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  };

  useLayoutEffect(() => {
    if (visible) place();
  }, [visible, tip]);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        place();
      });
    };

    const cardFrom = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>("[data-hero-tip]") : null;

    const hide = () => {
      setVisible(false);
      setInstant(false);
    };

    const onMove = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }
      const card = cardFrom(event.target);
      if (!card) {
        hide();
        return;
      }
      const action = card.dataset.tipAction;
      const name = card.dataset.tipName;
      if (!action || !name) {
        hide();
        return;
      }
      point.current = { x: event.clientX, y: event.clientY };
      setTip((prev) => {
        if (prev?.action === action && prev?.name === name) return prev;
        setInstant(visibleRef.current);
        return { action, name };
      });
      setVisible(true);
      schedule();
    };

    const onLeave = (event: PointerEvent) => {
      const next = cardFrom(event.relatedTarget);
      if (!next) hide();
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerout", onLeave);
    fine.addEventListener("change", hide);
    reduce.addEventListener("change", hide);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerout", onLeave);
      fine.removeEventListener("change", hide);
      reduce.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div
      ref={tipRef}
      className={`hero-cursor-tip pointer-events-none fixed left-0 top-0 z-40 ${visible && tip ? "is-visible" : ""} ${instant ? "is-instant" : ""}`}
      aria-hidden="true"
    >
      <div className="hero-cursor-tip-inner">
        <span className="hero-cursor-pill">{tip?.action ?? ""}</span>
        <span className="hero-cursor-pill">{tip?.name ?? ""}</span>
      </div>
    </div>
  );
}
