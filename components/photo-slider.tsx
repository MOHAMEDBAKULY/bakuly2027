"use client";

import { useEffect, useRef, useState } from "react";
import { usePortfolio } from "./break-ui-provider";
import { PagerArrows, PagerStatus, usePager } from "./pager";
import { ShimmerImage } from "./shimmer-image";
import { cardBase } from "./ui";

const AUTO_MS = 2500;

export function PhotoSlider({ className = "" }: { className?: string }) {
  const { photos } = usePortfolio();
  const COUNT = photos.length;
  const pager = usePager(Math.max(COUNT, 1));
  const cardRef = useRef<HTMLElement>(null);
  const stepRef = useRef(pager.step);
  stepRef.current = pager.step;
  const [ready, setReady] = useState(() => new Set([0]));
  const [timer, setTimer] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      setLoaded(true);
      return;
    }
    const onLoad = () => setLoaded(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (pager.page === 0) return;
    setReady((prev) => {
      const next = new Set(prev);
      next.add(pager.page);
      next.add((pager.page + 1) % COUNT);
      next.add((pager.page - 1 + COUNT) % COUNT);
      return next.size === prev.size ? prev : next;
    });
  }, [pager.page]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovering = false;
    let focused = false;
    let visible = true;

    const sync = () => {
      setPaused(hovering || focused || document.hidden || !visible || reduceMotion.matches);
    };

    const onEnter = () => {
      hovering = true;
      sync();
    };
    const onLeave = () => {
      hovering = false;
      sync();
    };
    const onFocus = () => {
      focused = true;
      sync();
    };
    const onBlur = (e: FocusEvent) => {
      if (card.contains(e.relatedTarget as Node | null)) return;
      focused = false;
      sync();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    io.observe(card);

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("focusin", onFocus);
    card.addEventListener("focusout", onBlur);
    document.addEventListener("visibilitychange", sync);
    reduceMotion.addEventListener("change", sync);
    sync();

    return () => {
      io.disconnect();
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("focusin", onFocus);
      card.removeEventListener("focusout", onBlur);
      document.removeEventListener("visibilitychange", sync);
      reduceMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (paused || !loaded) return;
    const id = window.setTimeout(() => {
      stepRef.current("next", "animated");
      setTimer((n) => n + 1);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [paused, loaded, timer, pager.page]);

  const bump = () => setTimer((n) => n + 1);
  const controls = {
    ...pager,
    prev: (e: React.MouseEvent) => {
      pager.prev(e);
      bump();
    },
    next: (e: React.MouseEvent) => {
      pager.next(e);
      bump();
    },
  };

  return (
    <section
      ref={cardRef}
      aria-roledescription="carousel"
      aria-labelledby="life-title"
      className={`${cardBase} flex flex-col gap-3 p-3 ${className}`}
      onKeyDown={(e) => {
        pager.onKeyDown(e);
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") bump();
      }}
    >
      <div className="flex items-center justify-between gap-2 pl-1">
        <h2 id="life-title" className="text-base font-medium text-fg">
          Life &amp; Photos
        </h2>
        <PagerArrows pager={controls} noun="photo" />
      </div>
      <PagerStatus>
        {COUNT === 0 ? "No photos yet" : `Photo ${pager.page + 1} of ${COUNT}: ${photos[pager.page]?.tag ?? ""}`}
      </PagerStatus>

      <div className="pan-y relative aspect-[4/3] min-h-[112px] flex-1 overflow-hidden rounded-xl lg:aspect-auto">
        {COUNT === 0 ? (
          <p className="grid h-full place-items-center text-sm text-label">No photos yet</p>
        ) : (
        <div className={`photo-track flex h-full ${pager.trackClass}`} style={{ transform: `translateX(-${pager.page * 100}%)` }}>
          {photos.map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              inert={i !== pager.page}
              className="photo relative h-full w-full shrink-0 overflow-hidden rounded-xl bg-inner"
            >
              <div className="photo-media absolute inset-0">
                {ready.has(i) ? (
                  <ShimmerImage
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="absolute inset-0 z-[1] h-full w-full object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                ) : (
                  <span className="skeleton-bone absolute inset-0" aria-hidden="true" />
                )}
              </div>
              <span title={photo.tag} className="pointer-events-none absolute left-2 top-2 z-10 max-w-[calc(100%-1rem)] truncate rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md">
                {photo.tag}
              </span>
            </div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
