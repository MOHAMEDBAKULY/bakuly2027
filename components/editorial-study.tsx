import { CaseStudyChrome } from "@/components/case-study-chrome";
import { CaseStudyLink } from "@/components/case-study-link";
import { ShimmerImage } from "@/components/shimmer-image";
import { StudyVideo } from "@/components/study-video";
import { cardBase, cardHover } from "@/components/ui";
import type { CaseStudy, StudyMedia } from "@/lib/case-studies";
import { formatMetric, formatMetricDetail } from "@/lib/format";

function Frame({ media, priority = false }: { media: StudyMedia; priority?: boolean }) {
  return (
    <div
      className="relative min-w-0 overflow-hidden rounded-2xl border border-line bg-[#141416]"
      style={{ aspectRatio: `${media.width} / ${media.height}` }}
    >
      {media.kind === "video" ? (
        <StudyVideo
          src={media.src}
          poster={media.poster}
          width={media.width}
          height={media.height}
          label={media.alt}
        />
      ) : (
        <ShimmerImage
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          defer={!priority}
          className="absolute inset-0 z-[1] h-full w-full object-contain"
        />
      )}
    </div>
  );
}

export function EditorialStudy({
  study,
  nextHref,
  nextTitle,
  nextLabel = "Next project",
}: {
  study: CaseStudy;
  nextHref: string;
  nextTitle: string;
  nextLabel?: string;
}) {
  const toc = study.sections.map((section) => ({ id: section.id, label: section.label }));

  return (
    <article className="pb-16 pt-4 md:pt-8">
      <header className="mx-auto flex max-w-[740px] flex-col items-center text-center">
        <p className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">{study.eyebrow}</p>
        <h1 className="mt-2 max-w-full text-3xl font-medium tracking-[-0.02em] break-anywhere text-fg md:text-4xl">
          {study.title}
        </h1>
        {study.subtitle?.trim() ? (
          <p className="mt-2 max-w-[54ch] text-sm text-label">{study.subtitle}</p>
        ) : null}
        <dl className="mt-4 grid w-full grid-cols-2 gap-3 border-y border-line py-2.5 text-left sm:grid-cols-4">
          {study.meta
            .filter((item) => item.value.trim())
            .map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">{item.label}</dt>
                <dd className="mt-0.5 text-sm break-anywhere text-fg tabular-nums">{item.value}</dd>
              </div>
            ))}
        </dl>
        <dl className="mt-3 grid w-full grid-cols-2 gap-3 text-left">
          {study.numbers.map((item) => {
            const formatted = formatMetric(item.value);
            if (formatted === null) return null;
            return (
            <div key={item.detail} className="min-w-0 rounded-2xl border border-line bg-card px-3 py-2.5">
              <dt className="flex items-baseline gap-1.5 text-fg">
                <span className="shrink-0 text-2xl font-medium tracking-[-0.02em] tabular-nums">{formatted}</span>
                {item.unit ? (
                  <span className="shrink-0 text-sm font-medium tabular-nums text-body">{item.unit}</span>
                ) : null}
              </dt>
              <dd className="mt-1 text-xs leading-snug break-anywhere text-body tabular-nums">{formatMetricDetail(item.value, item.detail)}</dd>
            </div>
            );
          })}
        </dl>
      </header>

      <div className="mx-auto mt-5 max-w-[740px] min-w-0">
        <Frame media={study.hero} priority={study.hero.kind === "image"} />
        {study.heroPair ? (
          <div className="mt-3 grid min-w-0 grid-cols-2 gap-3">
            {study.heroPair.map((media) => (
              <Frame key={media.src} media={media} />
            ))}
          </div>
        ) : null}
        {study.heroNote?.trim() ? <p className="mt-2.5 text-left text-xs text-label">{study.heroNote}</p> : null}
      </div>

      <div className="mx-auto mt-10 flex max-w-[740px] min-w-0 flex-col gap-10">
        {study.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="scroll-mt-8 border-t border-line pt-8"
          >
            <p className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">{section.label}</p>
            <h2 id={`${section.id}-title`} className="mt-2 text-xl font-medium tracking-[-0.02em] text-fg">
              {section.title}
            </h2>
            <div className="mt-4 flex min-w-0 flex-col gap-4 text-sm text-body">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="min-w-0">
                  {paragraph}
                </p>
              ))}
              {section.media.map((media) => (
                <Frame key={media.src} media={media} />
              ))}
              {section.pairs?.map((pair) => (
                <div key={pair[0].src} className="grid min-w-0 grid-cols-2 gap-3">
                  {pair.map((media) => (
                    <Frame key={media.src} media={media} />
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}

        {study.externalLink ? (
          <a
            href={study.externalLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardBase} ${cardHover} pressable flex min-w-0 items-center justify-between gap-3 p-4 md:p-5`}
          >
            <span className="flex min-w-0 flex-col">
              <span className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">Companion file</span>
              <span title={study.externalLink.label} className="truncate text-base font-normal text-fg">{study.externalLink.label}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-fg">
              ↗
            </span>
            <span className="sr-only">Opens in a new tab</span>
          </a>
        ) : null}

        <nav aria-label={nextLabel}>
          <CaseStudyLink
            href={nextHref}
            className={`${cardBase} ${cardHover} pressable flex min-w-0 items-center justify-between gap-3 p-4 md:p-5`}
          >
            <span className="flex min-w-0 flex-col">
              <span className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">{nextLabel}</span>
              <span title={nextTitle} className="truncate text-base font-normal text-fg">{nextTitle}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-fg">
              →
            </span>
          </CaseStudyLink>
        </nav>

        <CaseStudyChrome sections={toc} />
      </div>
    </article>
  );
}
