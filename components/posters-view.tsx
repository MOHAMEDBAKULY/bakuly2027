"use client";

import { useState } from "react";
import { POSTER_FRAME, type Poster } from "@/lib/posters";
import { usePortfolio } from "./break-ui-provider";
import { PagerArrows, PagerStatus, usePager } from "./pager";
import { ShimmerImage } from "./shimmer-image";

const pill =
  "pointer-events-none absolute z-10 truncate rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-2.5 text-[11px] font-medium text-[#FFFFFF] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md";

const grid = "grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4";
const PAGE_SIZE = 12;

function PosterCard({
  poster,
  frame,
}: {
  poster: Poster;
  frame?: { width: number; height: number };
}) {
  const ratio = frame ?? poster;
  return (
    <li className="min-w-0">
      <figure
        className="relative w-full overflow-hidden rounded-xl"
        style={{ aspectRatio: `${ratio.width} / ${ratio.height}` }}
      >
        <ShimmerImage
          src={poster.src}
          alt={poster.alt}
          width={poster.width}
          height={poster.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 z-[1] h-full w-full object-cover"
        />
        <figcaption title={poster.title} className={`${pill} ${poster.tagClass}`}>
          {poster.title}
        </figcaption>
      </figure>
    </li>
  );
}

function pageCount(length: number) {
  return Math.max(1, Math.ceil(length / PAGE_SIZE));
}

/** Posters tab: uniform AWS Pwani frames, then PyCon Africa at its own size. */
export function PostersView() {
  const { posters, pyconAfricaPosters } = usePortfolio();
  const pages = pageCount(posters.length);
  const pager = usePager(pages);
  const start = pager.page * PAGE_SIZE;
  const visible = posters.slice(start, start + PAGE_SIZE);
  const [pyconPage, setPyconPage] = useState(0);
  const pyconPages = pageCount(pyconAfricaPosters.length);
  const pyconVisible = pyconAfricaPosters.slice(pyconPage * PAGE_SIZE, pyconPage * PAGE_SIZE + PAGE_SIZE);

  return (
    <section aria-labelledby="posters-title" className="pb-8 pt-4 md:pt-6">
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <h1 id="posters-title" className="text-lg font-medium text-fg md:text-xl">
          Posters
        </h1>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        {posters.length > PAGE_SIZE ? <PagerArrows pager={pager} noun="poster page" /> : null}
      </div>
      <PagerStatus>
        {posters.length === 0 ? "No posters yet" : `Poster page ${pager.page + 1} of ${pages}`}
      </PagerStatus>
      {posters.length === 0 ? (
        <p className="text-sm text-label">No posters yet</p>
      ) : (
        <ul className={grid}>
          {visible.map((poster) => (
            <PosterCard key={`${poster.src}-${poster.title}`} poster={poster} frame={POSTER_FRAME} />
          ))}
        </ul>
      )}
      {pyconAfricaPosters.length > 0 ? (
        <>
          <div className="mt-6 mb-3 flex items-center justify-end gap-3">
            {pyconAfricaPosters.length > PAGE_SIZE ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="pressable inline-flex h-10 items-center rounded-full border border-line bg-inner px-3 text-xs text-label"
                  onClick={() => setPyconPage((page) => (page - 1 + pyconPages) % pyconPages)}
                >
                  Previous PyCon posters
                </button>
                <button
                  type="button"
                  className="pressable inline-flex h-10 items-center rounded-full border border-line bg-inner px-3 text-xs text-label"
                  onClick={() => setPyconPage((page) => (page + 1) % pyconPages)}
                >
                  Next PyCon posters
                </button>
              </div>
            ) : null}
          </div>
          <ul className={grid} aria-label="PyCon Africa posters">
            {pyconVisible.map((poster) => (
              <PosterCard key={`${poster.src}-${poster.title}`} poster={poster} />
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
