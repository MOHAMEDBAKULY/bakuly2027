"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="pressable no-print inline-flex h-10 shrink-0 items-center rounded-full border border-line-strong px-3 text-xs font-medium text-fg hover:bg-hover lg:h-8"
    >
      Print / Save as PDF
    </button>
  );
}
