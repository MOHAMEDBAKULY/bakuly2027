"use client";

import { useEffect, useRef } from "react";

/**
 * Reserves the parent's aspect box. Autoplay stays muted and pauses when
 * the reader has asked for reduced motion; controls stay available.
 */
export function StudyVideo({
  src,
  poster,
  width,
  height,
  label,
}: {
  src: string;
  poster?: string;
  width: number;
  height: number;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {});
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-contain"
      width={width}
      height={height}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
