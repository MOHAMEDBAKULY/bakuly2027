"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readVisitorNumber } from "@/lib/visitor-session";

const PLACEHOLDER = "Visitor number 00";

/** Compact dashboard link. Number and marks stay in this browser session. */
export function VisitorMark() {
  const [number, setNumber] = useState<number | null>(null);

  useEffect(() => {
    setNumber(readVisitorNumber());
  }, []);

  const count = number == null ? "00" : String(number);

  return (
    <Link
      href="/visitors"
      aria-label={number == null ? PLACEHOLDER : `Visitor number ${number}`}
      className="visitor-mark pressable inline-flex min-h-10 max-w-[calc(100%-10.5rem)] shrink-0 items-center justify-center rounded-full px-2.5 text-2xs font-medium tabular-nums lg:min-h-8 lg:max-w-none"
    >
      <span className={`visitor-mark-label ${number == null ? "invisible" : ""}`}>
        <span className="visitor-mark-kicker">Visitor number</span>{" "}
        <span className="visitor-mark-count">{count}</span>
      </span>
    </Link>
  );
}
