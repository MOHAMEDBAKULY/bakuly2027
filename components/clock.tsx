"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Nairobi",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => formatter.format(Date.now());
const getServerSnapshot = () => "--:--:--";

/** Monospace + fixed 8ch width so server placeholder and live time occupy identical space. */
export function NairobiClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className="inline-flex items-baseline gap-1.5 font-mono text-xs tabular-nums">
      <span className="inline-block w-[8ch]">{time}</span>
      <span className="text-2xs text-mid">EAT · UTC+3</span>
    </span>
  );
}
