"use client";

import { useEffect, useReducer } from "react";

type StopwatchState =
  | { status: "idle" }
  | { status: "running"; startedAt: number; elapsed: number; now: number }
  | { status: "paused"; elapsed: number };

type StopwatchEvent =
  | { type: "start"; at: number }
  | { type: "pause"; at: number }
  | { type: "tick"; at: number }
  | { type: "reset" };

function stopwatch(state: StopwatchState, event: StopwatchEvent): StopwatchState {
  switch (state.status) {
    case "idle":
      return event.type === "start" ? { status: "running", startedAt: event.at, elapsed: 0, now: event.at } : state;
    case "running":
      if (event.type === "tick") return { ...state, now: event.at };
      if (event.type === "pause") return { status: "paused", elapsed: state.elapsed + event.at - state.startedAt };
      if (event.type === "reset") return { status: "idle" };
      return state;
    case "paused":
      if (event.type === "start") return { status: "running", startedAt: event.at, elapsed: state.elapsed, now: event.at };
      if (event.type === "reset") return { status: "idle" };
      return state;
  }
}

function elapsedMs(s: StopwatchState) {
  if (s.status === "idle") return 0;
  if (s.status === "paused") return s.elapsed;
  return s.elapsed + s.now - s.startedAt;
}

function formatMs(ms: number) {
  const cs = Math.floor(ms / 10) % 100;
  const sec = Math.floor(ms / 1000) % 60;
  const min = Math.floor(ms / 60000) % 100;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

const btn =
  "pressable h-10 min-w-20 rounded-lg border border-line bg-inner px-3 text-xs text-fg hover:border-line-strong hover:bg-hover-2 disabled:text-label disabled:hover:border-line disabled:hover:bg-inner";

export function StopwatchWidget() {
  const [state, send] = useReducer(stopwatch, { status: "idle" });

  useEffect(() => {
    if (state.status !== "running") return;
    const id = window.setInterval(() => send({ type: "tick", at: performance.now() }), 50);
    return () => window.clearInterval(id);
  }, [state.status]);

  const primaryLabel = state.status === "running" ? "Pause" : state.status === "paused" ? "Resume" : "Start";

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-line bg-card p-4">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h3 className="min-w-0 truncate text-base font-semibold text-fg">Stopwatch</h3>
        <span className="shrink-0 font-mono text-2xs text-micro" aria-live="polite">
          state: <span className="inline-block w-[7ch]">{state.status}</span>
        </span>
      </div>
      <p className="font-mono text-xl tabular-nums text-fg" aria-hidden="true">
        {formatMs(elapsedMs(state))}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          className={btn}
          onClick={() => send({ type: state.status === "running" ? "pause" : "start", at: performance.now() })}
        >
          {primaryLabel}
        </button>
        <button type="button" className={btn} disabled={state.status === "idle"} onClick={() => send({ type: "reset" })}>
          Reset
        </button>
      </div>
    </div>
  );
}

type SubmitState = "idle" | "submitting" | "success" | "error";
type SubmitEvent = "submit" | "resolve" | "reject" | "reset";

const submitMachine: Record<SubmitState, Partial<Record<SubmitEvent, SubmitState>>> = {
  idle: { submit: "submitting" },
  submitting: { resolve: "success", reject: "error" },
  success: { reset: "idle" },
  error: { submit: "submitting", reset: "idle" },
};

function submitReducer(state: SubmitState, event: SubmitEvent): SubmitState {
  return submitMachine[state][event] ?? state;
}

const submitCopy: Record<SubmitState, string> = {
  idle: "Ready",
  submitting: "Sending…",
  success: "Sent",
  error: "Failed (simulated)",
};

export function SubmitWidget() {
  const [state, send] = useReducer(submitReducer, "idle");
  const [attempt, bump] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    if (state !== "submitting") return;
    const id = window.setTimeout(() => send(attempt % 2 === 0 ? "resolve" : "reject"), 900);
    return () => window.clearTimeout(id);
  }, [state, attempt]);

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-line bg-card p-4">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h3 className="min-w-0 truncate text-base font-semibold text-fg">Submit state machine</h3>
        <span className="shrink-0 font-mono text-2xs text-micro">alternates success / error</span>
      </div>
      <p className="font-mono text-lg text-fg" role="status">
        {submitCopy[state]}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          className={btn}
          disabled={state === "submitting" || state === "success"}
          onClick={() => {
            bump();
            send("submit");
          }}
        >
          {state === "error" ? "Retry" : "Submit"}
        </button>
        <button
          type="button"
          className={btn}
          disabled={state === "idle" || state === "submitting"}
          onClick={() => send("reset")}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
