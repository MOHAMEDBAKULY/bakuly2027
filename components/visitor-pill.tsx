"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { visitorCountSamples } from "@/lib/break-ui/visitor-counts";
import { isBreakUiEnabled } from "@/lib/break-ui/mode";
import { formatVisitorCount } from "@/lib/format";
import { ordinalSuffix } from "@/lib/ordinal";
import { usePortfolio } from "./break-ui-provider";

const SESSION_KEY = "bk_visit";

const pillClass =
  "visitor-pill pressable ml-auto inline-flex h-6 min-w-[183px] max-w-full items-center justify-center gap-1 overflow-hidden rounded-full border border-dashed border-[rgb(255_255_255_/_0.35)] bg-[rgb(87_87_87_/_0.06)] px-1.5 font-mono text-3xs font-medium tabular-nums text-label";

type PillState =
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "numbered"; count: number }
  | { kind: "total"; count: number }
  | { kind: "owner" };

type VisitPayload = {
  count?: number;
  numbered?: boolean;
  owner?: boolean;
};

function sampleCount(raw: string | null): number | null {
  if (!isBreakUiEnabled() || raw === null) return null;
  const value = Number(raw);
  return visitorCountSamples.includes(value as (typeof visitorCountSamples)[number]) ? value : null;
}

function readSession(): PillState | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as PillState;
    if (data?.kind === "numbered" && typeof data.count === "number") return data;
    if (data?.kind === "total" && typeof data.count === "number") return data;
    if (data?.kind === "owner") return data;
    return null;
  } catch {
    return null;
  }
}

function writeSession(state: PillState) {
  if (state.kind === "loading" || state.kind === "error") return;
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
  } catch {
    // Private mode can block sessionStorage. The cookie still keeps the number.
  }
}

function stateFromPayload(data: VisitPayload): PillState {
  if (data.owner) return { kind: "owner" };
  if (typeof data.count !== "number") return { kind: "error" };
  if (data.numbered === false) return { kind: "total", count: data.count };
  return { kind: "numbered", count: data.count };
}

function VisitorPillReady() {
  const { visitorCount } = usePortfolio();
  const sample = sampleCount(useSearchParams().get("visitors"));
  const fixtureCount = sample ?? visitorCount;
  const [state, setState] = useState<PillState>(
    fixtureCount === null ? { kind: "loading" } : { kind: "numbered", count: fixtureCount },
  );
  const started = useRef(false);

  useEffect(() => {
    if (fixtureCount !== null) {
      setState({ kind: "numbered", count: fixtureCount });
      return;
    }
    const cached = readSession();
    if (cached) {
      setState(cached);
      return;
    }
    if (started.current) return;
    started.current = true;
    void fetch("/api/visit", { method: "POST", cache: "no-store", credentials: "same-origin" })
      .then(async (res) => {
        if (!res.ok) throw new Error("count");
        const next = stateFromPayload((await res.json()) as VisitPayload);
        writeSession(next);
        setState(next);
      })
      .catch(() => {
        setState({ kind: "error" });
      });
  }, [fixtureCount]);

  const numbered = state.kind === "numbered" ? formatVisitorCount(state.count) : null;
  const numberedSuffix = state.kind === "numbered" ? ordinalSuffix(state.count) : null;
  const total = state.kind === "total" ? formatVisitorCount(state.count) : null;
  const fullLabel =
    numbered && numberedSuffix
      ? `You're the ${numbered.full}${numberedSuffix} visitor`
      : state.kind === "owner"
        ? "Welcome back"
        : total
          ? `${total.full} visitors`
          : undefined;

  return (
    <Link
      href="/visitors"
      className={pillClass}
      title={fullLabel}
      aria-label={fullLabel ? `${fullLabel}. Open visitors` : undefined}
    >
      {state.kind === "loading" ? (
        <span className="inline-block h-2.5 w-[9.5rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" aria-hidden="true" />
      ) : state.kind === "error" ? (
        <span>Visitors</span>
      ) : state.kind === "owner" ? (
        <span className="whitespace-nowrap">Welcome back</span>
      ) : state.kind === "total" && total ? (
        <span className="whitespace-nowrap">{total.display} visitors</span>
      ) : numbered && numberedSuffix ? (
        <span className="whitespace-nowrap">
          You&apos;re the {numbered.display}
          {numbered.compact ? null : <sup>{numberedSuffix}</sup>} visitor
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
          <span className="inline-block h-2.5 w-[9.5rem] rounded-sm bg-[rgb(255_255_255_/_0.08)]" />
          <span className="visitor-arrow inline-flex h-3 w-3 shrink-0" />
        </span>
      }
    >
      <VisitorPillReady />
    </Suspense>
  );
}
