"use client";

import { useEffect, useState } from "react";
import { photos } from "@/lib/content";
import { PagerArrows, PagerStatus, usePager } from "./pager";
import { cardBase } from "./ui";

const COUNT = photos.length;

function near(page: number, i: number) {
  const d = Math.abs(i - page);
  return d <= 1 || d === COUNT - 1;
}

export function PhotoSlider({ className = "" }: { className?: string }) {
  const pager = usePager(COUNT);
  const [ready, setReady] = useState(() => new Set([0, 1, COUNT - 1]));

  useEffect(() => {
    setReady((prev) => {
      const next = new Set(prev);
      next.add(pager.page);
      next.add((pager.page + 1) % COUNT);
      next.add((pager.page - 1 + COUNT) % COUNT);
      return next.size === prev.size ? prev : next;
    });
  }, [pager.page]);

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="life-title"
      className={`${cardBase} flex flex-col gap-3 p-3 ${className}`}
      onKeyDown={pager.onKeyDown}
    >
      <div className="flex items-center justify-between gap-2 pl-1">
        <h2 id="life-title" className="text-base font-semibold text-fg">
          Life &amp; Photos
        </h2>
        <PagerArrows pager={pager} noun="photo" />
      </div>
      <PagerStatus>
        Photo {pager.page + 1} of {COUNT}: {photos[pager.page].alt}
      </PagerStatus>

      <div className="aspect-[4/3] min-h-[112px] flex-1 overflow-hidden rounded-xl lg:aspect-auto">
        <div className={`flex h-full ${pager.trackClass}`} style={{ transform: `translateX(-${pager.page * 100}%)` }}>
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              inert={i !== pager.page}
              className="photo relative h-full w-full shrink-0 overflow-hidden rounded-xl bg-inner"
            >
              <div className="photo-media absolute inset-0">
                {ready.has(i) || near(pager.page, i) ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
