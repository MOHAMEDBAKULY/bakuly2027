"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DATA_MODES, parseDataMode, type DataMode } from "@/lib/break-ui/mode";

const labels: Record<DataMode, string> = {
  demo: "Demo data",
  worst: "Worst case",
  empty: "Empty",
  one: "One",
  huge: "Huge",
};

export function BreakUiToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const mode = parseDataMode(params.get("data"));

  const select = (next: DataMode) => {
    const query = new URLSearchParams(params.toString());
    query.set("data", next);
    const search = query.toString();
    router.replace(search ? `${pathname}?${search}` : pathname);
    router.refresh();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Fixture data"
      style={{
        position: "fixed",
        left: "50%",
        bottom: "calc(4.75rem + env(safe-area-inset-bottom))",
        transform: "translateX(-50%)",
        zIndex: 80,
        display: "flex",
        gap: 2,
        padding: 3,
        borderRadius: 999,
        background: "#d4d4d8",
        fontFamily: "system-ui, sans-serif",
        fontSize: 12,
        lineHeight: "16px",
        boxShadow: "0 1px 8px rgb(0 0 0 / 0.28)",
      }}
    >
      {DATA_MODES.map((item) => {
        const active = item === mode;
        return (
          <button
            key={item}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => select(item)}
            style={{
              border: 0,
              borderRadius: 999,
              padding: "6px 10px",
              cursor: "pointer",
              background: active ? "#ffffff" : "transparent",
              color: "#18181b",
              font: "inherit",
            }}
          >
            {labels[item]}
          </button>
        );
      })}
    </div>
  );
}
