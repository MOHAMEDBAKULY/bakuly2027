"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { originFromEvent } from "@/lib/transition-origin";
import { isPlaygroundSpace, useSiteView, type SiteView } from "./view-state";

const pill = "dock-pill pointer-events-auto flex items-center gap-1 rounded-full p-0.5";
const textLink = "pressable inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium";
const iconLink = "dock-icon pressable relative inline-flex h-9 w-9 items-center justify-center rounded-full";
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

/**
 * Floating primary nav. Dashboard, Work, Playground, Posters, and Home share the Energy Halo Blast.
 * Inside the Playground space the left pill swaps Dashboard + Work for Posters; Home brings them back.
 */
export function Dock() {
  const path = usePathname();
  const { view, go } = useSiteView();
  const onHome = path === "/";
  const onWorkRoute = path.startsWith("/work/");
  const playgroundSpace = onHome && isPlaygroundSpace(view);

  const activate = (next: SiteView) => (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    go(next, originFromEvent(event));
  };

  return (
    <nav
      aria-label="Primary"
      data-dock={playgroundSpace ? "playground" : "main"}
      className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center gap-2 pr-[max(1rem,env(safe-area-inset-right))] pb-[calc(0.75rem+env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))]"
    >
      {/* The slot always measures Dashboard + Work, so swapping in the narrower Posters pill never moves the right pill. */}
      <div className="pointer-events-none relative flex items-center justify-end">
        <ul className={`${pill} invisible !pointer-events-none`} aria-hidden="true">
          <li>
            <span className={textLink}>Dashboard</span>
          </li>
          <li>
            <span className={textLink}>Work</span>
          </li>
        </ul>
        <ul className={`${pill} absolute top-0 right-0`}>
          {playgroundSpace ? (
            <li>
              <Link
                href="/#posters"
                aria-current={view === "posters" ? "page" : undefined}
                className={`${textLink} ${state(view === "posters")}`}
                onClick={activate("posters")}
              >
                Posters
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link
                  href="/"
                  aria-current={onHome && view === "dashboard" ? "page" : undefined}
                  className={`${textLink} ${state(onHome && view === "dashboard")}`}
                  onClick={activate("dashboard")}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/#work"
                  aria-current={(onHome && view === "work") || onWorkRoute ? "page" : undefined}
                  className={`${textLink} ${state((onHome && view === "work") || onWorkRoute)}`}
                  onClick={activate("work")}
                >
                  Work
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
      <ul className={pill}>
        <li>
          <Link
            href="/#playground"
            aria-label="Playground"
            aria-current={onHome && view === "playground" ? "page" : undefined}
            className={`${iconLink} ${state(onHome && view === "playground")}`}
            onClick={activate("playground")}
          >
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
          <Link
            href="/"
            aria-label="Home"
            className={`${iconLink} ${state(false)}`}
            onClick={activate("dashboard")}
          >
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
