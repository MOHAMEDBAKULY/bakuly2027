"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pill =
  "pointer-events-auto flex items-center gap-1 rounded-full border border-line-strong bg-card/80 p-1 shadow-[0_8px_24px_rgb(0_0_0/0.45)] backdrop-blur-md";
const textLink = "inline-flex h-10 items-center rounded-full px-4 text-sm font-medium";
const iconLink = "dock-icon relative inline-flex h-10 w-10 items-center justify-center rounded-full";
const state = (active: boolean) => (active ? "bg-hover-2 text-fg" : "text-label hover:bg-hover hover:text-fg");

const icon = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Floating primary nav. Dashboard is current on /, Work on /work/*; /cv marks neither. */
export function Dock() {
  const path = usePathname();
  const onHome = path === "/";
  const onWork = path.startsWith("/work/");

  return (
    <nav
      aria-label="Primary"
      className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center gap-2 px-4 pb-[calc(12px+env(safe-area-inset-bottom))]"
    >
      <ul className={pill}>
        <li>
          <Link href="/#top" aria-current={onHome ? "page" : undefined} className={`${textLink} ${state(onHome)}`}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/#work" aria-current={onWork ? "page" : undefined} className={`${textLink} ${state(onWork)}`}>
            Work
          </Link>
        </li>
      </ul>
      <ul className={pill}>
        <li>
          <Link href="/#desk" aria-label="Playground" className={`${iconLink} ${state(false)}`}>
            <svg {...icon}>
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <circle cx="17.5" cy="17.5" r="3.5" />
            </svg>
            <span className="dock-tip" aria-hidden="true">
              Playground
            </span>
          </Link>
        </li>
        <li>
          <Link href="/" aria-label="Home" className={`${iconLink} ${state(false)}`}>
            <svg {...icon}>
              <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
            </svg>
            <span className="dock-tip" aria-hidden="true">
              Home
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
