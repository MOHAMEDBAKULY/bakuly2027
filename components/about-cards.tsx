import { books, talks } from "@/lib/content";
import { NairobiClock } from "./clock";
import { Label, cardBase } from "./ui";

/** Rendered inside the intro card, below a hairline. Static rows: title left, year right. */
export function TalksList() {
  return (
    <section aria-labelledby="talks-title" className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <h2 id="talks-title" className="text-base font-semibold text-fg">
          Talks
        </h2>
        <Label>{talks.length} talks</Label>
      </div>
      <ul className="flex flex-col divide-y divide-line">
        {talks.map((t) => (
          <li key={t.title} className="flex h-9 items-center justify-between gap-3">
            <span className="truncate text-sm text-fg">{t.title}</span>
            <span className="shrink-0 font-mono text-2xs tabular-nums text-micro">{t.year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BooksCard({ className = "" }: { className?: string }) {
  return (
    <article aria-labelledby="books-title" className={`${cardBase} flex flex-col gap-3 p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 id="books-title" className="text-base font-semibold text-fg">
          Reading shelf
        </h2>
        <Label>{books.length} books</Label>
      </div>
      <div className="@container">
        <ul className="grid gap-2 @min-[340px]:grid-cols-2 @min-[340px]:gap-x-4">
          {books.map((b) => (
            <li key={b.title} className="flex h-9 min-w-0 items-center gap-2.5">
              <span
                className="relative h-9 w-6 shrink-0 overflow-hidden rounded-[4px] border border-line bg-inner"
                role="img"
                aria-label={`Cover placeholder: ${b.title}`}
              >
                <span className="absolute inset-y-0 left-1 w-px bg-line-strong" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-xs font-medium text-fg">{b.title}</span>
                <span className="flex min-w-0 items-center gap-1.5">
                  <span className="truncate text-2xs text-micro">{b.author}</span>
                  <span
                    className={`inline-flex h-4 shrink-0 items-center rounded-full border px-1.5 font-mono text-2xs leading-none ${
                      b.status === "Reading" ? "border-fg bg-fg text-canvas" : "border-line bg-inner text-label"
                    }`}
                  >
                    {b.status}
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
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
