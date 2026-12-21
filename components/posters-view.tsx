import { ShimmerImage } from "./shimmer-image";

type Poster = {
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  /** Tag placement inside the poster, picked to sit in each artwork's empty space. */
  tagClass: string;
};

const pill =
  "pointer-events-none absolute z-10 truncate rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.76)] px-2.5 text-[11px] font-medium text-[#FFFFFF] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md";

/** Real poster artwork; PyCon alt text reused from its case study. */
const posters: Poster[] = [
  {
    src: "/case-studies/pycon-africa-2026/15-coming-to-kampala-poster.webp",
    width: 1200,
    height: 1600,
    title: "PyCon Africa 2026",
    alt: "PyCon Africa is coming to Kampala. Speke Resort Munyonyo, October 7–11, 2026.",
    // Centred in the empty band between the poster's top-left logo and top-right badges.
    tagClass: "left-1/2 top-[6.9%] max-w-[58%] -translate-x-1/2 -translate-y-1/2 py-1 leading-4",
  },
  {
    src: "/posters/kabaka-mutesa-ii.webp",
    width: 1600,
    height: 2000,
    title: "Kabaka Mutesa II",
    alt: "Kabaka Mutesa II editorial poster. A bronze statue of the young Kabaka seated on a carved throne, between the words Kabaka and Mutesa II on a dark espresso background.",
    // Top right, in the empty band just under the KABAKA letters and right of the crown.
    tagClass: "right-[3.5%] top-[11.7%] py-0.5 leading-4",
  },
  {
    src: "/posters/kabaka-mutesa-ii-split.webp",
    width: 1600,
    height: 2000,
    title: "Kabaka Mutesa II · II",
    alt: "Kabaka Mutesa II editorial split poster. The bronze statue sits to the right, with KAB at the top right and AKA at the bottom left on a dark espresso background.",
    // Top left, above the first text block and left of KAB.
    tagClass: "left-[3.5%] top-[1.4%] py-1 leading-4",
  },
  {
    src: "/posters/menelik-ii.webp",
    width: 1600,
    height: 2000,
    title: "Menelik II",
    alt: "Menelik II editorial poster. A bronze statue of Emperor Menelik II seated on a throne, holding a staff, on a cobalt blue background of concentric ripples.",
    // Centred in the empty blue band between the top credits and ABA DAGNEW.
    tagClass: "left-1/2 top-[10.5%] -translate-x-1/2 -translate-y-1/2 py-1 leading-4",
  },
];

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
