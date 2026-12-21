"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Bone } from "@/components/skeleton";
import { CompassGlyph, SunsetGlyph, WeatherGlyph } from "@/components/weather-icons";
import { WEATHER_FALLBACK, type WeatherPayload } from "@/lib/weather";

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
  const clamped = Math.max(0, Math.floor(ms));
  const millis = String(clamped % 1000).padStart(3, "0");
  const totalSec = Math.floor(clamped / 1000);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60);
  if (min === 0) return `${String(sec).padStart(2, "0")}.${millis}`;
  const hours = Math.floor(min / 60);
  if (hours === 0) return `${min}:${String(sec).padStart(2, "0")}.${millis}`;
  return `${hours}:${String(min % 60).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${millis}`;
}

const btn =
  "pressable h-10 min-w-20 rounded-lg border border-line bg-inner px-3 text-xs text-fg hover:border-line-strong hover:bg-hover-2 disabled:text-label disabled:hover:border-line disabled:hover:bg-inner";

const darkTile = "rounded-[16px] border border-white/[0.16] bg-[#070708]";

type WeatherView =
  | { status: "loading" }
  | { status: "ready"; data: WeatherPayload }
  | { status: "locating"; data: WeatherPayload };

async function loadWeather(query = ""): Promise<WeatherPayload> {
  const res = await fetch(`/api/weather${query}`, { cache: "no-store" });
  if (!res.ok) return WEATHER_FALLBACK;
  return (await res.json()) as WeatherPayload;
}

export function StopwatchWidget() {
  const [state, send] = useReducer(stopwatch, { status: "idle" });
  const [weather, setWeather] = useState<WeatherView>({ status: "loading" });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "running") return;
    let frame = 0;
    const loop = (at: number) => {
      send({ type: "tick", at });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [state.status]);

  useEffect(() => {
    let cancelled = false;
    loadWeather()
      .then((data) => {
        if (!cancelled) setWeather({ status: "ready", data });
      })
      .catch(() => {
        if (!cancelled) setWeather({ status: "ready", data: WEATHER_FALLBACK });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const primaryLabel = state.status === "running" ? "Pause" : state.status === "paused" ? "Resume" : "Start";
  const readout = formatMs(elapsedMs(state));
  const data = weather.status === "loading" ? null : weather.data;

  function toggle() {
    send({ type: state.status === "running" ? "pause" : "start", at: performance.now() });
  }

  function refineLocation() {
    if (!navigator.geolocation || weather.status === "loading") return;
    const current = weather.status === "ready" || weather.status === "locating" ? weather.data : WEATHER_FALLBACK;
    setWeather({ status: "locating", data: current });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const params = new URLSearchParams({
          lat: String(pos.coords.latitude),
          lon: String(pos.coords.longitude),
        });
        loadWeather(`?${params}`)
          .then((next) => setWeather({ status: "ready", data: next }))
          .catch(() => setWeather({ status: "ready", data: current }));
      },
      () => setWeather({ status: "ready", data: current }),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  }

  return (
    <div
      ref={cardRef}
      className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-card p-4"
      onKeyDown={(event) => {
        if (event.key !== " " && event.code !== "Space") return;
        const target = event.target as HTMLElement;
        if (target.closest("button")) return;
        if (!cardRef.current?.contains(target) && target !== cardRef.current) return;
        event.preventDefault();
        toggle();
      }}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h3 className="min-w-0 truncate text-base font-semibold text-fg">Stopwatch</h3>
        <span className="shrink-0 font-mono text-2xs text-micro" aria-live="polite">
          state: <span className="inline-block w-[7ch]">{state.status}</span>
        </span>
      </div>

      <div className="h-[160px] w-full shrink-0 rounded-[24px] bg-black p-1.5">
        <div className="grid h-full grid-cols-[1.05fr_1fr] gap-1.5">
          <div className="flex min-w-0 flex-col justify-between rounded-[16px] bg-[#5CB8FF] px-2.5 py-2 text-[#09090B]">
            {data ? (
              <>
                <div className="flex min-w-0 items-center gap-1.5">
                  <WeatherGlyph icon={data.icon} className="h-4 w-4 shrink-0" />
                  <p className="min-w-0 truncate text-xs font-medium tracking-tight">{data.condition}</p>
                </div>
                <p className="text-[36px] leading-none font-semibold tracking-tight tabular-nums md:text-[40px]">
                  {data.tempC}°
                </p>
                <button
                  type="button"
                  className="pressable max-w-full truncate rounded-sm text-left text-sm font-medium tracking-tight"
                  onClick={refineLocation}
                  aria-label={`Weather for ${data.city}. Use current location`}
                >
                  {weather.status === "locating" ? "Locating…" : data.city}
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1.5">
                  <Bone className="h-4 w-4 rounded-full bg-black/15" />
                  <Bone className="h-3.5 w-16 rounded-sm bg-black/15" />
                </div>
                <Bone className="h-9 w-[3.2ch] rounded-md bg-black/15 md:h-10" />
                <Bone className="h-4 w-20 rounded-sm bg-black/15" />
              </>
            )}
          </div>

          <div className="grid min-w-0 grid-rows-[1fr_1fr] gap-1.5">
            <div className="grid min-h-0 grid-cols-2 gap-1.5">
              <div className={`${darkTile} flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 py-1`}>
                {data ? (
                  <>
                    <CompassGlyph deg={data.windDeg} className="h-7 w-7" />
                    <p className="whitespace-nowrap text-[10px] leading-3 text-[#F4F4F5] tabular-nums">
                      {data.windKmh} km/h
                    </p>
                  </>
                ) : (
                  <>
                    <Bone className="h-7 w-7 rounded-full" />
                    <Bone className="h-3 w-12 rounded-sm" />
                  </>
                )}
              </div>
              <div className={`${darkTile} flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 py-1`}>
                {data ? (
                  <>
                    <SunsetGlyph className="h-6 w-6" />
                    <p className="text-[11px] leading-4 text-[#F4F4F5] tabular-nums">{data.sunset}</p>
                  </>
                ) : (
                  <>
                    <Bone className="h-6 w-6 rounded-full" />
                    <Bone className="h-3 w-10 rounded-sm" />
                  </>
                )}
              </div>
            </div>
            <div className={`${darkTile} flex min-w-0 items-center justify-center px-2`}>
              <p
                className="w-[9ch] text-center text-[24px] leading-none font-medium tracking-tight text-[#F4F4F5] tabular-nums md:text-[26px]"
                aria-live="off"
              >
                {readout}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto flex gap-2">
        <button type="button" className={btn} onClick={toggle}>
          {primaryLabel}
        </button>
        <button type="button" className={btn} disabled={state.status === "idle"} onClick={() => send({ type: "reset" })}>
          Reset
        </button>
      </div>
    </div>
  );
}

const RECRUITER_STEPS = [
  "Reading inbox...",
  "Reviewing profile...",
  "Writing summary...",
  "Syncing to Notion...",
  "Summary finalized",
] as const;

const STEP_MS = 700;

type RecruiterState =
  | { status: "idle"; done: 0 }
  | { status: "running"; done: 1 | 2 | 3 | 4 }
  | { status: "complete"; done: 5 };

function recruiterCopy(state: RecruiterState) {
  if (state.status === "idle") return "Ready to run";
  return RECRUITER_STEPS[state.done - 1];
}

function MailMark() {
  return (
    <span className="relative z-[3] grid h-7 w-7 place-items-center rounded-full bg-[#1B8EFF] ring-2 ring-black">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
        <rect x="1.6" y="3.4" width="12.8" height="9.2" rx="1.6" fill="none" stroke="#fff" strokeWidth="1.4" />
        <path d="M2.2 4.4 8 8.6l5.8-4.2" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function GlobeMark() {
  return (
    <span className="relative z-[2] grid h-7 w-7 place-items-center rounded-full bg-[#38BDF8] ring-2 ring-black">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
        <circle cx="8" cy="8" r="5.2" fill="none" stroke="#fff" strokeWidth="1.3" />
        <path d="M2.8 8h10.4M8 2.8c1.6 1.7 2.4 3.4 2.4 5.2S9.6 11.5 8 13.2C6.4 11.5 5.6 9.8 5.6 8S6.4 4.5 8 2.8Z" fill="none" stroke="#fff" strokeWidth="1.2" />
      </svg>
    </span>
  );
}

function NotionMark() {
  return (
    <span className="relative z-[1] grid h-7 w-7 place-items-center rounded-full bg-white ring-2 ring-black">
      <span className="text-[13px] leading-none font-semibold text-black">N</span>
    </span>
  );
}

function StepNode({ done }: { done: boolean }) {
  if (done) {
    return (
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1B8EFF]">
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
          <path d="M3.4 8.2 6.5 11.2 12.6 4.8" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  return <span className="h-7 w-7 shrink-0 rounded-full border-2 border-[#24568F] bg-black" />;
}

export function SubmitWidget() {
  const [state, setState] = useState<RecruiterState>({ status: "idle", done: 0 });
  const [fill, setFill] = useState(0);
  const timerRef = useRef<number | null>(null);

  function clearTimer() {
    if (timerRef.current != null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => () => clearTimer(), []);

  useEffect(() => {
    if (state.status !== "running") return;
    setFill(0);
    let frame2 = 0;
    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => setFill(100));
    });
    timerRef.current = window.setTimeout(() => {
      setFill(0);
      setState((current) => {
        if (current.status !== "running") return current;
        const next = (current.done + 1) as 2 | 3 | 4 | 5;
        if (next === 5) return { status: "complete", done: 5 };
        return { status: "running", done: next };
      });
    }, STEP_MS);
    return () => {
      window.cancelAnimationFrame(frame1);
      window.cancelAnimationFrame(frame2);
      clearTimer();
    };
  }, [state]);

  function start() {
    clearTimer();
    setFill(0);
    setState({ status: "running", done: 1 });
  }

  function reset() {
    clearTimer();
    setFill(0);
    setState({ status: "idle", done: 0 });
  }

  const primaryLabel = state.status === "complete" ? "Run again" : state.status === "running" ? "Running" : "Start";
  const done = state.done;

  return (
    <div className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-card p-4">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h3 className="min-w-0 truncate text-base font-semibold text-fg">Submit state machine</h3>
        <span className="shrink-0 font-mono text-2xs text-micro" aria-live="polite">
          state: <span className="inline-block w-[8ch]">{state.status}</span>
        </span>
      </div>

      <div className="flex h-[160px] w-full shrink-0 flex-col justify-between rounded-[26px] bg-black px-4 py-4">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <p className="text-base font-semibold text-white">Recruiter</p>
          <span className="flex items-center -space-x-1.5" aria-hidden="true">
            <MailMark />
            <GlobeMark />
            <NotionMark />
          </span>
        </div>

        <div className="flex items-center" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className={`flex items-center ${step < 5 ? "min-w-0 flex-1" : ""}`}>
              <StepNode done={step <= done} />
              {step < 5 ? (
                <span className="relative mx-1.5 h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#1C3D66]">
                  <span
                    className="recruiter-fill absolute inset-y-0 left-0 rounded-full bg-[#1B8EFF]"
                    style={{
                      width:
                        step < done ? "100%" : step === done && state.status === "running" ? `${fill}%` : "0%",
                    }}
                  />
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="flex min-w-0 items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-[#8E8E93]" role="status">
            {recruiterCopy(state)}
          </p>
          <p className="shrink-0 text-sm text-[#8E8E93] tabular-nums">{done} of 5</p>
        </div>
      </div>

      <div className="mt-auto flex gap-2">
        <button type="button" className={btn} disabled={state.status === "running"} onClick={start}>
          {primaryLabel}
        </button>
        <button type="button" className={btn} disabled={state.status === "idle"} onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
