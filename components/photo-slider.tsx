"use client";

import { photoSlides } from "@/lib/content";
import { MediaBox } from "./media-box";
import { PagerControls, usePager } from "./pager";
import { cardBase } from "./ui";

const COUNT = photoSlides.length;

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
        <PagerControls
          noun="slide"
          counter={`${pager.page + 1} / ${COUNT}`}
          announce={photoSlides[pager.page].join(" and ")}
          width="w-[6ch]"
          prev={pager.prev}
          next={pager.next}
        />
      </div>

      <div className="min-h-[112px] flex-1 overflow-hidden rounded-xl">
        <div className={`flex h-full ${pager.trackClass}`} style={{ transform: `translateX(-${pager.page * 100}%)` }}>
          {photoSlides.map((frames, i) => (
            <div
              key={frames[0]}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              inert={i !== pager.page}
              className="grid h-full w-full shrink-0 grid-cols-2 gap-2"
            >
              {frames.map((label) => (
                <div key={label} className="photo min-h-0 overflow-hidden rounded-xl">
                  <div className="photo-media h-full">
                    <MediaBox label={label} ratio="fill" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
