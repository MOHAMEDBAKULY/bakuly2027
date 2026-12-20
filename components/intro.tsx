import Link from "next/link";
import { currentWork, profile, tools, workedWith } from "@/lib/content";
import { NairobiClock } from "./clock";
import { BrandLogos } from "./brand-logos";
import { Label, Pill, bento, cardBase, cardHover } from "./ui";

const widget = `${cardBase} flex min-h-32 flex-col justify-between gap-3 p-4`;

export function Intro() {
  return (
    <section aria-labelledby="identity" className="pt-4 md:pt-6">
      <div className={bento}>
        <article className={`${cardBase} col-span-2 flex flex-col gap-6 p-5 md:row-span-4 lg:row-span-2 lg:p-6`}>
          <div className="flex flex-col gap-2">
            <h1 id="identity" className="text-3xl font-semibold tracking-[-0.02em] text-fg md:text-4xl">
              {profile.name}
            </h1>
            <p className="flex items-center gap-1.5 text-base font-medium text-fg">
              {profile.positioning} <span className="font-mono text-2xs text-micro">(dummy)</span>
            </p>
            <p className="text-xs text-label">{profile.role}</p>
            {/* Reserves Inter's measured line count per breakpoint so the font swap can't push the grid down. */}
            <p className="intro-bio text-sm text-body">{profile.bio}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label>Where I&apos;ve worked</Label>
              <ul className="flex flex-col gap-1 text-sm text-body">
                {workedWith.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label>Current &amp; Experiments</Label>
                <ul className="flex flex-col gap-1 text-sm">
                  {currentWork.map((c) => (
                    <li key={c.name} className="flex items-center justify-between gap-3">
                      <span className="text-body">{c.name}</span>
                      <span className="text-xs text-label">{c.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Tools</Label>
                {/* Fixed 3-column grid: rows can't re-wrap when Inter swaps in. */}
                <ul className="grid grid-cols-3 gap-1.5">
                  {tools.map((t) => (
                    <li key={t}>
                      <Pill className="w-full justify-center">{t}</Pill>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        <div className={widget}>
          <Label>Nairobi · local time</Label>
          <NairobiClock size="lg" />
        </div>

        <div className={widget}>
          <Label>Availability</Label>
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex h-6 w-fit items-center gap-1.5 rounded-full border border-line bg-inner px-2.5 text-xs text-fg">
              <span className="h-1.5 w-1.5 rounded-full bg-fg" aria-hidden="true" />
              {profile.status}
            </span>
            <span className="text-xs text-label">Dummy: open to select projects</span>
          </div>
        </div>

        <a href={`mailto:${profile.email}`} className={`${widget} ${cardHover}`}>
          <Label>Email</Label>
          <span className="flex items-center justify-between gap-2 text-sm text-fg">
            <span className="min-w-0 truncate">{profile.email}</span>
            <span aria-hidden="true">↗</span>
          </span>
        </a>

        <Link href="/cv" className={`${widget} ${cardHover}`}>
          <Label>Résumé</Label>
          <span className="flex items-center justify-between gap-2 text-base font-semibold text-fg">
            View CV
            <span aria-hidden="true">→</span>
          </span>
        </Link>

        <div className="col-span-full">
          <BrandLogos />
        </div>
      </div>
    </section>
  );
}
