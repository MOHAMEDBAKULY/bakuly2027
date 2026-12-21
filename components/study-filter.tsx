"use client";

import { useState } from "react";
import type { Work } from "@/lib/content";
import { StatusCard } from "./status-card";

type Filter = "all" | "case-study" | "research";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "case-study", label: "Case Studies" },
  { id: "research", label: "Research" },
];

/** Rows are server-rendered and passed in by slug so this stays a thin client island. */
export function StudyFilter({ items, rows }: { items: Work[]; rows: Record<string, React.ReactNode> }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = items.filter((w) => filter === "all" || w.kind === filter);

  return (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label="Filter case studies and research" className="flex flex-wrap gap-1.5">
        {filters.map((f) => {
          const count = f.id === "all" ? items.length : items.filter((w) => w.kind === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className="pressable h-10 shrink-0 rounded-full border border-line bg-inner px-3.5 text-xs text-label hover:border-line-strong hover:text-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-canvas"
            >
              {f.label} <span className="font-mono tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} items
      </p>
      {visible.length === 0 ? (
        <StatusCard eyebrow="Coming soon" title="Nothing in this group yet" />
      ) : (
        <ul className="flex min-w-0 flex-col">{visible.map((w) => rows[w.slug])}</ul>
      )}
    </div>
  );
}
