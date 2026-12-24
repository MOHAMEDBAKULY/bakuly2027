"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { SketchMark } from "@/lib/visitor-validate";

const LeaveMarkModal = dynamic(() => import("./leave-mark-modal").then((mod) => mod.LeaveMarkModal), {
  ssr: false,
});

export function VisitorsView({ initialMarks }: { initialMarks: SketchMark[] }) {
  const [marks, setMarks] = useState(initialMarks);
  const [open, setOpen] = useState(false);

  return (
    <div className="pb-8 pt-8 md:pt-10">
      <div className="flex flex-col items-center text-center">
        <button
          type="button"
          className="pressable inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-card px-4 text-sm font-medium text-fg"
          onClick={() => setOpen(true)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v8M8 12h8" />
          </svg>
          Leave your mark
        </button>
        <p className="mt-4 max-w-md text-sm text-label">
          This blank canvas is waiting for you... draw, write, and leave a mark worth remembering.
        </p>
      </div>

      {marks.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {marks.map((mark) => (
            <li key={mark.id} className="rounded-[30px] border-2 border-[rgb(171_171_171_/_0.25)] bg-[#0f0f0f] p-2">
              <img
                src={mark.imageUrl}
                alt=""
                width={512}
                height={512}
                className="aspect-square w-full rounded-[20px] border border-dashed border-[rgb(255_255_255_/_0.4)] bg-[#111111] object-cover"
              />
              <div className="flex flex-col gap-0.5 px-1 pb-1 pt-2">
                <p className="text-sm font-semibold text-fg">{mark.name}</p>
                <p className="text-xs text-label">{mark.message}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {open ? (
        <LeaveMarkModal
          onClose={() => setOpen(false)}
          onSaved={(mark) => {
            setMarks((items) => [mark, ...items]);
            setOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}
