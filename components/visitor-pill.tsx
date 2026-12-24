"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatCount, ordinalSuffix } from "@/lib/ordinal";

const pillClass =
  "pressable ml-auto inline-flex h-6 max-w-full items-center justify-center gap-1 overflow-hidden rounded-full border border-dashed border-[rgb(255_255_255_/_0.35)] bg-[rgb(87_87_87_/_0.06)] px-1.5 font-mono text-[7px] font-medium leading-[9px] tabular-nums text-label";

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
        <span className="inline-block h-2.5 w-[6.5rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" aria-hidden="true" />
      ) : count === "error" ? (
        <span>Visitors</span>
      ) : (
        <span className="whitespace-nowrap">
          You&apos;re the {formatCount(count)}
          <sup className="text-[0.7em]">{ordinalSuffix(count)}</sup> visitor
        </span>
      )}
      <span className="visitor-arrow inline-flex h-3 w-3 shrink-0 items-center justify-center" aria-hidden="true">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      </span>
      <span className="sr-only">Open visitors</span>
    </Link>
  );
}
