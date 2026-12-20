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
      <div className="flex flex-col gap-1.5 px-1.5 pb-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-base font-semibold text-fg group-hover:underline">{work.title}</h3>
          <span className="shrink-0 font-mono text-2xs text-micro">{work.year}</span>
        </div>
        <p className="truncate text-sm text-label">{work.outcome}</p>
        <div className="flex flex-wrap gap-1.5">
          <Tag>{work.role}</Tag>
        </div>
      </div>
    </Link>
  );
}

/**
 * Hero preview. Below lg the media keeps `mediaClass` (an aspect ratio) unless `fill`;
 * from lg every preview fills its fixed grid cell.
 */
export function PreviewCard({
  work,
  label,
  mediaClass = "",
  fill = false,
  large = false,
  className = "",
}: {
  work: Work;
  label: string;
  mediaClass?: string;
  fill?: boolean;
  large?: boolean;
  className?: string;
}) {
  return (
    <Link href={`/work/${work.slug}`} className={`${cardBase} ${cardHover} group flex min-h-0 min-w-0 flex-col gap-2.5 p-2.5 ${className}`}>
      <div className={`min-h-0 ${fill ? "flex-1" : "lg:flex-1"}`}>
        <MediaBox label={label} ratio="fill" className={`${mediaClass} lg:aspect-auto`} />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 px-1 pb-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-mono text-2xs text-micro">{large ? `${kindLabel[work.kind]} · ${work.role}` : work.role}</p>
          <span className="shrink-0 font-mono text-2xs text-micro">{work.year}</span>
        </div>
        <h3 className={`truncate font-semibold text-fg group-hover:underline ${large ? "text-lg" : "text-sm"}`}>{work.title}</h3>
        {large && <p className="truncate text-sm text-label">{work.outcome}</p>}
      </div>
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
