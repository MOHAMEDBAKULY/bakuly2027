import { brands, type Emblem } from "@/lib/content";

/** Placeholder emblems: swap each tile's <svg> for the real logo SVG at the same 24×24 box. */
const emblemPaths: Record<Emblem, React.ReactNode> = {
  circle: <circle cx="12" cy="12" r="9" />,
  square: <rect x="3.5" y="3.5" width="17" height="17" />,
  triangle: <path d="M12 3.5 21 20H3Z" />,
  diamond: <path d="M12 2.5 21.5 12 12 21.5 2.5 12Z" />,
  hexagon: <path d="M12 2.5 20.5 7.25v9.5L12 21.5 3.5 16.75v-9.5Z" />,
  ring: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  bars: <path d="M5 20V9M10 20V4M15 20V12M20 20V7" />,
};

export function BrandLogos() {
  return (
    <section aria-labelledby="brands-title" className="border-t border-line py-6 md:py-8">
      <h2 id="brands-title" className="mb-3 font-mono text-xs text-mid">
        Brands & teams
      </h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {brands.map((b) => (
          <li
            key={b.name}
            className="flex h-16 min-w-0 items-center gap-2.5 border border-line bg-surface px-3 last:col-span-2 sm:last:col-span-1"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              className="shrink-0 text-mid"
              aria-hidden="true"
            >
              {emblemPaths[b.emblem]}
            </svg>
            <span className="flex min-w-0 flex-col">
              <span className="text-xs font-semibold leading-tight">{b.name}</span>
              {b.note && <span className="text-2xs text-mid">{b.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
