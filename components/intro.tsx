import Link from "next/link";
import { currentWork, heroProduct, heroVisuals, profile } from "@/lib/content";
import { BooksCard, ClockCard, PhotosCard, TalksList } from "./about-cards";
import { BrandLogos } from "./brand-logos";
import { Label, cardBase } from "./ui";
import { PreviewCard } from "./work-card";

const action =
  "inline-flex h-10 min-w-0 items-center justify-between gap-2 rounded-xl border border-line bg-inner px-3 text-xs text-fg hover:border-line-strong hover:bg-hover";

/**
 * Hero. lg+: 12 columns, identity on 4 (intro + talks card, marquee under it at the same width),
 * work-first previews on 8. The right grid's two fr rows absorb the left column's height.
 * Below lg: intro, marquee, then a 2-col preview grid.
 */
export function Intro() {
  return (
    <section aria-labelledby="identity" className="grid gap-3 pt-4 md:pt-6 lg:grid-cols-12 lg:gap-4">
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-4 lg:gap-4">
        <article className={`${cardBase} flex flex-1 flex-col gap-5 p-5`}>
          <div className="flex flex-col gap-2">
            <h1 id="identity" className="text-3xl font-semibold tracking-[-0.02em] text-fg md:text-4xl">
              {profile.name}
            </h1>
            <p className="flex items-center gap-1.5 text-base font-medium text-fg">
              {profile.positioning} <span className="font-mono text-2xs text-micro">(dummy)</span>
            </p>
            <p className="text-xs text-label">{profile.role}</p>
            {/* Reserves Inter's measured line count per width (see .intro-bio) so the font swap can't push the grid down. */}
            <p className="intro-bio text-sm text-body">{profile.bio}</p>
          </div>

          {/* Fixed grid, not flex-wrap: the row can't re-wrap when Inter swaps in. */}
          {/* 1024–1279 the column is ~310px, too narrow for the email beside View CV, so each action gets its own row. */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-2">
            <p className="col-span-2 inline-flex h-10 items-center gap-2 rounded-xl border border-line px-3 text-xs text-fg sm:col-span-1 lg:col-span-1 xl:col-span-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-fg" aria-hidden="true" />
              <span className="truncate">{profile.status}</span>
            </p>
            <a href={`mailto:${profile.email}`} className={action}>
              <span className="truncate">{profile.email}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link href="/cv" className={`${action} font-semibold`}>
              View CV
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Current work &amp; experiments</Label>
            <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-inner text-sm">
              {currentWork.map((c) => (
                <li key={c.name} className="flex h-9 items-center justify-between gap-3 px-3">
                  <span className="text-fg">{c.name}</span>
                  {c.note && <span className="truncate text-xs text-label">{c.note}</span>}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-col gap-4">
            <span className="h-px bg-line" aria-hidden="true" />
            <TalksList />
          </div>
        </article>

        <BrandLogos />
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-span-8 lg:grid-cols-4 lg:grid-rows-[minmax(0,1fr)_minmax(0,0.56fr)_auto] lg:gap-4">
        <h2 className="sr-only">Selected work</h2>
        <PreviewCard
          work={heroProduct}
          label="Product UI · preview"
          mediaClass="aspect-[16/10] sm:aspect-[2/1]"
          large
          className="col-span-2 lg:col-span-3"
        />
        <PreviewCard work={heroVisuals.poster} label="Poster · portrait" fill className="row-span-2 lg:row-span-1" />
        <PreviewCard
          work={heroVisuals.fotoally}
          label="Visual · FotoAlly"
          mediaClass="aspect-[4/3] sm:aspect-[16/10]"
          className="lg:col-span-2"
        />
        <PreviewCard work={heroVisuals.audread} label="Visual · Audread" mediaClass="aspect-[4/3] sm:aspect-[16/10]" />
        <ClockCard className="col-span-2 lg:col-span-1" />
        <PhotosCard className="col-span-2 md:col-span-1 lg:col-span-2" />
        <BooksCard className="col-span-2 md:col-span-1 lg:col-span-2" />
      </div>
    </section>
  );
}
