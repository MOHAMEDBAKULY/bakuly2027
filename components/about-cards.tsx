import { talks } from "@/lib/content";
import { NairobiClock } from "./clock";
import { Label, cardBase } from "./ui";

/** Static rows: title left, year right. */
export function TalksCard() {
  return (
    <section aria-labelledby="talks-title" className={`${cardBase} flex flex-col gap-1 p-4`}>
      <div className="flex h-8 items-center justify-between lg:h-6">
        <h2 id="talks-title" className="text-base font-semibold text-fg">
          Talks
        </h2>
        <Label>{talks.length} talks</Label>
      </div>
      <ul className="flex flex-col divide-y divide-line">
        {talks.map((t) => (
          <li key={t.title} className="flex h-9 items-center justify-between gap-3 lg:h-8">
            <span className="truncate text-sm text-fg">{t.title}</span>
            <span className="shrink-0 font-mono text-2xs tabular-nums text-micro">{t.year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ClockCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${cardBase} flex items-center justify-between gap-3 p-4 lg:flex-col lg:items-start ${className}`}>
      <Label>Nairobi time</Label>
      <NairobiClock />
    </div>
  );
}
