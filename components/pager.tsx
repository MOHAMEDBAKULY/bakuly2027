"use client";

import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useReducer, useRef } from "react";

/** "animated" for pointer input; keyboard input jumps instantly (reduced motion is handled in CSS). */
export type Motion = "animated" | "instant";
type State = { page: number; motion: Motion };
type Event = { type: "prev" | "next"; motion: Motion; count: number } | { type: "goto"; page: number; motion: Motion };

function reducer(state: State, event: Event): State {
  switch (event.type) {
    case "goto":
      return { page: event.page, motion: event.motion };
    case "prev":
      return { page: (state.page - 1 + event.count) % event.count, motion: event.motion };
    case "next":
      return { page: (state.page + 1) % event.count, motion: event.motion };
  }
}

/** Keyboard activation of a button dispatches a click with detail 0. */
const motionOf = (e: React.MouseEvent): Motion => (e.detail === 0 ? "instant" : "animated");

/** Shared wrap-around pager for the Life & Photos slider and the Reading shelf. */
export function usePager(count: number) {
  const [state, send] = useReducer(reducer, { page: 0, motion: "animated" });
  return {
    page: state.page,
    count,
    trackClass: state.motion === "animated" ? "slider-track" : "",
    prev: (e: React.MouseEvent) => send({ type: "prev", motion: motionOf(e), count }),
    next: (e: React.MouseEvent) => send({ type: "next", motion: motionOf(e), count }),
    step: (dir: "prev" | "next", motion: Motion) => send({ type: dir, motion, count }),
    goto: (page: number, e: React.MouseEvent) => send({ type: "goto", page, motion: motionOf(e) }),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") send({ type: "prev", motion: "instant", count });
      else if (e.key === "ArrowRight") send({ type: "next", motion: "instant", count });
      else return;
      e.preventDefault();
    },
  };
}

type Pager = ReturnType<typeof usePager>;

/** Visually hidden; announces each page change. */
export function PagerStatus({ children }: { children: React.ReactNode }) {
  return (
    <p aria-live="polite" className="sr-only">
      {children}
    </p>
  );
}

const arrow =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-inner text-label transition-transform duration-150 ease-out hover:border-line-strong hover:bg-hover hover:text-fg active:scale-[0.97] motion-reduce:transition-none lg:h-8 lg:w-8";

export function PagerArrows({ pager, noun }: { pager: Pager; noun: string }) {
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label={`Previous ${noun}`} className={arrow} onClick={pager.prev}>
        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <button type="button" aria-label={`Next ${noun}`} className={arrow} onClick={pager.next}>
        <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * One dot per page, roving tabindex: only the active dot is a tab stop, and when a dot has
 * focus, ArrowLeft/Right (handled by the card) move focus along with the page.
 * Dots are micro (~4.8:1 on card) and fg when active, on a 14px pitch (8px visual gap). Hit areas split
 * the pitch at the midpoints, the outer two extend 5px outward, and all are 24px tall (40px below lg).
 */
export function PagerDots({ pager }: { pager: Pager }) {
  const group = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dots = group.current?.querySelectorAll("button");
    if (dots && group.current?.contains(document.activeElement)) dots[pager.page]?.focus();
  }, [pager.page]);

  return (
    <div ref={group} role="group" aria-label="Pages" className="flex items-center">
      {Array.from({ length: pager.count }, (_, i) => {
        const active = i === pager.page;
        return (
          <button
            key={i}
            type="button"
            aria-label={`Page ${i + 1} of ${pager.count}`}
            aria-current={active ? "true" : undefined}
            tabIndex={active ? 0 : -1}
            onClick={(e) => pager.goto(i, e)}
            className="group inline-flex h-10 w-3.5 items-center justify-center rounded-full first:w-[19px] first:justify-end first:pr-1 last:w-[19px] last:justify-start last:pl-1 lg:h-6"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${active ? "bg-fg" : "bg-micro group-hover:bg-label"}`}
            />
          </button>
        );
      })}
    </div>
  );
}
