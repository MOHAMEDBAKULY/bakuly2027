"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShimmerImage } from "./shimmer-image";
import { TileOverlay } from "./tile-chrome";

const SRC = "/creative-desk/loose-cut-stage.webp";
const ALT = "Loose Cut curved red LED stage with two grey armchairs, reading \"THIS IS THE LOOSE CUT · Off Script\"";
const W = 1600;
const H = 1200;

const lbCtl =
  "pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] text-[#E6E6E6] backdrop-blur-md hover:bg-[rgba(255,255,255,0.12)] hover:text-white";

/** Loose Cut stage visual. The 4:3 render covers the square card; the title sits on the image. */
export function LooseCutShot() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const closeLightbox = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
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
      } else if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, closeLightbox]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-square-shot
        onClick={() => setOpen(true)}
        aria-label="Expand Loose Cut stage visual full screen"
        aria-haspopup="dialog"
        className="absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden bg-black print-plain focus-visible:[outline-offset:-3px]"
      >
        <ShimmerImage
          src={SRC}
          alt={ALT}
          width={W}
          height={H}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </button>
      <TileOverlay title="Loose Cut stage visual" />

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(0,0,0,0.86)] p-3 backdrop-blur-sm sm:p-6"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Loose Cut stage visual"
                className="flex max-h-full w-full max-w-[1280px] flex-col items-center gap-3"
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeLightbox();
                }}
              >
                <div className="flex w-full items-center justify-between gap-3 px-1">
                  <p className="min-w-0 truncate text-sm font-normal text-[#F2F2F2]">
                    Loose Cut <span className="text-[#A3A3A3]">· Stage visual</span>
                  </p>
                  <button ref={closeRef} type="button" aria-label="Close full screen" className={lbCtl} onClick={closeLightbox}>
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
                <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                  <img
                    src={SRC}
                    alt={ALT}
                    width={W}
                    height={H}
                    decoding="async"
                    className="max-h-[calc(100dvh-7rem)] w-auto max-w-full rounded-xl border border-[rgba(255,255,255,0.1)] object-contain"
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
