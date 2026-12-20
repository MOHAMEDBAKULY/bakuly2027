import Link from "next/link";
import { currentWork, profile } from "@/lib/content";
import { BooksCard, PhotosCard, TalksCard } from "./about-cards";
import { BrandLogos } from "./brand-logos";
import { NairobiClock } from "./clock";
import { Label, cardBase } from "./ui";

const action =
  "inline-flex h-10 min-w-0 items-center justify-between gap-2 rounded-xl border border-line bg-inner px-3 text-xs text-fg hover:border-line-strong hover:bg-hover";

/**
 * Top band: left half is identity (intro card + marquee, same width);
 * right half is a 2-col visual mini-bento. Stacks below lg.
 */
export function Intro() {
  return (
    <section aria-labelledby="identity" className="grid gap-3 pt-4 md:pt-6 lg:grid-cols-4 lg:gap-4">
      <div className="flex flex-col gap-3 lg:col-span-2 lg:gap-4">
        <article className={`${cardBase} flex flex-1 flex-col justify-between gap-6 p-5 lg:p-6`}>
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

          <div className="flex flex-col gap-2">
            <Label>Current work &amp; experiments</Label>
            <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-inner text-sm">
              {currentWork.map((c) => (
                <li key={c.name} className="flex h-9 items-center justify-between gap-3 px-3">
                  <span className="text-fg">{c.name}</span>
                  {c.note && <span className="text-xs text-label">{c.note}</span>}
                </li>
              ))}
            </ul>
          </div>

          {/* Fixed grid, not flex-wrap: the row can't re-wrap when Inter swaps in. */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            <p className="col-span-2 inline-flex h-10 items-center gap-2 rounded-xl border border-line px-3 text-xs text-fg sm:col-span-1 lg:col-span-2 xl:col-span-1">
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
        </article>

        <BrandLogos />
      </div>

      {/* Mobile: stacked. sm+: tall photo collage | clock over reading shelf, talks strip below. */}
      <div className="grid grid-cols-2 gap-3 lg:col-span-2 lg:gap-4">
        <PhotosCard className="col-span-2 sm:col-span-1 sm:row-span-2" />
        <div className={`${cardBase} col-span-2 flex flex-col justify-between gap-3 p-4 sm:col-span-1`}>
          <Label>Nairobi · local time</Label>
          <NairobiClock />
        </div>
        <BooksCard className="col-span-2 sm:col-span-1" />
        <TalksCard className="col-span-2" />
      </div>
    </section>
  );
}
