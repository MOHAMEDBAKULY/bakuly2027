"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { visitorCountSamples } from "@/lib/break-ui/visitor-counts";
import { isBreakUiEnabled } from "@/lib/break-ui/mode";
import { formatVisitorCount } from "@/lib/format";
import { ordinalSuffix } from "@/lib/ordinal";
import { usePortfolio } from "./break-ui-provider";

const pillClass =
  "visitor-pill pressable ml-auto inline-flex h-6 min-w-[13.25rem] max-w-full items-center justify-center gap-1 overflow-hidden rounded-full border border-dashed border-[rgb(255_255_255_/_0.35)] bg-[rgb(87_87_87_/_0.06)] px-1.5 font-mono text-2xs font-medium tabular-nums text-label";

function sampleCount(raw: string | null): number | null {
  if (!isBreakUiEnabled() || raw === null) return null;
  const value = Number(raw);
  return visitorCountSamples.includes(value as (typeof visitorCountSamples)[number]) ? value : null;
}

function VisitorPillReady() {
  const { visitorCount } = usePortfolio();
  const sample = sampleCount(useSearchParams().get("visitors"));
  const fixtureCount = sample ?? visitorCount;
  const [count, setCount] = useState<number | "loading" | "error">(
    fixtureCount === null ? "loading" : fixtureCount,
  );
  const started = useRef(false);

  useEffect(() => {
    if (fixtureCount !== null) {
      setCount(fixtureCount);
      return;
    }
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
  }, [fixtureCount]);

  const formatted = typeof count === "number" ? formatVisitorCount(count) : null;
  const suffix = typeof count === "number" ? ordinalSuffix(count) : null;
  const fullLabel =
    formatted && suffix ? `You're the ${formatted.full}${suffix} visitor` : undefined;

  return (
    <Link
      href="/visitors"
      className={pillClass}
      title={fullLabel}
      aria-label={fullLabel ? `${fullLabel}. Open visitors` : undefined}
    >
      {count === "loading" ? (
        <span className="inline-block h-2.5 w-[11rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" aria-hidden="true" />
      ) : count === "error" ? (
        <span>Visitors</span>
      ) : formatted && suffix ? (
        <span className="whitespace-nowrap">
          You&apos;re the {formatted.display}
          {formatted.compact ? null : <sup className="text-2xs">{suffix}</sup>} visitor
        </span>
      ) : null}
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

export function VisitorPill() {
  return (
    <Suspense
      fallback={
        <span className={`${pillClass} pointer-events-none`} aria-hidden="true">
          <span className="inline-block h-2.5 w-[11rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" />
          <span className="visitor-arrow inline-flex h-3 w-3 shrink-0" />
        </span>
      }
    >
      <VisitorPillReady />
    </Suspense>
  );
}
