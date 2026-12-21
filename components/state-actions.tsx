"use client";

import { originFromEvent } from "@/lib/transition-origin";

import Link from "next/link";
import { useSiteView } from "./view-state";

const primary =
  "pressable inline-flex h-10 items-center rounded-full bg-fg px-4 text-sm font-medium text-canvas";
const quiet =
  "pressable inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-medium text-fg";

export function DashboardLink({ className = primary }: { className?: string }) {
  const { go } = useSiteView();
  return (
    <Link
      href="/"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go("dashboard", originFromEvent(event));
      }}
    >
      Back to Dashboard
    </Link>
  );
}

export function WorkLink({ className = quiet }: { className?: string }) {
  const { go } = useSiteView();
  return (
    <Link
      href="/#work"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go("work", originFromEvent(event));
      }}
    >
      View Work
    </Link>
  );
}
