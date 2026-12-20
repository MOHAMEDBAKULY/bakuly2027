"use client";

import { useReducer } from "react";

/** "animated" for pointer input; keyboard input jumps instantly (reduced motion is handled in CSS). */
export type Motion = "animated" | "instant";
type State = { page: number; motion: Motion };
type Event = { type: "prev" | "next"; motion: Motion; count: number };

function reducer(state: State, event: Event): State {
  const step = event.type === "next" ? 1 : -1;
  return { page: (state.page + step + event.count) % event.count, motion: event.motion };
}

/** Keyboard activation of a button dispatches a click with detail 0. */
const motionOf = (e: React.MouseEvent): Motion => (e.detail === 0 ? "instant" : "animated");

/** Shared wrap-around pager for the Life & Photos slider and the Reading shelf. */
export function usePager(count: number) {
  const [state, send] = useReducer(reducer, { page: 0, motion: "animated" });
  return {
    page: state.page,
    trackClass: state.motion === "animated" ? "slider-track" : "",
    prev: (e: React.MouseEvent) => send({ type: "prev", motion: motionOf(e), count }),
    next: (e: React.MouseEvent) => send({ type: "next", motion: motionOf(e), count }),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") send({ type: "prev", motion: "instant", count });
      else if (e.key === "ArrowRight") send({ type: "next", motion: "instant", count });
      else return;
      e.preventDefault();
    },
  };
}

const pagerControl =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-inner text-label transition-transform duration-150 ease-out hover:border-line-strong hover:bg-hover hover:text-fg active:scale-[0.97] motion-reduce:transition-none lg:h-8 lg:w-8";

/** ← counter →, with a fixed-width counter so the arrows never move. The counter doubles as the live region. */
export function PagerControls({
  noun,
  counter,
  announce,
  width,
  prev,
  next,
}: {
  noun: string;
  counter: string;
  announce: string;
  width: string;
  prev: (e: React.MouseEvent) => void;
  next: (e: React.MouseEvent) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label={`Previous ${noun}`} className={pagerControl} onClick={prev}>
        <span aria-hidden="true">←</span>
      </button>
      <p aria-live="polite" className={`${width} text-center font-mono text-2xs tabular-nums text-label`}>
        {counter}
        <span className="sr-only">: {announce}</span>
      </p>
      <button type="button" aria-label={`Next ${noun}`} className={pagerControl} onClick={next}>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
