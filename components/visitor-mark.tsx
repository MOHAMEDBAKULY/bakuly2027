"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { readVisitorNumber } from "@/lib/visitor-session";

const VisitorDraw = dynamic(() => import("./visitor-draw").then((m) => m.VisitorDraw), { ssr: false });

const PLACEHOLDER = "You are visitor 00";

/** Compact dashboard link. Number and marks stay in this browser session. */
export function VisitorMark() {
  const [number, setNumber] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setNumber(readVisitorNumber());
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const label = number == null ? PLACEHOLDER : `You are visitor ${number}`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="visitor-mark pressable inline-flex min-h-10 min-w-[10.5rem] shrink-0 items-center justify-end rounded-sm text-sm font-medium tabular-nums lg:min-h-8"
      >
        <span className={number == null ? "invisible" : undefined}>{label}</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="visitor-draw-title"
        onClose={close}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] max-w-none overflow-y-auto bg-transparent p-0 text-fg backdrop:bg-[rgba(0,0,0,0.82)] backdrop:backdrop-blur-sm"
      >
        {open && number != null ? (
          <VisitorDraw visitor={number} onClose={close} />
        ) : open ? (
          <div className="h-[42rem] w-[min(100vw-1.5rem,26rem)] rounded-2xl border border-line bg-card" aria-hidden="true" />
        ) : null}
      </dialog>
    </>
  );
}
