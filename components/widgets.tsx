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

const darkTile = "rounded-[22px] border border-white/[0.14] bg-[#070708]";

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
      className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-card p-4"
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

      <div className="min-h-0 w-full flex-1 rounded-[28px] border border-white/10 bg-[#050505] p-2 sm:p-2.5">
        <div className="grid h-full min-h-[208px] grid-cols-[1.05fr_1fr] gap-2">
          <div className="flex min-w-0 flex-col justify-between rounded-[22px] bg-[#5CB8FF] px-3 py-3 text-[#09090B]">
            {data ? (
              <>
                <div className="flex min-w-0 items-center gap-1.5">
                  <WeatherGlyph icon={data.icon} className="h-5 w-5 shrink-0" />
                  <p className="min-w-0 truncate text-xs font-medium tracking-tight">{data.condition}</p>
                </div>
                <p className="text-[44px] leading-none font-semibold tracking-tight tabular-nums md:text-[56px]">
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
                  <Bone className="h-5 w-5 rounded-full bg-black/15" />
                  <Bone className="h-3.5 w-16 rounded-sm bg-black/15" />
                </div>
                <Bone className="h-11 w-[3.2ch] rounded-md bg-black/15 md:h-12" />
                <Bone className="h-4 w-20 rounded-sm bg-black/15" />
              </>
            )}
          </div>

          <div className="grid min-w-0 grid-rows-[1fr_1fr] gap-2">
            <div className="grid min-h-0 grid-cols-2 gap-2">
              <div className={`${darkTile} flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-1.5`}>
                {data ? (
                  <>
                    <CompassGlyph deg={data.windDeg} className="h-8 w-8 sm:h-9 sm:w-9" />
                    <p className="whitespace-nowrap text-[10px] leading-3 text-[#F4F4F5] tabular-nums sm:text-[11px] sm:leading-4">
                      {data.windKmh} km/h
                    </p>
                  </>
                ) : (
                  <>
                    <Bone className="h-8 w-8 rounded-full" />
                    <Bone className="h-3 w-12 rounded-sm" />
                  </>
                )}
              </div>
              <div className={`${darkTile} flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-1.5`}>
                {data ? (
                  <>
                    <SunsetGlyph className="h-8 w-8" />
                    <p className="text-[11px] leading-4 text-[#F4F4F5] tabular-nums">{data.sunset}</p>
                  </>
                ) : (
                  <>
                    <Bone className="h-7 w-7 rounded-full" />
                    <Bone className="h-3 w-10 rounded-sm" />
                  </>
                )}
              </div>
            </div>
            <div className={`${darkTile} flex min-w-0 items-center justify-center px-2`}>
              <p
                className="w-[9ch] text-center text-[28px] leading-none font-medium tracking-tight text-[#F4F4F5] tabular-nums md:text-[32px]"
                aria-live="off"
              >
                {readout}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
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
