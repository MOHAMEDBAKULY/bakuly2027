import Link from "next/link";
import { kindLabel, type Work } from "@/lib/content";
import { MediaBox } from "./media-box";

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="border border-line px-2 py-0.5 font-mono text-xs text-mid">{children}</span>;
}

export function WorkCard({ work }: { work: Work }) {
  return (
    <Link href={`/work/${work.slug}`} className="group flex flex-col gap-3 border border-line bg-surface p-3 hover:border-mid">
      <MediaBox label={`Hero media · ${work.title}`} ratio="16/10" />
      <div className="flex flex-col gap-1 px-1">
        <h3 className="text-xl font-semibold group-hover:underline">{work.title}</h3>
        <p className="text-sm text-mid">{work.outcome}</p>
      </div>
      <div className="flex flex-wrap gap-2 px-1 pb-1">
        <Tag>{work.role}</Tag>
        <Tag>{work.year}</Tag>
      </div>
    </Link>
  );
}

export function WorkRow({ work }: { work: Work }) {
  return (
    <li>
      <Link
        href={`/work/${work.slug}`}
        className="grid grid-cols-[96px_1fr] items-center gap-4 border-b border-line py-3 hover:bg-surface sm:grid-cols-[128px_1fr_auto]"
      >
        <MediaBox label="Thumb" ratio="4/3" />
        <div className="min-w-0">
          <p className="font-mono text-xs text-mid">{kindLabel[work.kind]}</p>
          <h3 className="truncate text-base font-semibold">{work.title}</h3>
          <p className="truncate text-sm text-mid">{work.outcome}</p>
        </div>
        <div className="col-span-2 flex gap-2 sm:col-span-1">
          <Tag>{work.role}</Tag>
          <Tag>{work.year}</Tag>
        </div>
      </Link>
    </li>
  );
}
