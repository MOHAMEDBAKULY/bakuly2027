"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShimmerImage } from "./shimmer-image";

const lbCtl =
  "pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] text-[#E6E6E6] backdrop-blur-md hover:bg-[rgba(255,255,255,0.12)] hover:text-white";

/** Single Creative Desk still. The image fills the card; click opens the lightbox. */
export function DeskStill({
  src,
  alt,
  title,
  width,
  height,
  bg,
  fit = "cover",
  position = "center",
  coverFrom,
}: {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  bg: string;
  fit?: "cover" | "contain";
  position?: "center" | "top";
  coverFrom?: "md";
}) {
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
        onClick={() => setOpen(true)}
        aria-label={`Open ${title}`}
        aria-haspopup="dialog"
        className="absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden print-plain focus-visible:[outline-offset:-3px]"
        style={{ backgroundColor: bg }}
      >
        <ShimmerImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className={`absolute inset-0 h-full w-full ${position === "top" ? "object-top" : "object-center"} ${
            coverFrom === "md" ? "object-contain md:object-cover" : fit === "contain" ? "object-contain" : "object-cover"
          }`}
        />
      </button>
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
                aria-label={title}
                className="flex max-h-full w-full max-w-[1280px] flex-col items-center gap-3"
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeLightbox();
                }}
              >
                <div className="flex w-full items-center justify-between gap-3 px-1">
                  <p className="min-w-0 truncate text-sm font-normal text-[#F2F2F2]">{title}</p>
                  <button ref={closeRef} type="button" aria-label="Close full screen" className={lbCtl} onClick={closeLightbox}>
                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
                <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                  <img
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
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
