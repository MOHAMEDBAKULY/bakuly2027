import { kindLabel, type FlagshipCover, type Work } from "@/lib/content";
import { CaseStudyLink } from "./case-study-link";
import { MediaBox } from "./media-box";
import { ShimmerImage } from "./shimmer-image";
import { cardBase, cardHover } from "./ui";

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-5 items-center rounded-full border border-line bg-inner px-2 font-mono text-2xs text-micro">
      {children}
    </span>
  );
}

export function FlagshipCard({
  work,
  cover,
  className = "",
}: {
  work: Work;
  cover?: FlagshipCover;
  className?: string;
}) {
  return (
    <CaseStudyLink href={`/work/${work.slug}`} className={`${cardBase} ${cardHover} pressable group flex min-h-0 min-w-0 flex-col gap-3 p-2.5 ${className}`}>
      <div
        className={`relative h-full min-h-0 flex-1 overflow-hidden rounded-xl ${cover ? "border border-line" : ""}`}
        style={cover ? { background: cover.background } : undefined}
      >
        {cover ? (
          <ShimmerImage
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 z-[1] h-full w-full object-contain"
          />
        ) : (
          <MediaBox label={`Hero · ${work.title}`} ratio="fill" />
        )}
      </div>
      <div className="flex min-w-0 items-center justify-between gap-2 px-1.5 pb-1">
        <h3 className="min-w-0 truncate text-base font-semibold text-fg">{work.title}</h3>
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
      className={`${cardBase} ${cardHover} pressable group block min-h-0 min-w-0 overflow-hidden ${className}`}
    >
      <span
        className={`relative block w-full overflow-hidden ${fill ? "h-full" : `h-full ${mediaClass} lg:aspect-auto`}`}
        style={{ background: image.background }}
      >
        <ShimmerImage
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="eager"
          fetchPriority="high"
          className={`hero-shot absolute inset-0 z-[1] h-full w-full ${image.fit}`}
        />
      </span>
    </CaseStudyLink>
  );
}

export function WorkRow({ work, cover }: { work: Work; cover?: FlagshipCover }) {
  return (
    <li className="min-w-0">
      <CaseStudyLink
        href={`/work/${work.slug}`}
        className="card-hover pressable grid min-w-0 grid-cols-[96px_minmax(0,1fr)] items-center gap-3 rounded-xl p-2 sm:grid-cols-[120px_minmax(0,1fr)_auto]"
      >
        {cover ? (
          <div
            className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg border border-line"
            style={{ background: cover.background }}
          >
            <ShimmerImage
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              loading="lazy"
              className="absolute inset-0 z-[1] h-full w-full object-cover"
            />
          </div>
        ) : (
          <MediaBox label="Thumb" ratio="16/9" className="rounded-lg shrink-0" />
        )}
        <div className="min-w-0">
          <p className="font-mono text-2xs text-micro">{kindLabel[work.kind]}</p>
          <h3 className="truncate text-base font-semibold text-fg">{work.title}</h3>
          <p className="truncate text-sm text-label">{work.outcome}</p>
        </div>
        <div className="col-span-2 flex min-w-0 flex-nowrap gap-1.5 sm:col-span-1 sm:shrink-0">
          <Tag>{work.role}</Tag>
          <Tag>{work.year}</Tag>
        </div>
      </CaseStudyLink>
    </li>
  );
}
