"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useReducer, useRef, type ComponentType } from "react";
import { markWorkReady } from "@/lib/work-ready";
import { Intro } from "./intro";
import { usePortfolio } from "./break-ui-provider";
import { useSiteView } from "./view-state";
// Code-split views, but cached once loaded so they render synchronously on first mount.
// next/dynamic always shows its (empty) fallback for a frame or more on first mount, which
// left the first blast into Work revealing a blank canvas for ~300ms.
let WorkLoaded: ComponentType | null = null;
let PlaygroundLoaded: ComponentType | null = null;
const loadWork = () => import("./work-view").then((m) => (WorkLoaded = m.WorkView));
const loadPlayground = () => import("./playground-view").then((m) => (PlaygroundLoaded = m.PlaygroundView));
let PostersLoaded: ComponentType | null = null;
const loadPosters = () => import("./posters-view").then((m) => (PostersLoaded = m.PostersView));

function WorkView() {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  useLayoutEffect(() => {
    if (WorkLoaded) {
      markWorkReady();
      return;
    }
    void loadWork().then(() => {
      rerender();
    });
  });
  return WorkLoaded ? <WorkLoaded /> : null;
}

function PlaygroundView() {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    if (!PlaygroundLoaded) void loadPlayground().then(rerender);
  }, []);
  return PlaygroundLoaded ? <PlaygroundLoaded /> : null;
}

function PostersView() {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    if (!PostersLoaded) void loadPosters().then(rerender);
  }, []);
  return PostersLoaded ? <PostersLoaded /> : null;
}

const SWITCH_DELTA = 50;

function atDocumentBottom() {
  const root = document.documentElement;
  return window.scrollY + window.innerHeight >= root.scrollHeight - 2;
}

export function SiteViews() {
  const router = useRouter();
  const { studies } = usePortfolio();
  const { view, transitioning, go } = useSiteView();
  const viewRef = useRef(view);
  const transitioningRef = useRef(transitioning);
  viewRef.current = view;
  transitioningRef.current = transitioning;

  // Warm the lazily loaded views while the browser is idle, so the first blast into
  // Work or Playground reveals real content instead of an empty canvas. Also prefetch the
  // case study / research routes: their rows are plain anchors (no next/link prefetch), so
  // without this the route blast waited on a network round trip before revealing.
  useEffect(() => {
    const warm = () => {
      void loadWork();
      void loadPlayground();
      void loadPosters();
      for (const s of studies) router.prefetch("/work/" + s.slug);
    };
    const idle = window.requestIdleCallback;
    if (idle) {
      const id = idle(warm, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(warm, 1200);
    return () => window.clearTimeout(id);
  }, [router]);

  useEffect(() => {
    let wheelDelta = 0;
    let touchStartY = 0;
    let touchDelta = 0;
    let coolUntil = 0;

    const trigger = () => {
      if (viewRef.current !== "dashboard" || transitioningRef.current) return;
      if (performance.now() < coolUntil) return;
      coolUntil = performance.now() + 1200;
      wheelDelta = 0;
      touchDelta = 0;
      // Bottom-edge origin: the blast starts at the bottom center and travels upward.
      go("work", { x: window.innerWidth * 0.5, y: window.innerHeight });
    };

    const onWheel = (event: WheelEvent) => {
      if (viewRef.current !== "dashboard" || transitioningRef.current) return;
      if (!atDocumentBottom() || event.deltaY <= 0) {
        wheelDelta = 0;
        return;
      }
      event.preventDefault();
      wheelDelta += event.deltaY;
      if (wheelDelta >= SWITCH_DELTA) trigger();
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
      touchDelta = 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (viewRef.current !== "dashboard" || transitioningRef.current) return;
      if (!atDocumentBottom()) {
        touchDelta = 0;
        return;
      }
      const y = event.touches[0]?.clientY ?? touchStartY;
      const upward = touchStartY - y;
      if (upward <= 0) {
        touchDelta = 0;
        return;
      }
      touchDelta = upward;
      if (touchDelta >= SWITCH_DELTA) trigger();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [go]);

  if (view === "work") return <WorkView />;
  if (view === "playground") return <PlaygroundView />;
  if (view === "posters") return <PostersView />;
  return (
    <div className="pb-4">
      <Intro />
    </div>
  );
}
