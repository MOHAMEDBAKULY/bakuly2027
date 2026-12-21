import { ShimmerImage } from "./shimmer-image";
import { cardBase } from "./ui";

/** Real poster artwork already published in the case studies; alt text reused from those pages. */
const posters = [
  {
    src: "/case-studies/kahawani/10-hero-poster-terracotta.webp",
    width: 1400,
    height: 1066,
    title: "Kahawani",
    alt: "Terracotta brand poster with the male emblem, the Kahawani wordmark, “Hot Coffee. Coastal Soul”, a coffee-cherry line-art pattern, and palm trees in the bottom corners.",
  },
  {
    src: "/case-studies/loose-cut/02-key-visual-poster.webp",
    width: 1600,
    height: 1600,
    title: "Loose Cut",
    alt: "Halftone portrait cutting through a giant red LC mark, with the line Where the unfinished becomes the story.",
  },
  {
    src: "/case-studies/pycon-africa-2026/15-coming-to-kampala-poster.webp",
    width: 1200,
    height: 1600,
    title: "PyCon Africa 2026",
    alt: "PyCon Africa is coming to Kampala. Speke Resort Munyonyo, October 7–11, 2026.",
  },
  {
    src: "/case-studies/kahawani/11-poster-alt-terracotta.webp",
    width: 1400,
    height: 1066,
    title: "Kahawani",
    alt: "Alternate terracotta poster with palm trees in the top corners, the wordmark and tagline centered, and the male emblem at the bottom.",
  },
];

/** Posters tab inside the Playground space: a grid gallery in reading order that keeps every poster at its own ratio. */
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
            <figure className={`${cardBase} flex flex-col gap-2.5 p-2.5`}>
              <div
                className="relative w-full overflow-hidden rounded-xl border border-line"
                style={{ aspectRatio: `${poster.width} / ${poster.height}` }}
              >
                <ShimmerImage
                  src={poster.src}
                  alt={poster.alt}
                  width={poster.width}
                  height={poster.height}
                  decoding="async"
                  className="absolute inset-0 z-[1] h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-1 pb-0.5 text-sm font-normal text-fg">{poster.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
