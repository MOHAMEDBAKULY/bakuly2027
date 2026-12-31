"use client";

import { POSTER_FRAME, type Poster } from "@/lib/posters";
import { usePortfolio } from "./break-ui-provider";
import { ShimmerImage } from "./shimmer-image";

const pill =
  "pointer-events-none absolute z-10 truncate rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-2.5 text-[11px] font-medium text-[#FFFFFF] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md";

const grid = "grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4";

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
        <figcaption className={`${pill} ${poster.tagClass}`}>{poster.title}</figcaption>
      </figure>
    </li>
  );
}

/** Posters tab: uniform AWS Pwani frames, then PyCon Africa at its own size. */
export function PostersView() {
  const { posters, pyconAfricaPosters } = usePortfolio();
  return (
    <section aria-labelledby="posters-title" className="pb-8 pt-4 md:pt-6">
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <h1 id="posters-title" className="text-lg font-medium text-fg md:text-xl">
          Posters
        </h1>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <ul className={grid}>
        {posters.map((poster) => (
          <PosterCard key={poster.src} poster={poster} frame={POSTER_FRAME} />
        ))}
      </ul>
      <ul className={`${grid} mt-3 lg:mt-4`} aria-label="PyCon Africa posters">
        {pyconAfricaPosters.map((poster) => (
          <PosterCard key={poster.src} poster={poster} />
        ))}
      </ul>
    </section>
  );
}
