import { books, talks } from "@/lib/content";
import { NairobiClock } from "./clock";
import { MediaBox } from "./media-box";
import { Label, cardBase } from "./ui";

/* Fixed width: the right-aligned pair can't slide sideways when Inter swaps in. 40px touch height below lg. */
const talkLink =
  "inline-flex h-10 w-[76px] shrink-0 items-center justify-center gap-1 rounded-full border border-line bg-inner text-xs text-label hover:border-line-strong hover:bg-hover hover:text-fg lg:h-7";

/** Rendered inside the intro card, below a hairline. */
export function TalksList() {
  return (
    <section aria-labelledby="talks-title" className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 id="talks-title" className="text-base font-semibold text-fg">
          Talks
        </h2>
        <Label>{talks.length} talks</Label>
      </div>
      <ul className="flex flex-col divide-y divide-line">
        {talks.map((t) => (
          <li key={t.title} className="flex flex-col gap-1.5 py-2.5 last:pb-0">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-sm font-medium text-fg">{t.title}</p>
              <span className="shrink-0 font-mono text-2xs text-micro">{t.year}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs text-label">{t.event}</span>
              <span className="flex shrink-0 gap-1.5">
                <a href={t.slides} className={talkLink} aria-label={`Slides: ${t.title}`}>
                  Slides <span aria-hidden="true">↗</span>
                </a>
                <a href={t.video} className={talkLink} aria-label={`Video: ${t.title}`}>
                  Video <span aria-hidden="true">↗</span>
                </a>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const photos = ["Running", "Hikes", "Talks"];

export function PhotosCard({ className = "" }: { className?: string }) {
  return (
    <article aria-labelledby="life-title" className={`${cardBase} flex flex-col gap-3 p-3 ${className}`}>
      <div className="flex items-center justify-between px-1">
        <h2 id="life-title" className="text-base font-semibold text-fg">
          Life &amp; Photos
        </h2>
        <Label>Placeholders</Label>
      </div>
      <div className="grid min-h-[112px] flex-1 grid-cols-3 gap-2">
        {photos.map((label) => (
          <div key={label} className="photo min-h-0 overflow-hidden rounded-xl">
            <div className="photo-media h-full">
              <MediaBox label={label} ratio="fill" />
            </div>
          </div>
        ))}
      </div>
    </article>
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
