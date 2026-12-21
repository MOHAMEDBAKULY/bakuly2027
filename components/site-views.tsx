"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { Intro } from "./intro";
import { useSiteView } from "./view-state";

const WorkView = dynamic(() => import("./work-view").then((m) => m.WorkView), { ssr: false });
const PlaygroundView = dynamic(() => import("./playground-view").then((m) => m.PlaygroundView), { ssr: false });

const SWITCH_DELTA = 50;

function atDocumentBottom() {
  const root = document.documentElement;
  return window.scrollY + window.innerHeight >= root.scrollHeight - 2;
}

export function SiteViews() {
  const { view, transitioning, go } = useSiteView();
  const viewRef = useRef(view);
  const transitioningRef = useRef(transitioning);
  viewRef.current = view;
  transitioningRef.current = transitioning;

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
  return (
    <div className="pb-4">
      <Intro />
    </div>
  );
}
