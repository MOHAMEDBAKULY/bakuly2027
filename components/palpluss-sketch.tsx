"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ShimmerImage } from "./shimmer-image";
import { TileCount, useOverlaySwipe } from "./tile-chrome";

type View = "grid" | "final" | "campaign";

const views: {
  id: View;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  bg: string;
  fit: "cover" | "contain";
}[] = [
  {
    id: "grid",
    label: "Grid",
    src: "/creative-desk/palpluss/palpluss-grid.webp",
    alt: "Palpluss logo construction grid with dotted alignment guides",
    width: 2153,
    height: 1083,
    bg: "#121212",
    fit: "cover",
  },
  {
    id: "final",
    label: "Final",
    src: "/creative-desk/palpluss/palpluss-lockup.webp",
    alt: "Palpluss final logo lockup with iridescent glass cubes",
    width: 2160,
    height: 1080,
    bg: "#000000",
    fit: "cover",
  },
  {
    id: "campaign",
    label: "Campaign",
    src: "/creative-desk/palpluss/palpluss-campaign.webp",
    alt: "Palpluss campaign slide. Skip Daraja, Start shipping, with STK Push, B2C payouts, and webhooks, beside a phone showing the product.",
    width: 768,
    height: 1024,
    bg: "#000000",
    fit: "contain",
  },
];

const viewIndex = (v: View) => views.findIndex((item) => item.id === v);
const wrap = (i: number) => (i + views.length) % views.length;

/**
 * Process sketch tile: Palpluss construction grid, final lockup, and campaign slide.
 * The tile shows the artwork and a slide count; the overlay keeps the view toggle.
 */
export function PalplussSketch({ className = "" }: { className?: string }) {
  const [view, setView] = useState<View>("grid");
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const groupId = useId();
  const active = views.find((v) => v.id === view) ?? views[0];
  const step = (delta: number) => setView(views[wrap(viewIndex(view) + delta)].id);
  const swipe = useOverlaySwipe((dir) => step(dir));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const close = () => {
    setOpen(false);
    document.documentElement.style.overflow = "";
    triggerRef.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  const toggle = (
    <div
      role="group"
      aria-label="Palpluss view"
      className="inline-flex items-center gap-0.5 rounded-full border border-line bg-card/90 p-0.5 backdrop-blur-sm"
    >
      {views.map((v) => {
        const selected = v.id === view;
        return (
          <button
            key={v.id}
            type="button"
            aria-pressed={selected}
            aria-controls={groupId}
            onClick={() => setView(v.id)}
            className={`pressable h-10 min-w-10 rounded-full px-3 text-xs font-normal transition-colors motion-reduce:transition-none focus-visible:[outline-offset:-2px] ${
              selected ? "bg-fg text-canvas" : "text-label hover:text-fg"
            }`}
          >
            {v.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <article data-sketch-slot className={className} onKeyDown={onKeyDown}>
      <div id={groupId} className="absolute inset-0 overflow-hidden" style={{ backgroundColor: active.bg }}>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`Open Palpluss logo process, ${viewIndex(view) + 1} of ${views.length}`}
          className="absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:[outline-offset:-3px]"
        >
          {views.map((v) => (
            <ShimmerImage
              key={v.id}
              src={v.src}
              alt={v.id === view ? v.alt : ""}
              width={v.width}
              height={v.height}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-center transition-opacity duration-200 motion-reduce:transition-none ${
                v.fit === "contain" ? "object-contain" : "object-cover"
              } ${v.id === view ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </button>
        <span className="sr-only" aria-live="polite">
          Palpluss {active.label} view, {viewIndex(view) + 1} of {views.length}
        </span>
      </div>
      <TileCount index={viewIndex(view)} count={views.length} />

      <dialog
        ref={dialogRef}
        aria-label="Palpluss logo process"
        onClose={close}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            e.stopPropagation();
            step(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-black/90 p-0 text-body open:grid open:place-items-center"
      >
        {open ? (
          <div className="flex w-full max-w-[min(96vw,1280px)] flex-col items-center gap-3 px-3" {...swipe}>
            <div className="relative flex max-h-[78dvh] w-full items-center justify-center">
              <img
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                decoding="async"
                className="max-h-[78dvh] w-auto max-w-full rounded-2xl border border-line object-contain"
                style={{ backgroundColor: active.bg }}
              />
            </div>
            <div className="flex items-center gap-2">
              {toggle}
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-base font-normal leading-none text-label hover:text-fg"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <p aria-live="polite" className="sr-only">
              Palpluss {active.label} view, {viewIndex(view) + 1} of {views.length}
            </p>
          </div>
        ) : null}
      </dialog>
    </article>
  );
}
