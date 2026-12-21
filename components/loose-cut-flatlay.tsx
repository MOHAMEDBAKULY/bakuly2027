"use client";

import { useEffect, useRef, useState } from "react";
import { ShimmerImage } from "./shimmer-image";

const SRC = "/creative-desk/loose-cut-shufa-aliku.webp";
const WIDTH = 1600;
const HEIGHT = 1067;
const TITLE = "Loose Cut · Shufa Aliku";
const ALT =
  "Loose Cut · Shufa Aliku flat-lay. A phone showing the Shufa Aliku lockup rests on a light desk beside the purple Loose Cut notebook, keys, and AirPods.";
/** Desk gray sampled from the photograph so contain letterboxing stays continuous with the shot. */
const DESK = "#d4d4d4";

/**
 * Sticker sheet (Artifact) tile. Same article, media frame and caption structure as the
 * placeholder, so the slot keeps its exact grid size. The 3:2 flat-lay is contained and
 * centered on the phone and Loose Cut notebook; click opens a full-screen dialog.
 */
export function LooseCutFlatlay({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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

  return (
    <article data-sticker-slot="" className={className}>
      <div className="min-h-0 flex-1">
        <div
          className="relative h-full w-full overflow-hidden rounded-xl border border-line print-plain"
          style={{ backgroundColor: DESK }}
        >
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-label={`Expand ${TITLE} flat-lay`}
            className="absolute inset-0 z-[1] block h-full w-full cursor-zoom-in focus-visible:[outline-offset:-3px]"
          >
            <ShimmerImage
              src={SRC}
              alt={ALT}
              width={WIDTH}
              height={HEIGHT}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain object-center"
            />
          </button>
        </div>
      </div>
      <h3 className="min-w-0 truncate px-1 text-xs font-normal text-body">{TITLE}</h3>

      <dialog
        ref={dialogRef}
        aria-label={`${TITLE} flat-lay`}
        onClose={close}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-black/90 p-0 text-body open:grid open:place-items-center"
      >
        {open ? (
          <div className="flex w-full max-w-[min(96vw,1280px)] flex-col items-center gap-3 px-3">
            <div
              className="relative w-full overflow-hidden rounded-2xl border border-line"
              style={{
                aspectRatio: `${WIDTH} / ${HEIGHT}`,
                maxHeight: "78dvh",
                backgroundColor: DESK,
              }}
            >
              <img
                src={SRC}
                alt={ALT}
                width={WIDTH}
                height={HEIGHT}
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain object-center"
              />
            </div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-normal text-[#F2F2F2]">{TITLE}</p>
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
