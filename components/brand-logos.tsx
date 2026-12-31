"use client";

import { usePortfolio } from "./break-ui-provider";
import { MarqueeStrip } from "./marquee-strip";
import { ShimmerImage } from "./shimmer-image";

function Group({ copy, brands }: { copy?: boolean; brands: { name: string; logo: string }[] }) {
  return (
    <ul className="marquee-group" aria-hidden={copy || undefined} inert={copy || undefined}>
      {brands.map((b) => (
        <li key={b.name} className="marquee-slot">
          <button type="button" className="marquee-logo pressable" aria-label={b.name} tabIndex={copy ? -1 : undefined}>
            <span className="logo-disc">
              <ShimmerImage src={b.logo} alt="" width={40} height={40} loading="lazy" fallback="silent" className="h-full w-full object-cover" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function BrandLogos() {
  const { brands } = usePortfolio();
  return (
    <section aria-labelledby="brands-title" className="rounded-2xl border border-line bg-card px-3 pt-3">
      <h2 id="brands-title" className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">
        Clients
      </h2>
      <MarqueeStrip>
        <Group brands={brands} />
        <Group brands={brands} copy />
      </MarqueeStrip>
    </section>
  );
}
