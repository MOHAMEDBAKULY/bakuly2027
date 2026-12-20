import { brands, type Emblem } from "@/lib/content";
import { MarqueeStrip } from "./marquee-strip";

/** Wireframe stand-ins: replace each with the brand's real SVG inside the same 40×40 viewBox. */
const emblems: Record<Emblem, React.ReactNode> = {
  // Two interlocking rounded blocks with eyes (Python-style snakes)
  pycon: (
    <>
      <path d="M20 6h-6a5 5 0 0 0-5 5v5h11v2H9a5 5 0 0 0-5 5v3a5 5 0 0 0 5 5h3" />
      <path d="M20 34h6a5 5 0 0 0 5-5v-5H20v-2h11a5 5 0 0 0 5-5v-3a5 5 0 0 0-5-5h-3" />
      <circle cx="14" cy="10.5" r="1.25" />
      <circle cx="26" cy="29.5" r="1.25" />
    </>
  ),
  // Cloud with a smile arrow underneath
  aws: (
    <>
      <path d="M12 23a6 6 0 0 1 1-11.9A8 8 0 0 1 28 12a5.5 5.5 0 0 1 0 11Z" />
      <path d="M8 29c7 4.5 17 4.5 24 0" />
      <path d="M29 26.5 32 29l-3.5 1.5" />
    </>
  ),
  // Compass: ring with a diamond needle
  shariff: (
    <>
      <circle cx="20" cy="20" r="14" />
      <path d="M20 9l4 11-4 11-4-11Z" />
      <path d="M16 20h8" />
    </>
  ),
  // Planet with a tilted orbit and satellite
  spacexai: (
    <>
      <circle cx="20" cy="20" r="7" />
      <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(-25 20 20)" />
      <circle cx="33" cy="12.5" r="1.75" />
    </>
  ),
  // Code brackets with a slash
  codex: (
    <>
      <path d="M13 11 5 20l8 9" />
      <path d="M27 11l8 9-8 9" />
      <path d="M23 9l-6 22" />
    </>
  ),
  // Camera aperture
  fotoally: (
    <>
      <circle cx="20" cy="20" r="14" />
      <path d="M20 6 26 20M32.1 13 17 22M32.1 27 14 20M20 34l-6-14M7.9 27 23 18M7.9 13 26 20" />
    </>
  ),
  // Open book with a sound wave on the spine
  audread: (
    <>
      <path d="M20 12c-4-3-10-3-14-1v19c4-2 10-2 14 1 4-3 10-3 14-1V11c-4-2-10-2-14 1Z" />
      <path d="M20 12v19" />
      <path d="M11 20v3M14 18v7M26 18v7M29 20v3" />
    </>
  ),
};

function Group({ copy }: { copy?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={copy || undefined} inert={copy || undefined}>
      {brands.map((b) => {
        const label = b.note ? `${b.name} · ${b.note}` : b.name;
        return (
          <li key={b.name} className="marquee-slot">
            <button type="button" className="marquee-logo" aria-label={label} tabIndex={copy ? -1 : undefined}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {emblems[b.emblem]}
              </svg>
              <span className="marquee-tip-anchor" aria-hidden="true">
                <span className="marquee-tip">{label}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function BrandLogos() {
  return (
    <section aria-labelledby="brands-title" className="rounded-2xl border border-line bg-card px-2 pb-2">
      <h2 id="brands-title" className="sr-only">
        Brands & teams
      </h2>
      <MarqueeStrip>
        <Group />
        <Group copy />
      </MarqueeStrip>
    </section>
  );
}
