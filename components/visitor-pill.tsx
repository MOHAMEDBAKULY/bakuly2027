"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatCount, ordinalSuffix } from "@/lib/ordinal";

const pillClass =
  "pressable inline-flex h-6 min-w-[13.5rem] items-center justify-center gap-1.5 rounded-full border border-dashed border-[rgb(255_255_255_/_0.35)] bg-[rgb(87_87_87_/_0.06)] px-2.5 font-mono text-xs font-bold tabular-nums text-label md:h-6";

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
    <div className="flex justify-center pt-4 md:pt-6">
      <Link href="/visitors" className={pillClass}>
        {count === "loading" ? (
          <span className="inline-block h-3.5 w-[11.5rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" aria-hidden="true" />
        ) : count === "error" ? (
          <span>Visitors</span>
        ) : (
          <span>
            You&apos;re the {formatCount(count)}
            <sup className="text-[0.7em]">{ordinalSuffix(count)}</sup> visitor
          </span>
        )}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
        <span className="sr-only">Open visitors</span>
      </Link>
    </div>
  );
}
