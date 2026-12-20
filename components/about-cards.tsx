import { books, talks } from "@/lib/content";
import { MediaBox } from "./media-box";
import { Label, cardBase } from "./ui";

export function TalksCard({ className = "" }: { className?: string }) {
  return (
    <article className={`${cardBase} flex flex-col gap-3 p-3 ${className}`}>
      <div className="flex items-center justify-between px-1">
        <h3 className="text-base font-semibold text-fg">Talks</h3>
        <Label>{talks.length} talks</Label>
      </div>
      {/* Three tiles only when each gets ≥176px (title fits untruncated); otherwise compact rows. */}
      <div className="@container">
        <ul className="grid gap-2 @min-[560px]:grid-cols-3">
          {talks.map((t) => (
            <li
              key={t.title}
              className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-xl border border-line bg-inner px-3 py-2.5 @min-[560px]:flex @min-[560px]:flex-col @min-[560px]:items-stretch @min-[560px]:gap-2 @min-[560px]:p-3"
            >
              <p className="truncate text-sm font-medium text-fg">{t.title}</p>
              <span className="row-span-2 inline-flex h-6 w-fit max-w-full items-center truncate rounded-full border border-dashed border-line-strong px-2.5 font-mono text-2xs text-micro @min-[560px]:order-last">
                Slides / video · TBD
              </span>
              <div className="flex min-w-0 items-center gap-2 @min-[560px]:justify-between">
                <span className="truncate text-xs text-label">{t.event}</span>
                <span className="shrink-0 font-mono text-2xs text-micro">{t.year}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

const photos = [
  { label: "Running", className: "row-span-2" },
  { label: "Hikes", className: "" },
  { label: "Giving Talks", className: "" },
];

export function PhotosCard({ className = "" }: { className?: string }) {
  return (
    <article className={`${cardBase} flex flex-col gap-3 p-3 ${className}`}>
      <div className="flex items-center justify-between px-1">
        <h3 className="text-base font-semibold text-fg">Life &amp; Photos</h3>
        <Label>Placeholders</Label>
      </div>
      <div className="grid h-[208px] grid-cols-2 grid-rows-2 gap-2 sm:h-auto sm:min-h-[208px] sm:flex-1">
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
        <h3 className="text-base font-semibold text-fg">Reading shelf</h3>
        <Label>{books.length} books</Label>
      </div>
      <ul className="flex flex-col gap-2">
        {books.map((b) => (
          <li key={b.title} className="flex h-9 items-center gap-2.5">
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
    </article>
  );
}
