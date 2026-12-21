"use client";

import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShimmerImage } from "./shimmer-image";

type Piece = { src: string; brand: string; title: string; width: number; height: number; bg: string };

const DIR = "/creative-desk/merchandise";

/** Merchandise mockups: Loose Cut, PyCon Africa 26, Flare, Veridian Axis. bg matches each mockup's own backdrop. */
export const merchandisePieces: Piece[] = [
  { src: `${DIR}/01-loose-cut-white-puffer.webp`, brand: "Loose Cut", title: "White puffer jacket", width: 1600, height: 1067, bg: "#282828" },
  { src: `${DIR}/02-loose-cut-red-puffer.webp`, brand: "Loose Cut", title: "Red puffer jacket", width: 1600, height: 1067, bg: "#282828" },
  { src: `${DIR}/03-loose-cut-red-hoodie-graphic.webp`, brand: "Loose Cut", title: "Red graphic hoodie", width: 1600, height: 1067, bg: "#D2D2D2" },
  { src: `${DIR}/04-loose-cut-red-hoodie-minimal.webp`, brand: "Loose Cut", title: "Red minimal hoodie", width: 1600, height: 1067, bg: "#D2D2D2" },
  { src: `${DIR}/05-loose-cut-cap.webp`, brand: "Loose Cut", title: "White embroidered cap", width: 1600, height: 1067, bg: "#E2E2E2" },
  { src: `${DIR}/06-loose-cut-bottle.webp`, brand: "Loose Cut", title: "Insulated bottle", width: 1600, height: 1067, bg: "#B9CCE4" },
  { src: `${DIR}/07-pycon-africa-hoodie.webp`, brand: "PyCon Africa 26", title: "Black zip hoodie", width: 1600, height: 1067, bg: "#E2E2E2" },
  { src: `${DIR}/08-flare-cards.webp`, brand: "Flare", title: "Brand ID cards", width: 1600, height: 900, bg: "#F0F0F0" },
  { src: `${DIR}/09-veridian-axis-packaging.webp`, brand: "Veridian Axis", title: "Cup and packaging tube", width: 1600, height: 900, bg: "#B4B4B4" },
  { src: `${DIR}/10-veridian-axis-totes.webp`, brand: "Veridian Axis", title: "Tote bags", width: 1600, height: 900, bg: "#8FA9CC" },
  { src: `${DIR}/11-veridian-axis-apparel.webp`, brand: "Veridian Axis", title: "Apparel collection", width: 1600, height: 900, bg: "#0147AD" },
];

const COUNT = merchandisePieces.length;
const wrap = (i: number) => (i + COUNT) % COUNT;
const alt = (i: number) => {
  const p = merchandisePieces[i];
  return `${p.brand}: ${p.title} (${i + 1} of ${COUNT})`;
};

const ctl =
  "pressable inline-flex h-4 w-[18px] items-center justify-center rounded-full text-[#E6E6E6] hover:bg-[rgba(255,255,255,0.12)] hover:text-white";
const lbCtl =
  "pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] text-[#E6E6E6] backdrop-blur-md hover:bg-[rgba(255,255,255,0.12)] hover:text-white";

export function MerchandiseShot() {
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

  // Lightbox: lock page scroll, move focus in, trap Tab, handle keys, restore on close.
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

  const piece = merchandisePieces[index];

  return (
    <>
    <div className="flex h-full min-h-0 flex-col gap-2">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Merchandise mockups"
        className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl border border-line transition-colors duration-200 ease-out motion-reduce:transition-none print-plain"
        style={{ backgroundColor: piece.bg }}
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
          aria-label={`Expand ${alt(index)}`}
          aria-haspopup="dialog"
          className="absolute inset-0 z-[1] block h-full w-full cursor-zoom-in"
        >
          {merchandisePieces.map((p, i) =>
            seen.has(i) ? (
              <ShimmerImage
                key={p.src}
                src={p.src}
                alt={i === index ? alt(i) : ""}
                width={p.width}
                height={p.height}
                loading={i === 0 ? "lazy" : "eager"}
                defer={i === 0}
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ease-out motion-reduce:transition-none ${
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

      <div className="flex h-4 min-w-0 items-center justify-center gap-1.5 px-1 @min-[144px]:justify-between">
        <h3 aria-label="Merchandise" className="sr-only min-w-0 truncate text-xs text-body @min-[144px]:not-sr-only @min-[144px]:block">
          <span className="@min-[160px]:hidden">Merch</span>
          <span className="hidden @min-[160px]:inline">Merchandise</span>
        </h3>
          <div className="flex shrink-0 items-center gap-px rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-px shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md">
          <button type="button" aria-label="Previous merchandise piece" className={ctl} onClick={() => go(-1)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={12} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <span className="min-w-[2.25rem] text-center font-mono text-2xs font-normal tabular-nums text-[#E6E6E6]" aria-hidden="true">
            {index + 1} / {COUNT}
          </span>
          <button type="button" aria-label="Next merchandise piece" className={ctl} onClick={() => go(1)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

      </div>
    </div>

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
                aria-label="Merchandise mockups"
                className="flex max-h-full w-full max-w-[1280px] flex-col items-center gap-3"
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeLightbox();
                }}
              >
                <div className="flex w-full items-center justify-between gap-3 px-1">
                  <p className="min-w-0 truncate text-sm font-normal text-[#F2F2F2]">
                    {piece.brand} <span className="text-[#A3A3A3]">· {piece.title}</span>
                  </p>
                  <button ref={closeRef} type="button" aria-label="Close full screen" className={lbCtl} onClick={closeLightbox}>
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
                <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                  <img
                    key={piece.src}
                    src={piece.src}
                    alt={alt(index)}
                    width={piece.width}
                    height={piece.height}
                    decoding="async"
                    className="max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-xl border border-[rgba(255,255,255,0.1)] object-contain"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Previous merchandise piece" className={lbCtl} onClick={() => go(-1)}>
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.5rem] text-center font-mono text-xs tabular-nums text-[#E6E6E6]" aria-hidden="true">
                    {index + 1} / {COUNT}
                  </span>
                  <button type="button" aria-label="Next merchandise piece" className={lbCtl} onClick={() => go(1)}>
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
