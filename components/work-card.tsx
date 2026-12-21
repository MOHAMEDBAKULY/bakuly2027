import { kindLabel, type Work } from "@/lib/content";
import { CaseStudyLink } from "./case-study-link";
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
    <CaseStudyLink href={`/work/${work.slug}`} className={`${cardBase} ${cardHover} group flex min-h-0 flex-col gap-3 p-2.5 ${className}`}>
      <div className="min-h-0 flex-1">
        <MediaBox label={`Hero · ${work.title}`} ratio="fill" />
      </div>
      <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
        <h3 className="truncate text-base font-semibold text-fg">{work.title}</h3>
        <span className="shrink-0 font-mono text-2xs tabular-nums text-micro">{work.year}</span>
      </div>
    </CaseStudyLink>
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
  tipAction,
  tipName,
  mediaClass = "",
  fill = false,
  className = "",
}: {
  work: Work;
  image: HeroImage;
  tipAction: string;
  tipName: string;
  mediaClass?: string;
  fill?: boolean;
  className?: string;
}) {
  return (
    <CaseStudyLink
      href={`/work/${work.slug}`}
      aria-label={`${work.title.replace(" (dummy)", "")} — view project`}
      data-hero-tip=""
      data-tip-action={tipAction}
      data-tip-name={tipName}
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
      </span>
    </CaseStudyLink>
  );
}

export function WorkRow({ work }: { work: Work }) {
  return (
    <li>
      <CaseStudyLink
        href={`/work/${work.slug}`}
        className="card-hover grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl p-2 sm:grid-cols-[96px_1fr_auto]"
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
      </CaseStudyLink>
    </li>
  );
}
