import { books, talks } from "@/lib/content";
import { MediaBox } from "./media-box";
import { Label, Pill, cardBase } from "./ui";

export function TalksCard({ className = "" }: { className?: string }) {
  return (
    <article className={`${cardBase} flex flex-col gap-3 p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-fg">Talks &amp; Speaking</h3>
        <Label>{talks.length} talks</Label>
      </div>
      <ul className="flex flex-col divide-y divide-line">
        {talks.map((t) => (
          <li key={t.title} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-fg">{t.title}</p>
              <span className="shrink-0 font-mono text-2xs text-micro">{t.year}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Pill>{t.event}</Pill>
              {["Slides", "Video"].map((slot) => (
                <span
                  key={slot}
                  className="inline-flex h-6 items-center rounded-full border border-dashed border-line-strong px-2.5 font-mono text-2xs text-micro"
                >
                  {slot} · link TBD
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

const photos = [
  { label: "Running", className: "row-span-2" },
  { label: "Hikes", className: "col-span-2" },
  { label: "Giving Talks", className: "" },
  { label: "Dummy photo", className: "" },
];

export function PhotosCard({ className = "" }: { className?: string }) {
  return (
    <article className={`${cardBase} flex flex-col gap-3 p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-fg">Life &amp; Photos</h3>
        <Label>Placeholders</Label>
      </div>
      <div className="grid h-[248px] grid-cols-3 grid-rows-2 gap-2 md:h-[288px] lg:h-auto lg:min-h-[288px] lg:flex-1">
        {photos.map((p) => (
          <div key={p.label} className={`photo min-h-0 overflow-hidden rounded-xl ${p.className}`}>
            <div className="photo-media h-full">
              <MediaBox label={p.label} ratio="fill" />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function BooksCard({ className = "" }: { className?: string }) {
  return (
    <article className={`${cardBase} flex flex-col gap-3 p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-fg">Books I&apos;ve Been Reading</h3>
        <Label>Shelf</Label>
      </div>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {books.map((b) => (
          <li key={b.title} className="flex min-w-0 flex-col gap-1.5">
            <div
              className="relative aspect-[2/3] overflow-hidden rounded-md border border-line bg-inner"
              role="img"
              aria-label={`Cover placeholder: ${b.title}`}
            >
              <span className="absolute inset-y-0 left-2 w-px bg-line-strong" aria-hidden="true" />
              <span className="absolute bottom-2 left-4 right-2 h-1 rounded-full bg-line-strong" aria-hidden="true" />
              <span className="absolute bottom-4 left-4 right-5 h-1 rounded-full bg-line" aria-hidden="true" />
            </div>
            <p className="truncate text-xs font-medium text-fg">{b.title}</p>
            <p className="truncate text-2xs text-micro">{b.author}</p>
            <span
              className={`inline-flex h-5 w-fit items-center rounded-full border px-2 font-mono text-2xs ${
                b.status === "Reading" ? "border-fg bg-fg text-canvas" : "border-line bg-inner text-label"
              }`}
            >
              {b.status}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
