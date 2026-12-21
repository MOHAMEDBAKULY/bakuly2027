"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ShimmerImage } from "./shimmer-image";

type View = "grid" | "final";

const views: { id: View; label: string; src: string; alt: string; width: number; height: number; bg: string }[] = [
  {
    id: "grid",
    label: "Grid",
    src: "/creative-desk/palpluss/palpluss-grid.webp",
    alt: "Palpluss logo construction grid with dotted alignment guides",
    width: 2153,
    height: 1083,
    bg: "#121212",
  },
  {
    id: "final",
    label: "Final",
    src: "/creative-desk/palpluss/palpluss-lockup.webp",
    alt: "Palpluss final logo lockup with iridescent glass cubes",
    width: 2160,
    height: 1080,
    bg: "#000000",
  },
];

const other = (v: View): View => (v === "grid" ? "final" : "grid");

/**
 * Process sketch tile: Palpluss construction grid and final lockup.
 * Both frames are ~2:1 and sit inside the existing media box with object-contain,
 * so the tile keeps the exact size of the placeholder it replaces.
 */
export function PalplussSketch({ className = "" }: { className?: string }) {
  const [view, setView] = useState<View>("grid");
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const groupId = useId();
  const active = views.find((v) => v.id === view) ?? views[0];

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
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setView(other);
    }
  };

  const toggle = (size: "sm" | "md") => (
    <div
      role="group"
      aria-label="Palpluss view"
      className={`inline-flex items-center rounded-full border border-line bg-card/90 p-0.5 backdrop-blur-sm ${
        size === "sm" ? "" : "gap-0.5"
      }`}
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
            className={`rounded-full font-normal transition-colors motion-reduce:transition-none ${
              size === "sm" ? "relative h-4 px-1 text-2xs leading-4 before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-['']" : "h-7 px-3 text-xs"
            } ${selected ? "bg-fg text-canvas" : "text-label hover:text-fg"}`}
          >
            {v.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <article data-sketch-slot className={className} onKeyDown={onKeyDown}>
      <div
        id={groupId}
        className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-line"
        style={{ backgroundColor: active.bg }}
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`Expand Palpluss ${active.label.toLowerCase()} view`}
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
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 motion-reduce:transition-none ${
                v.id === view ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </button>
      </div>
      <div className="flex h-4 min-w-0 items-center justify-between gap-1 pl-1 max-[339px]:[&_button]:px-[3px]">
        <h3 className="min-w-0 truncate text-xs text-body">Palpluss</h3>
        {toggle("sm")}
      </div>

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
            setView(other);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-black/90 p-0 text-body open:grid open:place-items-center"
      >
        {open ? (
          <div className="flex w-full max-w-[min(96vw,1280px)] flex-col items-center gap-3 px-3">
            <div
              className="relative aspect-[2/1] w-full max-h-[78dvh] overflow-hidden rounded-2xl border border-line"
              style={{ backgroundColor: active.bg }}
            >
              {views.map((v) => (
                <img
                  key={v.id}
                  src={v.src}
                  alt={v.id === view ? v.alt : ""}
                  width={v.width}
                  height={v.height}
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 motion-reduce:transition-none ${
                    v.id === view ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              {toggle("md")}
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-full border border-line bg-card text-base font-normal leading-none text-label hover:text-fg"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </article>
  );
}
