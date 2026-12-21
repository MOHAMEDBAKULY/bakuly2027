"use client";

import { DashboardLink } from "@/components/state-actions";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center py-16 text-center">
      <p className="h-3.5 font-mono text-2xs uppercase tracking-[0.04em] text-micro">Error</p>
      <h1 className="mt-3 flex h-9 w-full max-w-sm items-center justify-center text-center text-3xl font-semibold tracking-[-0.02em] text-fg md:text-4xl">
        This page didn&apos;t load
      </h1>
      <p className="mt-3 h-10 w-full max-w-sm text-sm text-body">The view failed to come through. Try again, or return to the dashboard.</p>
      <div className="mt-6 flex h-10 w-full max-w-sm flex-wrap items-center justify-center gap-2">
        <button type="button" className="pressable inline-flex h-10 items-center rounded-full bg-fg px-4 text-sm font-medium text-canvas" onClick={() => reset()}>
          Try again
        </button>
        <DashboardLink className="pressable inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-medium text-fg" />
      </div>
    </div>
  );
}
