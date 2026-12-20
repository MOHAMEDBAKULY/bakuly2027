import Link from "next/link";
import { Bento } from "@/components/bento";
import { BrandLogos } from "@/components/brand-logos";
import { NairobiClock } from "@/components/clock";
import { MediaBox } from "@/components/media-box";
import { Section } from "@/components/section";
import { StudyFilter } from "@/components/study-filter";
import { StopwatchWidget, SubmitWidget } from "@/components/widgets";
import { WorkCard, WorkRow } from "@/components/work-card";
import { flagships, liveProducts, profile, studies } from "@/lib/content";

export default function Home() {
  const rows = Object.fromEntries(studies.map((w) => [w.slug, <WorkRow key={w.slug} work={w} />]));

  return (
    <>
      <section aria-labelledby="identity" className="grid gap-6 py-8 md:grid-cols-[1fr_auto] md:items-end md:py-10">
        <div className="flex max-w-[60ch] flex-col gap-2">
          <h1 id="identity" className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            {profile.name}
          </h1>
          <p className="flex items-center gap-1.5 text-base font-medium">
            {profile.positioning} <span className="font-mono text-2xs text-mid">(dummy)</span>
          </p>
          <p className="text-xs text-mid">{profile.role}</p>
          {/* Reserves Inter's measured line count (4 mobile / 3 desktop) so the font swap can't push the page down. */}
          <p className="min-h-20 text-sm text-mid md:min-h-15">{profile.bio}</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <div className="flex flex-wrap items-center gap-2">
            <NairobiClock />
            <span className="inline-flex h-6 items-center gap-1.5 border border-line px-2 font-mono text-2xs">
              <span className="h-1.5 w-1.5 bg-fg" aria-hidden="true" />
              {profile.status}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${profile.email}`} className="inline-flex h-10 items-center border border-line px-3 text-xs hover:border-mid">
              {profile.email}
            </a>
            <Link href="/cv" className="inline-flex h-10 items-center bg-fg px-3 text-xs font-semibold text-bg">
              View CV
            </Link>
          </div>
        </div>
      </section>

      <BrandLogos />

      <Section id="work" index="01" title="Flagship Work">
        <div className="grid gap-3 md:grid-cols-2">
          {flagships.map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </Section>

      <Section id="built" index="02" title="Built & Interactive">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs text-mid">A · Live products & widgets</h3>
            <div className="grid gap-3 md:grid-cols-3">
              {liveProducts.map((p) => (
                <article key={p.name} className="flex flex-col gap-2 border border-line bg-surface p-2.5">
                  <MediaBox label="Live product embed" ratio="16/10" />
                  <h4 className="text-base font-semibold">{p.name}</h4>
                  <p className="text-xs text-mid">{p.note}</p>
                </article>
              ))}
            </div>
            <div className="grid gap-3 md:auto-rows-[160px] md:grid-cols-2">
              <StopwatchWidget />
              <SubmitWidget />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs text-mid">B · Case Studies & Research</h3>
            <StudyFilter items={studies} rows={rows} />
          </div>
        </div>
      </Section>

      <Section id="desk" index="03" title="Creative Desk">
        <Bento />
      </Section>
    </>
  );
}
