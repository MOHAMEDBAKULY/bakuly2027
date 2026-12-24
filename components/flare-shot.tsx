"use client";

import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShimmerImage } from "./shimmer-image";
import { TileCount, useOverlaySwipe } from "./tile-chrome";

type Slide = { src: string; title: string; width: number; height: number; bg: string };

const DIR = "/creative-desk/flare";

/** FLARE brand guidelines slides, in deck order. The tile is 16:9 so the full slide stays visible. */
export const flareSlides: Slide[] = [
  { src: `${DIR}/01-brand-philosophy.webp`, title: "Brand philosophy", width: 1024, height: 576, bg: "#760d00" },
  { src: `${DIR}/02-brand-purpose.webp`, title: "Brand purpose", width: 1024, height: 576, bg: "#3a302a" },
  { src: `${DIR}/03-target-audience.webp`, title: "Target audience", width: 1024, height: 576, bg: "#760d00" },
  { src: `${DIR}/04-brand-personality.webp`, title: "Brand personality", width: 1024, height: 576, bg: "#760d00" },
  { src: `${DIR}/05-brand-voice.webp`, title: "Brand voice and tone", width: 1024, height: 576, bg: "#3a302a" },
  { src: `${DIR}/06-color-application.webp`, title: "Color application", width: 1600, height: 900, bg: "#3a2f2c" },
  { src: `${DIR}/07-brand-application.webp`, title: "Brand application", width: 1024, height: 576, bg: "#3a302a" },
  { src: `${DIR}/08-merchandise.webp`, title: "Shirt, caps, signs and bags", width: 1024, height: 576, bg: "#c41901" },
  { src: `${DIR}/09-cards.webp`, title: "Cards", width: 1600, height: 900, bg: "#f0f0f0" },
];

const COUNT = flareSlides.length;
const wrap = (i: number) => (i + COUNT) % COUNT;
const alt = (i: number) => `FLARE: ${flareSlides[i].title} (${i + 1} of ${COUNT})`;

const lbCtl =
  "pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] text-[#E6E6E6] backdrop-blur-md hover:bg-[rgba(255,255,255,0.12)] hover:text-white";

export function FlareShot() {
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  const [open, setOpen] = useState(false);
  const expandRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const go = useCallback((dir: 1 | -1) => {
    setIndex((i) => {
      const n = wrap(i + dir);
      setSeen((prev) => {
        const next = new Set(prev);
        next.add(n);
        next.add(wrap(n + dir));
        return next.size === prev.size ? prev : next;
      });
      return n;
    });
  }, []);

  const closeLightbox = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => expandRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Tab") {
        const items = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!items || items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, go, closeLightbox]);

  const slide = flareSlides[index];
  const swipe = useOverlaySwipe(go);

  return (
    <>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="FLARE brand slides"
        className="absolute inset-0 overflow-hidden transition-colors duration-200 ease-out motion-reduce:transition-none print-plain"
        style={{ backgroundColor: slide.bg }}
        onKeyDown={(e) => {
          if (open) return;
          if (e.key === "ArrowLeft") go(-1);
          else if (e.key === "ArrowRight") go(1);
          else return;
          e.preventDefault();
        }}
      >
        <button
          ref={expandRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open FLARE brand slides, ${index + 1} of ${COUNT}`}
          aria-haspopup="dialog"
          className="absolute inset-0 z-[1] block h-full w-full cursor-zoom-in focus-visible:[outline-offset:-3px]"
        >
          {flareSlides.map((s, i) =>
            seen.has(i) ? (
              <ShimmerImage
                key={s.src}
                src={s.src}
                alt={i === index ? alt(i) : ""}
                width={s.width}
                height={s.height}
                loading={i === 0 ? "lazy" : "eager"}
                defer={i === 0}
                className={`absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null,
          )}
        </button>

        <p aria-live="polite" className="sr-only">
          {alt(index)}
        </p>
      </div>
      <TileCount index={index} count={COUNT} placement="footer-center" />

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(0,0,0,0.86)] p-3 backdrop-blur-sm sm:p-6"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label="FLARE brand slides"
                className="flex max-h-full w-full max-w-[1280px] flex-col items-center gap-3"
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeLightbox();
                }}
                {...swipe}
              >
                <div className="flex w-full items-center justify-between gap-3 px-1">
                  <p className="min-w-0 truncate text-sm font-normal text-[#F2F2F2]">
                    FLARE <span className="text-[#A3A3A3]">· {slide.title}</span>
                  </p>
                  <button ref={closeRef} type="button" aria-label="Close full screen" className={lbCtl} onClick={closeLightbox}>
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
                <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={alt(index)}
                    width={slide.width}
                    height={slide.height}
                    decoding="async"
                    className="max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-xl border border-[rgba(255,255,255,0.1)] object-contain"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Previous FLARE slide" className={lbCtl} onClick={() => go(-1)}>
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.5rem] text-center font-mono text-xs tabular-nums text-[#E6E6E6]" aria-hidden="true">
                    {index + 1} / {COUNT}
                  </span>
                  <button type="button" aria-label="Next FLARE slide" className={lbCtl} onClick={() => go(1)}>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
                <p aria-live="polite" className="sr-only">
                  {alt(index)}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
