import Link from "next/link";
import { kindLabel, type Work } from "@/lib/content";
import { MediaBox } from "./media-box";
import { cardBase, cardHover } from "./ui";

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-5 items-center rounded-full border border-line bg-inner px-2 font-mono text-2xs text-micro">
      {children}
    </span>
  );
}

export function FlagshipCard({ work, className = "" }: { work: Work; className?: string }) {
  return (
    <Link href={`/work/${work.slug}`} className={`${cardBase} ${cardHover} group flex min-h-0 flex-col gap-3 p-2.5 ${className}`}>
      <div className="min-h-0 flex-1">
        <MediaBox label={`Hero · ${work.title}`} ratio="fill" />
      </div>
      <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
        <h3 className="truncate text-base font-semibold text-fg group-hover:underline">{work.title}</h3>
        <span className="shrink-0 font-mono text-2xs tabular-nums text-micro">{work.year}</span>
      </div>
    </Link>
  );
}

export type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit: string;
  background: string;
};

/**
 * Hero preview: the artwork fills the card. Below lg the card keeps
 * `mediaClass` (an aspect ratio) unless `fill`; from lg every preview fills its grid cell.
 */
export function PreviewCard({
  work,
  image,
  chip,
  mediaClass = "",
  fill = false,
  className = "",
}: {
  work: Work;
  image: HeroImage;
  chip: string;
  mediaClass?: string;
  fill?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/work/${work.slug}`}
      aria-label={`${work.title.replace(" (dummy)", "")} — view project`}
      className={`${cardBase} ${cardHover} group block min-h-0 min-w-0 overflow-hidden ${className}`}
    >
      <span
        className={`relative block w-full overflow-hidden ${fill ? "h-full" : `h-full ${mediaClass} lg:aspect-auto`}`}
        style={{ background: image.background }}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className={`hero-shot absolute inset-0 h-full w-full ${image.fit}`}
        />
        <span className="hero-chip pointer-events-none absolute bottom-3 left-3 z-10 max-w-[calc(100%-1.5rem)] rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.78)] px-2.5 py-1 text-xs font-medium tracking-tight text-[#FFFFFF] backdrop-blur-md">
          {chip}
        </span>
      </span>
    </Link>
  );
}

export function WorkRow({ work }: { work: Work }) {
  return (
    <li>
      <Link
        href={`/work/${work.slug}`}
        className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl p-2 hover:bg-hover sm:grid-cols-[96px_1fr_auto]"
      >
        <MediaBox label="Thumb" ratio="4/3" className="rounded-lg" />
        <div className="min-w-0">
          <p className="font-mono text-2xs text-micro">{kindLabel[work.kind]}</p>
          <h3 className="truncate text-base font-semibold text-fg">{work.title}</h3>
          <p className="truncate text-sm text-label">{work.outcome}</p>
        </div>
        <div className="col-span-2 flex gap-1.5 sm:col-span-1">
          <Tag>{work.role}</Tag>
          <Tag>{work.year}</Tag>
        </div>
      </Link>
    </li>
  );
}
