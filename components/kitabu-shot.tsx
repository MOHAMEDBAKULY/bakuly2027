"use client";

import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon, ArrowExpand01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShimmerImage } from "./shimmer-image";

type Shot = { src: string; title: string; width: number; height: number };

const DIR = "/creative-desk/kitabu";

/** Kitabu Project, dark-theme desktop screens, in product-flow order. */
export const kitabuShots: Shot[] = [
  { src: `${DIR}/01-home-dashboard.webp`, title: "Home dashboard", width: 1600, height: 1000 },
  { src: `${DIR}/02-foundations.webp`, title: "Foundations", width: 1600, height: 1000 },
  { src: `${DIR}/03-flow-map.webp`, title: "Flow map", width: 1600, height: 1040 },
  { src: `${DIR}/04-onboarding-subjects.webp`, title: "Onboarding: pick your subjects", width: 1600, height: 1000 },
  { src: `${DIR}/05-onboarding-daily-goal.webp`, title: "Onboarding: daily goal", width: 1600, height: 1000 },
  { src: `${DIR}/06-subject-folder.webp`, title: "Subject folder", width: 1600, height: 1048 },
  { src: `${DIR}/07-lesson-player.webp`, title: "Lesson player", width: 1600, height: 1000 },
  { src: `${DIR}/08-quiz.webp`, title: "Living things quiz", width: 1600, height: 1000 },
  { src: `${DIR}/09-quiz-results.webp`, title: "Quiz results", width: 1440, height: 900 },
  { src: `${DIR}/10-library.webp`, title: "Library", width: 1600, height: 1000 },
  { src: `${DIR}/11-progress.webp`, title: "Progress", width: 1600, height: 1000 },
  { src: `${DIR}/12-rewards.webp`, title: "Rewards", width: 1600, height: 1000 },
  { src: `${DIR}/13-term-report.webp`, title: "Term 3 report", width: 1600, height: 1000 },
];

const COUNT = kitabuShots.length;
const wrap = (i: number) => (i + COUNT) % COUNT;
const alt = (i: number) => `Kitabu Project: ${kitabuShots[i].title} (${i + 1} of ${COUNT})`;

const ctl =
  "pressable inline-flex h-[18px] w-5 items-center justify-center rounded-full text-[#E6E6E6] hover:bg-[rgba(255,255,255,0.12)] hover:text-white";
const lbCtl =
  "pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] text-[#E6E6E6] backdrop-blur-md hover:bg-[rgba(255,255,255,0.12)] hover:text-white";

export function KitabuShot() {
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

  const openLightbox = () => setOpen(true);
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

  const shot = kitabuShots[index];

  const controls = (
        <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-0.5 shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md">
          <button type="button" aria-label="Previous Kitabu screen" className={ctl} onClick={() => go(-1)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <span className="min-w-[2.75rem] text-center font-mono text-2xs font-normal tabular-nums text-[#E6E6E6]" aria-hidden="true">
            {index + 1} / {COUNT}
          </span>
          <button type="button" aria-label="Next Kitabu screen" className={ctl} onClick={() => go(1)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <span aria-hidden="true" className="mx-0.5 h-3 w-px bg-[rgba(255,255,255,0.15)]" />
          <button type="button" aria-label="Open Kitabu screens full screen" aria-haspopup="dialog" className={ctl} onClick={openLightbox}>
            <HugeiconsIcon icon={ArrowExpand01Icon} size={13} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
  );

  return (
    <>
    <div className="flex h-full min-h-0 flex-col gap-2">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Kitabu Project screens"
        className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl border border-line bg-[#101010] print-plain"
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
          onClick={openLightbox}
          aria-label={`Expand ${alt(index)}`}
          aria-haspopup="dialog"
          className="absolute inset-0 z-[1] block h-full w-full cursor-zoom-in"
        >
          {kitabuShots.map((s, i) =>
            seen.has(i) ? (
              <ShimmerImage
                key={s.src}
                src={s.src}
                alt={i === index ? alt(i) : ""}
                width={s.width}
                height={s.height}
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

      <div className="flex h-5 min-w-0 items-center justify-between gap-2 px-1">
        <h3 className="min-w-0 truncate text-xs text-body">Kitabu Project</h3>
        {controls}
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
                aria-label="Kitabu Project screens"
                className="flex max-h-full w-full max-w-[1280px] flex-col items-center gap-3"
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeLightbox();
                }}
              >
                <div className="flex w-full items-center justify-between gap-3 px-1">
                  <p className="min-w-0 truncate text-sm font-normal text-[#F2F2F2]">
                    Kitabu Project <span className="text-[#A3A3A3]">· {shot.title}</span>
                  </p>
                  <button ref={closeRef} type="button" aria-label="Close full screen" className={lbCtl} onClick={closeLightbox}>
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
                <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={alt(index)}
                    width={shot.width}
                    height={shot.height}
                    decoding="async"
                    className="max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-xl border border-[rgba(255,255,255,0.1)] object-contain"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Previous Kitabu screen" className={lbCtl} onClick={() => go(-1)}>
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.5rem] text-center font-mono text-xs tabular-nums text-[#E6E6E6]" aria-hidden="true">
                    {index + 1} / {COUNT}
                  </span>
                  <button type="button" aria-label="Next Kitabu screen" className={lbCtl} onClick={() => go(1)}>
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
