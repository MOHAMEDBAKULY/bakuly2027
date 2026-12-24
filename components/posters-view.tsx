import { posters } from "@/lib/posters";
import { ShimmerImage } from "./shimmer-image";

const pill =
  "pointer-events-none absolute z-10 truncate rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-2.5 text-[11px] font-medium text-[#FFFFFF] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md";

/** Posters tab inside the Playground space: a responsive grid that keeps every poster borderless at its own ratio. */
export function PostersView() {
  return (
    <section aria-labelledby="posters-title" className="pb-8 pt-4 md:pt-6">
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <h1 id="posters-title" className="text-lg font-medium text-fg md:text-xl">
          Posters
        </h1>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <ul className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {posters.map((poster) => (
          <li key={poster.src} className="min-w-0">
            <figure
              className="relative w-full overflow-hidden rounded-xl"
              style={{ aspectRatio: `${poster.width} / ${poster.height}` }}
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
        ))}
      </ul>
    </section>
  );
}
