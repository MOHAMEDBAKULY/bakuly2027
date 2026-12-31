"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Bone } from "@/components/skeleton";
import { CompassGlyph, SunsetGlyph, WeatherGlyph } from "@/components/weather-icons";
import { WEATHER_FALLBACK, type WeatherPayload } from "@/lib/weather";
import { usePortfolio } from "./break-ui-provider";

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
  "pressable h-8 min-w-[68px] rounded-lg border border-line bg-inner px-3 text-xs font-normal text-fg hover:border-line-strong hover:bg-hover-2 disabled:text-label disabled:hover:border-line disabled:hover:bg-inner";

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
  const { weather: fixtureWeather } = usePortfolio();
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
    if (fixtureWeather) {
      setWeather({ status: "ready", data: fixtureWeather });
      return;
    }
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
  }, [fixtureWeather]);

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
      className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-card p-3.5"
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
<h3 className="min-w-0 truncate text-sm font-normal text-fg">Stopwatch</h3>
        <span className="shrink-0 font-mono text-2xs text-micro" aria-live="polite">
          state: <span className="inline-block w-[7ch]">{state.status}</span>
        </span>
      </div>

      <div className="flex min-h-0 w-full flex-1 items-center">
      <div className="h-[136px] w-full rounded-[20px] bg-black p-1.5">
        <div className="grid h-full grid-cols-[1.05fr_1fr] gap-1.5">
          <div className="flex min-w-0 flex-col justify-between rounded-[14px] bg-[#5CB8FF] px-2.5 py-2 text-[#09090B]">
            {data ? (
              <>
                <div className="flex min-w-0 items-center gap-1.5">
                  <WeatherGlyph icon={data.icon} className="h-3.5 w-3.5 shrink-0" />
                  <p className="min-w-0 truncate text-[11px] leading-4 font-normal tracking-tight">{data.condition}</p>
                </div>
<p className="text-[28px] leading-none font-medium tracking-tight tabular-nums md:text-[30px]">
                  {data.tempC}°
                </p>
                <button
                  type="button"
                  className="pressable max-w-full truncate rounded-sm text-left text-xs font-normal tracking-tight"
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
                <Bone className="h-7 w-[3.2ch] rounded-md bg-black/15 md:h-[30px]" />
                <Bone className="h-3.5 w-16 rounded-sm bg-black/15" />
              </>
            )}
          </div>

          <div className="grid min-w-0 grid-rows-[1fr_1fr] gap-1.5">
            <div className="grid min-h-0 grid-cols-2 gap-1.5">
              <div className={`${darkTile} flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 py-1`}>
                {data ? (
                  <>
                    <CompassGlyph deg={data.windDeg} className="h-5 w-5" />
                    <p className="whitespace-nowrap text-[10px] leading-3 text-[#F4F4F5] tabular-nums">
                      {data.windKmh} km/h
                    </p>
                  </>
                ) : (
                  <>
                    <Bone className="h-5 w-5 rounded-full" />
                    <Bone className="h-3 w-12 rounded-sm" />
                  </>
                )}
              </div>
              <div className={`${darkTile} flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 py-1`}>
                {data ? (
                  <>
                    <SunsetGlyph className="h-5 w-5" />
                    <p className="text-[11px] leading-4 text-[#F4F4F5] tabular-nums">{data.sunset}</p>
                  </>
                ) : (
                  <>
                    <Bone className="h-5 w-5 rounded-full" />
                    <Bone className="h-3 w-10 rounded-sm" />
                  </>
                )}
              </div>
            </div>
            <div className={`${darkTile} flex min-w-0 items-center justify-center px-2`}>
              <p
                className="w-[9ch] text-center text-[18px] leading-none font-normal tracking-tight text-[#F4F4F5] tabular-nums md:text-[20px]"
                aria-live="off"
              >
                {readout}
              </p>
            </div>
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

const RELEASE_STEPS = [
  {
    label: "Install",
    title: "Install dependencies",
    tasks: ["Resolving 1,096 packages", "Restoring cache from main"],
  },
  { label: "Build", title: "Build", tasks: ["Compiling 214 modules", "Removing unused exports"] },
  { label: "Test", title: "Run tests", tasks: ["Running 88 suites", "Checking coverage"] },
  {
    label: "Scan",
    title: "Security scan",
    tasks: ["Auditing 1,096 dependencies", "Scanning container image"],
  },
  { label: "Deploy", title: "Deploy to staging", tasks: ["Uploading 3 artifacts", "Shifting traffic to v2.9.0"] },
] as const;

const SCAN = 3;
const STEP_MS = 1900;
const TASK_AT = [0.3, 0.62, 0.86];

type Target = "staging" | "production";

type ReleaseState =
  | { phase: "ready" }
  | { phase: "running"; step: number; stepStart: number; failScan: boolean; priorMs: number }
  | { phase: "failed"; stepStart: number; failedAt: number }
  | { phase: "released"; totalMs: number };

type ReleaseEvent =
  | { type: "run"; at: number; failScan: boolean }
  | { type: "advance"; at: number }
  | { type: "fail"; at: number }
  | { type: "retry"; at: number }
  | { type: "cancel" }
  | { type: "reset" };

function release(state: ReleaseState, event: ReleaseEvent): ReleaseState {
  switch (event.type) {
    case "run":
      if (state.phase !== "ready") return state;
      return { phase: "running", step: 0, stepStart: event.at, failScan: event.failScan, priorMs: 0 };
    case "advance": {
      if (state.phase !== "running") return state;
      if (state.step >= RELEASE_STEPS.length - 1) {
        return { phase: "released", totalMs: state.priorMs + event.at - state.stepStart };
      }
      return { ...state, step: state.step + 1, stepStart: event.at, priorMs: state.priorMs + event.at - state.stepStart };
    }
    case "fail":
      if (state.phase !== "running" || state.step !== SCAN) return state;
      return { phase: "failed", stepStart: state.stepStart, failedAt: event.at };
    case "retry":
      if (state.phase !== "failed") return state;
      return { phase: "running", step: SCAN, stepStart: event.at, failScan: false, priorMs: 3 * STEP_MS };
    case "cancel":
      return state.phase === "running" ? { phase: "ready" } : state;
    case "reset":
      return state.phase === "released" ? { phase: "ready" } : state;
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

function CubeBadge() {
  return (
    <span
      aria-hidden="true"
      className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-[#0b0b0d] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ring-1 ring-white/[0.08]"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path d="M12 3.2 19.4 7.3 12 11.4 4.6 7.3Z" fill="#f4f4f5" />
        <path d="M4.1 8.2 11.4 12.3v8.1L4.1 16.3Z" fill="#a1a1aa" />
        <path d="M19.9 8.2 12.6 12.3v8.1l7.3-4Z" fill="#71717a" />
      </svg>
    </span>
  );
}

function Spinner({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={"release-spin shrink-0 " + className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.8" />
      <path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Check({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={"shrink-0 " + className} aria-hidden="true">
      <path d="M3.4 8.3 6.5 11.3 12.6 4.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={"shrink-0 " + className} aria-hidden="true">
      <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type NodeStatus = "pending" | "active" | "done" | "failed";

function ReleaseNode({ status }: { status: NodeStatus }) {
  if (status === "done") {
    return (
      <span className="release-pop grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[#22C55E] text-white">
        <Check className="h-3 w-3" />
      </span>
    );
  }
  if (status === "failed") {
    return (
      <span className="relative grid h-[22px] w-[22px] shrink-0 place-items-center">
        <span className="absolute -inset-[3px] rounded-full ring-2 ring-[#EF4444]/35" aria-hidden="true" />
        <span className="release-pop grid h-[22px] w-[22px] place-items-center rounded-full bg-[#EF4444] text-white">
          <Cross className="h-3 w-3" />
        </span>
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="relative grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[#0A84FF]/15">
        <svg viewBox="0 0 24 24" className="release-spin absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="none" stroke="#0A84FF" strokeOpacity="0.25" strokeWidth="1.6" />
          <circle
            cx="12"
            cy="12"
            r="10.5"
            fill="none"
            stroke="#0A84FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="66"
            strokeDashoffset="46"
          />
        </svg>
        <span className="h-1.5 w-1.5 rounded-full bg-[#0A84FF]" />
      </span>
    );
  }
  return <span className="h-[22px] w-[22px] shrink-0 rounded-full border border-white/[0.16] bg-white/[0.02]" />;
}

function MetaPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <span className="inline-flex h-6 min-w-0 max-w-full items-center gap-1.5 rounded-md border border-line bg-white/[0.03] px-2 text-[11px] leading-none max-md:gap-1 max-md:px-1.5 max-[359px]:h-[22px]">
      <span className="text-micro max-[359px]:hidden" aria-hidden="true">
        {icon}
      </span>
      <span className="text-label max-md:sr-only">{label}</span>
      <span title={value} className="min-w-0 truncate text-fg">
        {value}
      </span>
    </span>
  );
}

const iconSm = "h-3 w-3";

export function SubmitWidget() {
  const { release: releaseCopy } = usePortfolio();
  const [state, dispatch] = useReducer(release, { phase: "ready" });
  const [target, setTarget] = useState<Target>("staging");
  const [failNext, setFailNext] = useState(true);
  const [hadFailure, setHadFailure] = useState(false);
  const [now, setNow] = useState(0);
  const reduced = useReducedMotion();

  const running = state.phase === "running";

  useEffect(() => {
    if (state.phase !== "running") return;
    let frame = 0;
    const loop = (at: number) => {
      setNow(at);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    const remaining = Math.max(0, STEP_MS - (performance.now() - state.stepStart));
    const timer = window.setTimeout(() => {
      const at = performance.now();
      if (state.step === SCAN && state.failScan) dispatch({ type: "fail", at });
      else dispatch({ type: "advance", at });
    }, remaining);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [state]);

  useEffect(() => {
    if (state.phase === "failed") setHadFailure(true);
  }, [state.phase]);

  const targetLabel = target === "staging" ? "Staging" : "Production";

  let badge: { text: string; tone: "neutral" | "blue" | "red" | "green" };
  if (state.phase === "ready") badge = { text: "Ready", tone: "neutral" };
  else if (state.phase === "running") badge = { text: "Step " + (state.step + 1) + "/5", tone: "blue" };
  else if (state.phase === "failed") badge = { text: "Failed", tone: "red" };
  else badge = { text: "Released", tone: "green" };

  const badgeTone = {
    neutral: "border-white/[0.1] bg-white/[0.04] text-label [&_.dot]:bg-[#A1A1AA]",
    blue: "border-[#0A84FF]/30 bg-[#0A84FF]/10 text-[#5CB8FF] [&_.dot]:bg-[#0A84FF]",
    red: "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171] [&_.dot]:bg-[#EF4444]",
    green: "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#4ADE80] [&_.dot]:bg-[#22C55E]",
  }[badge.tone];

  function nodeStatus(i: number): NodeStatus {
    if (state.phase === "ready") return "pending";
    if (state.phase === "released") return "done";
    if (state.phase === "failed") return i < SCAN ? "done" : i === SCAN ? "failed" : "pending";
    return i < state.step ? "done" : i === state.step ? "active" : "pending";
  }

  function lineFill(i: number): { width: string; color: string } {
    if (state.phase === "released") return { width: "100%", color: "#22C55E" };
    if (state.phase === "ready") return { width: "0%", color: "#22C55E" };
    if (state.phase === "failed") {
      if (i < SCAN) return { width: "100%", color: "#22C55E" };
      if (i === SCAN) return { width: "35%", color: "#EF4444" };
      return { width: "0%", color: "#22C55E" };
    }
    return { width: i < state.step ? "100%" : "0%", color: "#22C55E" };
  }

  let contentKey = "ready";
  let title = "Ready to release";
  let titleIcon: React.ReactNode = null;
  let timer: string | null = null;
  let body: React.ReactNode = null;

  const seconds = (ms: number) => (Math.max(0, ms) / 1000).toFixed(1) + "s";

  if (state.phase === "ready") {
    body = (
      <div className="flex flex-nowrap gap-1.5 overflow-hidden max-[359px]:gap-1">
        <MetaPill
          label="Branch"
          value={releaseCopy.branch}
          icon={
            <svg viewBox="0 0 16 16" className={iconSm}>
              <circle cx="4.5" cy="4" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="4.5" cy="12" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="11.5" cy="5.5" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M4.5 5.8v4.4M11.5 7.3c0 2.2-2.4 2.6-5 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          }
        />
        <MetaPill
          label="Commit"
          value={releaseCopy.commit}
          icon={
            <svg viewBox="0 0 16 16" className={iconSm}>
              <circle cx="8" cy="8" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M1.5 8h4.1M10.4 8h4.1" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          }
        />
        <MetaPill
          label="Target"
          value={targetLabel}
          icon={
            <svg viewBox="0 0 16 16" className={iconSm}>
              <path d="M4.6 11.5h6.6a2.6 2.6 0 0 0 .3-5.2 3.6 3.6 0 0 0-6.9-.6 2.9 2.9 0 0 0 0 5.8Z" fill="currentColor" />
            </svg>
          }
        />
        <MetaPill
          label="Steps"
          value="5"
          icon={
            <svg viewBox="0 0 16 16" className={iconSm}>
              <path d="M8 2.2 14 5 8 7.8 2 5Zm-6 6L8 11l6-2.8M2 11l6 2.8 6-2.8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
          }
        />
      </div>
    );
  } else if (state.phase === "running") {
    const step = RELEASE_STEPS[state.step];
    const progress = Math.min(1, Math.max(0, (now - state.stepStart) / STEP_MS));
    contentKey = "run-" + state.step;
    title = state.step === 4 ? "Deploy to " + target : step.title;
    timer = seconds(now - state.stepStart);
    body = (
      <ul className="flex flex-col gap-1">
        {step.tasks.map((task, i) => {
          const done = progress >= TASK_AT[i];
          return (
            <li key={task} className={"flex min-w-0 items-center gap-2 text-xs " + (done ? "text-body" : "text-label")}>
              <span className={"grid h-3.5 w-3.5 shrink-0 place-items-center " + (done ? "text-[#4ADE80]" : "text-[#5CB8FF]")}>
                {done ? <Check className="release-pop h-3 w-3" /> : <Spinner />}
              </span>
              <span className="min-w-0 truncate">{task}</span>
            </li>
          );
        })}
      </ul>
    );
  } else if (state.phase === "failed") {
    contentKey = "failed";
    title = "Security scan";
    timer = seconds(state.failedAt - state.stepStart);
    body = (
      <ul className="flex flex-col gap-1">
        <li className="flex min-w-0 items-center gap-2 text-xs font-medium text-[#F87171]">
          <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#EF4444] text-white">
            <Cross className="h-2.5 w-2.5" />
          </span>
          <span className="min-w-0 truncate">{releaseCopy.scanFailure}</span>
        </li>
      </ul>
    );
  } else {
    contentKey = "released";
    title = "Live on " + target;
    titleIcon = (
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="release-pulse absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
      </span>
    );
    const total = Math.round(state.totalMs / 1000);
    body = (
      <p className="text-xs text-label tabular-nums">
        {"Duration: " + Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0")}
        <span className="text-micro"> · {releaseCopy.title.replace(/^Release /, "")} · {releaseCopy.commit}</span>
      </p>
    );
  }

  const primary =
    state.phase === "ready"
      ? { label: "Run pipeline", onClick: () => dispatch({ type: "run", at: performance.now(), failScan: failNext }) }
      : state.phase === "running"
        ? { label: "Cancel", onClick: () => dispatch({ type: "cancel" }) }
        : state.phase === "failed"
          ? { label: "Retry scan", onClick: () => dispatch({ type: "retry", at: performance.now() }) }
          : { label: "Reset", onClick: () => dispatch({ type: "reset" }) };

  const faultLabel = failNext ? "Simulated scan failure on next run: on" : "Simulate scan failure on next run";

  return (
    <div
      role="group"
      aria-label="Submit state machine"
      className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-card p-3.5"
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <CubeBadge />
          <div className="min-w-0 leading-tight">
            <h3 title={releaseCopy.title} className="truncate text-sm font-normal text-fg">{releaseCopy.title}</h3>
            <p title={releaseCopy.repo} className="truncate text-[11px] leading-4 text-label">{releaseCopy.repo}</p>
          </div>
        </div>
        <span
          aria-live="polite"
          className={"inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border px-2 text-[11px] leading-none tabular-nums transition-colors duration-200 " + badgeTone}
        >
          {state.phase === "failed" ? <Cross className="h-2.5 w-2.5" /> : <span className="dot h-1.5 w-1.5 rounded-full" />}
          {badge.text}
        </span>
      </div>

      <ol
        aria-label="Release steps"
        className="flex w-full shrink-0 items-start rounded-xl border border-line bg-black/60 px-3 pb-2 pt-2.5"
      >
        {RELEASE_STEPS.map((step, i) => {
          const status = nodeStatus(i);
          const fill = lineFill(i);
          return (
            <li key={step.label} className={"flex min-w-0 flex-col " + (i < 4 ? "flex-1" : "")}>
              <div className="flex items-center">
                <ReleaseNode status={status} />
                {i < 4 ? (
                  <span className="relative mx-1.5 h-[2px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <span
                      className="release-line absolute inset-y-0 left-0 rounded-full"
                      style={{ width: fill.width, backgroundColor: fill.color }}
                    />
                  </span>
                ) : null}
              </div>
              <span
                className={
                  "mt-1.5 block truncate text-[10px] leading-3 " +
                  (status === "failed"
                    ? "text-[#F87171]"
                    : status === "active"
                      ? "text-fg"
                      : status === "done"
                        ? "text-body"
                        : "text-label")
                }
                style={i === 4 ? { width: 40, marginLeft: -9, textAlign: "center" } : undefined}
                aria-current={status === "active" ? "step" : undefined}
              >
                {step.label}
                <span className="sr-only">{": " + status}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-line bg-black/60">
        <div
          key={contentKey}
          className={"release-swap absolute inset-0 flex flex-col gap-1.5 px-3 py-2" + (reduced ? " release-swap-reduced" : "")}
        >
          <div className="flex min-w-0 items-center justify-between gap-3">
            <p className="flex min-w-0 items-center gap-2 truncate text-xs font-medium text-fg" role="status">
              {titleIcon}
              <span className="truncate">{title}</span>
            </p>
            {timer ? <p className="shrink-0 font-mono text-[11px] text-label tabular-nums">{timer}</p> : null}
          </div>
          {body}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div
          role="radiogroup"
          aria-label="Release target"
          className="inline-flex h-8 shrink-0 items-center rounded-lg border border-line bg-inner p-0.5"
        >
          {(["staging", "production"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={target === t}
              disabled={running}
              onClick={() => setTarget(t)}
              className={
                "pressable h-full rounded-[6px] px-2.5 text-[11px] capitalize transition-colors duration-150 disabled:cursor-not-allowed " +
                (target === t ? "bg-hover-2 text-fg" : "text-label hover:text-fg disabled:hover:text-label")
              }
            >
              {t}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={failNext}
          aria-label={faultLabel}
          title={faultLabel}
          disabled={running}
          onClick={() => setFailNext((v) => !v)}
          className={
            "pressable relative grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 " +
            (state.phase === "failed"
              ? "border-[#EF4444]/35 bg-[#EF4444]/10 text-[#F87171]"
              : failNext
                ? "border-line-strong bg-hover text-fg"
              : "border-line bg-inner text-label hover:border-line-strong hover:text-fg")
          }
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M8 2.2 14.6 13.4H1.4Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M8 6.4v3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="8" cy="11.4" r="0.8" fill="currentColor" />
          </svg>
          {hadFailure ? (
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#EF4444] ring-2 ring-card" aria-hidden="true" />
          ) : null}
        </button>
        <button
          type="button"
          onClick={primary.onClick}
          className="pressable ml-auto inline-flex h-8 min-w-[92px] items-center justify-center rounded-lg bg-fg px-3 text-xs font-medium text-canvas transition-[min-width,background-color] duration-200 hover:bg-white/90"
        >
          <span key={primary.label} className="release-label">
            {primary.label}
          </span>
        </button>
      </div>
    </div>
  );
}
