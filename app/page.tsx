import Link from "next/link";
import { Bento } from "@/components/bento";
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
      <section aria-labelledby="identity" className="grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-end md:py-16">
        <div className="flex flex-col gap-3">
          <h1 id="identity" className="text-3xl font-semibold md:text-5xl">
            {profile.name}
          </h1>
          <p className="text-xl">
            {profile.positioning} <span className="font-mono text-xs text-mid">(dummy)</span>
          </p>
          <p className="text-base text-mid">{profile.role}</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex flex-wrap items-center gap-3">
            <NairobiClock />
            <span className="inline-flex h-7 items-center gap-2 border border-line px-3 font-mono text-xs">
              <span className="h-2 w-2 bg-fg" aria-hidden="true" />
              {profile.status}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${profile.email}`} className="inline-flex h-10 items-center border border-line px-4 text-sm hover:border-mid">
              {profile.email}
            </a>
            <Link href="/cv" className="inline-flex h-10 items-center bg-fg px-4 text-sm font-semibold text-bg">
              View CV
            </Link>
          </div>
        </div>
      </section>

      <Section id="work" index="01" title="Flagship Work">
        <div className="grid gap-4 md:grid-cols-2">
          {flagships.map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </Section>

      <Section id="built" index="02" title="Built & Interactive">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h3 className="font-mono text-sm text-mid">A · Live products & widgets</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {liveProducts.map((p) => (
                <article key={p.name} className="flex flex-col gap-3 border border-line bg-surface p-3">
                  <MediaBox label="Live product embed" ratio="4/3" />
                  <h4 className="text-base font-semibold">{p.name}</h4>
                  <p className="text-sm text-mid">{p.note}</p>
                </article>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:auto-rows-[208px]">
              <StopwatchWidget />
              <SubmitWidget />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-mono text-sm text-mid">B · Case Studies & Research</h3>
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
