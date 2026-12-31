"use client";

import { useEffect, useRef, useState } from "react";
import type { PlaygroundVideo } from "@/lib/playground";

type MotionMode = "unknown" | "auto" | "reduce";

/**
 * Fills a bento cell. Autoplay stays muted and in-view. Reduced motion keeps
 * the poster until a Play button starts the clip.
 */
export function PlaygroundClip({ item }: { item: PlaygroundVideo }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motion, setMotion] = useState<MotionMode>("unknown");
  const [inView, setInView] = useState(false);
  const [manualPlaying, setManualPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setMotion(media.matches ? "reduce" : "auto");
      if (media.matches) setManualPlaying(false);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || motion === "unknown") return;

    const shouldPlay =
      inView && !document.hidden && (motion === "auto" || (motion === "reduce" && manualPlaying));

    const sync = () => {
      if (shouldPlay && !document.hidden) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [inView, motion, manualPlaying]);

  return (
    <div ref={rootRef} className="absolute inset-0">
      <div className="absolute inset-0 overflow-hidden rounded-xl">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          width={item.width}
          height={item.height}
          poster={item.poster}
          muted
          playsInline
          loop
          preload="none"
          aria-label={item.title}
        >
          {item.webm ? <source src={item.webm} type="video/webm" /> : null}
          <source src={item.src} type="video/mp4" />
        </video>
      </div>
      {motion === "reduce" ? (
        <button
          type="button"
          className="pressable absolute inset-0 z-[2] grid place-items-center rounded-xl"
          aria-label={manualPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
          onClick={() => setManualPlaying((playing) => !playing)}
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-[rgba(10,10,13,0.76)] text-fg">
            {manualPlaying ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            )}
          </span>
        </button>
      ) : null}
    </div>
  );
}
