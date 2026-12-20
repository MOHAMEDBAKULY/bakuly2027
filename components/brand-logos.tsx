import { brands } from "@/lib/content";
import { MarqueeStrip } from "./marquee-strip";

function Group({ copy }: { copy?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={copy || undefined} inert={copy || undefined}>
      {brands.map((b) => (
        <li key={b.name} className="marquee-slot">
          <button type="button" className="marquee-logo" aria-label={b.name} tabIndex={copy ? -1 : undefined}>
            <span className="logo-disc">
              <img src={b.logo} alt="" width={40} height={40} decoding="async" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function BrandLogos() {
  return (
    <section aria-labelledby="brands-title" className="rounded-2xl border border-line bg-card px-3 pt-3">
      <h2 id="brands-title" className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">
        Clients
      </h2>
      <MarqueeStrip>
        <Group />
        <Group copy />
      </MarqueeStrip>
    </section>
  );
}
