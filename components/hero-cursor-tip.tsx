"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const OFFSET_X = 16;
const OFFSET_Y = 18;
const EDGE = 8;

type Tip = { action: string; name: string };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Cursor-following two-pill label for the four hero project cards.
 * Any non-touch pointer shows it. A Windows touchscreen often reports
 * `(pointer: coarse)` even while a mouse is moving, so the media query
 * is not a gate. Touch taps hide the tip and never leave it stuck.
 */
export function HeroCursorTip() {
  const tipRef = useRef<HTMLDivElement>(null);
  const point = useRef({ x: 0, y: 0 });
  const current = useRef<Tip | null>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const [visible, setVisible] = useState(false);
  const [instant, setInstant] = useState(false);
  const [mounted, setMounted] = useState(false);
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

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (visible) place();
  }, [visible, tip]);

  useEffect(() => {
    let frame = 0;
    let ignoreMouseUntil = 0;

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
      current.current = null;
      setVisible(false);
      setInstant(false);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        ignoreMouseUntil = performance.now() + 700;
        hide();
        return;
      }
      if (performance.now() < ignoreMouseUntil) {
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
      const next = { action, name };
      const prev = current.current;
      if (prev?.action !== action || prev?.name !== name) {
        setInstant(visibleRef.current);
        current.current = next;
        setTip(next);
      }
      setVisible(true);
      schedule();
    };

    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        hide();
        return;
      }
      const next = cardFrom(event.relatedTarget);
      if (!next) hide();
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerdown", onMove);
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerout", onLeave);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={tipRef}
      className={`hero-cursor-tip pointer-events-none fixed top-0 left-0 z-[45] ${visible && tip ? "is-visible" : ""} ${instant ? "is-instant" : ""}`}
      aria-hidden="true"
    >
      <div className="hero-cursor-tip-inner">
        <span className="hero-cursor-pill">{tip?.action ?? ""}</span>
        <span className="hero-cursor-pill">{tip?.name ?? ""}</span>
      </div>
    </div>,
    document.body,
  );
}
