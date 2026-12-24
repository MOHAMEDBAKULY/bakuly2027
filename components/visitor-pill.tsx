"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatCount, ordinalSuffix } from "@/lib/ordinal";

const pillClass =
  "pressable inline-flex h-6 max-w-full items-center justify-center gap-1 overflow-hidden rounded-full border border-dashed border-[rgb(255_255_255_/_0.35)] bg-[rgb(87_87_87_/_0.06)] px-2 font-mono text-[9px] font-medium leading-3 tabular-nums text-label";

export function VisitorPill() {
  const [count, setCount] = useState<number | "loading" | "error">("loading");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void fetch("/api/visit", { method: "POST", cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("count");
        const data = (await res.json()) as { count?: number };
        if (typeof data.count === "number") setCount(data.count);
        else setCount("error");
      })
      .catch(() => {
        setCount("error");
      });
  }, []);

  return (
    <Link href="/visitors" className={pillClass}>
      {count === "loading" ? (
        <span className="inline-block h-3 w-[7.5rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" aria-hidden="true" />
      ) : count === "error" ? (
        <span>Visitors</span>
      ) : (
        <span className="truncate">
          You&apos;re the {formatCount(count)}
          <sup className="text-[0.7em]">{ordinalSuffix(count)}</sup> visitor
        </span>
      )}
      <span className="visitor-arrow relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="visitor-arrow-beep" />
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      </span>
      <span className="sr-only">Open visitors</span>
    </Link>
  );
}
