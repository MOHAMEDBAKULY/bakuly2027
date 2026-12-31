"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useRef, useState } from "react";
import type { SketchMark } from "@/lib/visitor-validate";
import { PagerArrows, PagerStatus, usePager } from "./pager";

const PAGE_SIZE = 12;

const LeaveMarkModal = dynamic(() => import("./leave-mark-modal").then((mod) => mod.LeaveMarkModal), {
  ssr: false,
});

export function VisitorsView({ initialMarks }: { initialMarks: SketchMark[] }) {
  const [marks, setMarks] = useState(initialMarks);
  const [open, setOpen] = useState(false);
  const pages = Math.max(1, Math.ceil(marks.length / PAGE_SIZE));
  const pager = usePager(pages);
  const visible = marks.slice(pager.page * PAGE_SIZE, pager.page * PAGE_SIZE + PAGE_SIZE);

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
        <>
          {marks.length > PAGE_SIZE ? (
            <div className="mt-6 flex justify-center">
              <PagerArrows pager={pager} noun="visitor page" />
            </div>
          ) : null}
          <PagerStatus>
            Visitor page {pager.page + 1} of {pages}
          </PagerStatus>
          <ul className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {visible.map((mark) => (
              <VisitorMark key={mark.id} mark={mark} />
            ))}
          </ul>
        </>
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

function VisitorMark({ mark }: { mark: SketchMark }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, [mark.imageUrl]);

  return (
    <li className="rounded-[30px] border-2 border-[rgb(171_171_171_/_0.25)] bg-[#0f0f0f] p-2">
      {failed ? (
        <div className="grid aspect-square w-full place-items-center rounded-[20px] border border-dashed border-[rgb(255_255_255_/_0.4)] bg-[#111111] px-3 text-center">
          <span className="rounded-full bg-[rgb(10_10_13_/_0.82)] px-2 py-1 font-mono text-2xs text-fg">Image unavailable</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={mark.imageUrl}
          alt=""
          width={512}
          height={512}
          onError={() => setFailed(true)}
          className="aspect-square w-full rounded-[20px] border border-dashed border-[rgb(255_255_255_/_0.4)] bg-[#111111] object-cover"
        />
      )}
      <div className="flex flex-col gap-0.5 px-1 pb-1 pt-2">
        <p dir="auto" className="text-sm font-semibold break-anywhere text-fg">
          {mark.name}
        </p>
        <p dir="auto" className="text-xs break-anywhere text-label">
          {mark.message}
        </p>
      </div>
    </li>
  );
}
