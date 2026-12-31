"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Phase = "paint" | "wait" | "shown" | "failed";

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
  defer = false,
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
  defer?: boolean;
}) {
  const sentinelRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [mounted, setMounted] = useState(!defer);
  const [phase, setPhase] = useState<Phase>("paint");

  useEffect(() => {
    if (!defer || mounted) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [defer, mounted]);

  useLayoutEffect(() => {
    if (!mounted) return;
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) setPhase("shown");
    else if (img.complete) setPhase("failed");
    else setPhase("wait");
  }, [src, mounted]);

  return (
    <>
      {phase !== "shown" && phase !== "failed" ? (
        <span ref={sentinelRef} className="skeleton-bone pointer-events-none absolute inset-0" aria-hidden="true" />
      ) : null}
      {!mounted ? null : phase === "failed" ? (
        fallback === "silent" ? null : (
          <span className="absolute inset-0 grid place-items-center px-3 text-center">
            <span className="rounded-full bg-[rgb(10_10_13_/_0.82)] px-2 py-1 font-mono text-2xs text-fg">Image unavailable</span>
          </span>
        )
      ) : (
        <img
          ref={imgRef}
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
