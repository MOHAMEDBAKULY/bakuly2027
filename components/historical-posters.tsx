"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ShimmerImage } from "./shimmer-image";

export const historicalPosters = [
  {
    src: "/posters/kabaka-mutesa-ii.webp",
    title: "Kabaka Mutesa II",
    alt: "Kabaka Mutesa II editorial poster. A bronze statue of the young Kabaka seated on a carved throne, between the words Kabaka and Mutesa II on a dark espresso background.",
  },
  {
    src: "/posters/kabaka-mutesa-ii-split.webp",
    title: "Kabaka Mutesa II · II",
    alt: "Kabaka Mutesa II editorial split poster. The bronze statue sits to the right, with KAB at the top right and AKA at the bottom left on a dark espresso background.",
  },
  {
    src: "/posters/menelik-ii.webp",
    title: "Menelik II",
    alt: "Menelik II editorial poster. A bronze statue of Emperor Menelik II seated on a throne, holding a staff, on a cobalt blue background of concentric ripples.",
  },
] as const;

const W = 1600;
const H = 2000;
const count = historicalPosters.length;

const captionBtn =
  "pressable grid h-5 w-5 shrink-0 place-items-center rounded-md text-[14px] leading-none text-label hover:bg-inner hover:text-fg";

/**
 * Creative Desk slot that replaced Builderspace Magazine. Same article, media frame and caption
 * structure as the placeholder tile, so the slot keeps its exact grid size. One poster shows at a
 * time, fitted with object-contain; arrows, dots-free counter and a click-to-expand dialog show all three.
 */
export function HistoricalPostersSlot() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);

  const step = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
    expandRef.current?.focus({ preventScroll: true });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const poster = historicalPosters[index];

  return (
    <article
      data-posters-slot=""
      className="rounded-2xl border border-line bg-card flex min-h-0 flex-col gap-2 overflow-hidden p-2.5 col-span-1 row-span-2"
      onKeyDown={onKey}
    >
      <div className="min-h-0 flex-1">
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-line bg-inner print-plain">
          <button
            ref={expandRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-label={`Expand poster: ${poster.title}, ${index + 1} of ${count}`}
            className="absolute inset-0 z-[2] cursor-zoom-in"
          />
          {historicalPosters.map((p, i) => (
            <ShimmerImage
              key={p.src}
              src={p.src}
              alt={i === index ? p.alt : ""}
              width={W}
              height={H}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 z-[1] h-full w-full object-contain transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
          ))}
          <span className="sr-only" aria-live="polite">
            {poster.title}, poster {index + 1} of {count}
          </span>
        </div>
      </div>
      <div className="flex h-5 min-w-0 items-center gap-0.5 pl-1">
        <h3 className="min-w-0 flex-1 truncate text-xs text-body">Kabaka Mutesa II &amp; Menelik II</h3>
        <button type="button" onClick={() => step(-1)} aria-label="Previous poster" className={captionBtn}>
          <span aria-hidden="true">‹</span>
        </button>
        <span aria-hidden="true" className="hidden font-mono text-[10px] leading-4 tabular-nums text-label min-[360px]:inline">
          {index + 1}/{count}
        </span>
        <button type="button" onClick={() => step(1)} aria-label="Next poster" className={captionBtn}>
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Kabaka Mutesa II and Menelik II posters"
        onClose={close}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") e.stopPropagation();
          onKey(e);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-[rgba(0,0,0,0.82)] backdrop:backdrop-blur-sm"
      >
        {open ? (
          <div className="flex flex-col items-center gap-4">
            <div
              className="relative overflow-hidden rounded-xl"
              style={{ aspectRatio: `${W} / ${H}`, height: "min(76dvh, calc((100vw - 2rem) * 1.25))", width: "auto" }}
            >
              <img src={poster.src} alt={poster.alt} width={W} height={H} decoding="async" className="h-full w-full object-contain" />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous poster"
                className="pressable grid h-8 w-8 place-items-center rounded-full border border-line bg-card text-base text-fg"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <span className="min-w-[11rem] text-center text-xs font-normal text-body">
                {poster.title}{" "}
                <span className="font-mono tabular-nums text-label">
                  {index + 1}/{count}
                </span>
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next poster"
                className="pressable grid h-8 w-8 place-items-center rounded-full border border-line bg-card text-base text-fg"
              >
                <span aria-hidden="true">›</span>
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close poster viewer"
                className="pressable grid h-8 w-8 place-items-center rounded-full border border-line bg-card text-sm text-fg"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </article>
  );
}
