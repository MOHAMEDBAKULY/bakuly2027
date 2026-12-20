import { talks } from "@/lib/content";
import { NairobiClock } from "./clock";
import { TimeOrb } from "./time-orb";
import { Label, cardBase } from "./ui";

/** Link rows: title left, place · year right. The negative inset lets the hover fill bleed past the text. */
export function TalksCard() {
  return (
    <section aria-labelledby="talks-title" className={`${cardBase} flex flex-col gap-1 p-4`}>
      <h2 id="talks-title" className="flex h-8 items-center text-base font-semibold text-fg lg:h-6">
        Talks
      </h2>
      <ul className="flex flex-col divide-y divide-line">
        {talks.map((t) => (
          <li key={t.title}>
            <a
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              className="-mx-2 flex h-10 min-w-0 items-center justify-between gap-3 rounded-lg px-2 hover:bg-hover lg:h-8"
            >
              <span className="truncate text-sm text-fg">{t.title}</span>
              <span className="shrink-0 font-mono text-2xs tabular-nums text-micro">
                {t.place} · {t.year}
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ClockCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${cardBase} relative flex items-center justify-between gap-3 overflow-hidden p-4 lg:flex-col lg:items-start ${className}`}>
      <TimeOrb />
      <div className="clock-copy relative z-10 flex w-full items-center justify-between gap-3 lg:flex-col lg:items-start">
        <Label className="text-fg">Nairobi time</Label>
        <NairobiClock />
      </div>
    </div>
  );
}
