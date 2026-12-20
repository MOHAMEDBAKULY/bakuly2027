"use client";

import { photos } from "@/lib/content";
import { MediaBox } from "./media-box";
import { PagerArrows, PagerStatus, usePager } from "./pager";
import { cardBase } from "./ui";

const COUNT = photos.length;

export function PhotoSlider({ className = "" }: { className?: string }) {
  const pager = usePager(COUNT);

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
        Photo {pager.page + 1} of {COUNT}: {photos[pager.page]}
      </PagerStatus>

      <div className="aspect-[4/3] min-h-[112px] flex-1 overflow-hidden rounded-xl lg:aspect-auto">
        <div className={`flex h-full ${pager.trackClass}`} style={{ transform: `translateX(-${pager.page * 100}%)` }}>
          {photos.map((label, i) => (
            <div
              key={label}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              inert={i !== pager.page}
              className="photo h-full w-full shrink-0 overflow-hidden rounded-xl"
            >
              <div className="photo-media h-full">
                <MediaBox label={label} ratio="fill" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
