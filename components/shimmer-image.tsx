"use client";

import { useLayoutEffect, useRef, useState } from "react";

type Phase = "paint" | "wait" | "shown" | "failed";

/**
 * Reserves the parent's box. A calm obsidian sheen sits under the pixels
 * until the file decodes, then fades in. Broken files keep the box and drop
 * the browser's broken-image icon.
 */
export function ShimmerImage({
  src,
  alt,
  width,
  height,
  className = "",
  style,
  loading,
  decoding = "async",
  fetchPriority,
  fallback = "label",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  style?: React.CSSProperties;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  fallback?: "label" | "silent";
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [phase, setPhase] = useState<Phase>("paint");

  useLayoutEffect(() => {
    const img = ref.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) setPhase("shown");
    else if (img.complete) setPhase("failed");
    else setPhase("wait");
  }, [src]);

  return (
    <>
      {phase !== "shown" && phase !== "failed" ? (
        <span className="skeleton-bone pointer-events-none absolute inset-0" aria-hidden="true" />
      ) : null}
      {phase === "failed" ? (
        fallback === "silent" ? null : (
          <span className="absolute inset-0 grid place-items-center px-3 text-center">
            <span className="font-mono text-2xs text-micro">Image unavailable</span>
          </span>
        )
      ) : (
        <img
          ref={ref}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          style={style}
          onLoad={() => setPhase("shown")}
          onError={() => setPhase("failed")}
          className={`media-fade ${phase === "wait" ? "is-waiting" : ""} ${className}`}
        />
      )}
    </>
  );
}
