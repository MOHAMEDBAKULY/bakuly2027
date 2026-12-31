import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyChrome } from "@/components/case-study-chrome";
import { CaseStudyLink } from "@/components/case-study-link";
import { EditorialStudy } from "@/components/editorial-study";
import { MediaBox } from "@/components/media-box";
import { ShimmerImage } from "@/components/shimmer-image";
import { StatusCard } from "@/components/status-card";
import { cardBase, cardHover } from "@/components/ui";
import { readPortfolio } from "@/lib/break-ui/server";
import { kindLabel, works as demoWorks } from "@/lib/content";
import type { PortfolioData } from "@/lib/break-ui/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return demoWorks.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

// Case studies chain in list order (skipping any placeholder rows); the last one leads into Research.
function nextCaseStudy(data: PortfolioData, slug: string) {
  const order = data.works.filter((w) => w.kind === "case-study");
  const later = order.slice(order.findIndex((w) => w.slug === slug) + 1).find((w) => !w.title.includes("(dummy)"));
  return later?.slug ?? data.researchOrder[0];
}

function projectTitle(data: PortfolioData, slug: string, fallback: string) {
  return data.showcases[slug]?.title ?? fallback.replace(" (dummy)", "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await readPortfolio();
  const study = data.caseStudies[slug];
  if (study) return { title: `${study.title} · Mohamed Bakuly`, description: study.description };
  const work = data.works.find((w) => w.slug === slug) ?? demoWorks.find((w) => w.slug === slug);
  return { title: work ? `${projectTitle(data, work.slug, work.title)} · Mohamed Bakuly` : "Work" };
}

function PendingNote() {
  return <StatusCard />;
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8 border-t border-line pt-8">
      <p className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-2 text-xl font-medium tracking-[-0.02em] text-fg">
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-4 text-sm text-body">{children}</div>
    </section>
  );
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const data = await readPortfolio();
  const work = data.works.find((w) => w.slug === slug) ?? demoWorks.find((w) => w.slug === slug);
  if (!work) notFound();

  const showcase = data.showcases[work.slug];
  const title = projectTitle(data, work.slug, work.title);
  const showcaseIndex = data.showcaseOrder.indexOf(work.slug);
  const researchIndex = data.researchOrder.indexOf(work.slug);
  const nextSlug =
    showcaseIndex >= 0
      ? data.showcaseOrder[(showcaseIndex + 1) % data.showcaseOrder.length]
      : researchIndex >= 0
        ? data.researchOrder[(researchIndex + 1) % data.researchOrder.length]
        : work.kind === "case-study"
          ? nextCaseStudy(data, work.slug)
          : data.works.length
            ? data.works[(data.works.findIndex((item) => item.slug === work.slug) + 1) % data.works.length].slug
            : work.slug;
  const nextWork = data.works.find((item) => item.slug === nextSlug) ?? demoWorks.find((item) => item.slug === nextSlug) ?? work;
  const nextTitle = projectTitle(data, nextWork.slug, nextWork.title);
  const study = data.caseStudies[work.slug];

  if (study) {
    return (
      <EditorialStudy
        study={study}
        nextHref={`/work/${nextWork.slug}`}
        nextTitle={nextTitle}
        nextLabel={researchIndex >= 0 ? "Next research" : "Next project"}
      />
    );
  }

  return (
    <article className="pb-16 pt-6 md:pt-10">
      <header className="mx-auto flex max-w-[740px] flex-col items-center text-center">
        <p className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">
          {showcase?.category ?? kindLabel[work.kind]}
        </p>
        <h1 className="mt-3 max-w-full text-3xl font-medium tracking-[-0.02em] break-anywhere text-fg md:text-4xl">{title}</h1>
        <dl className="mt-5 grid w-full grid-cols-3 gap-3 border-y border-line py-3 text-left">
          <div className="min-w-0">
            <dt className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">Role</dt>
            <dd className="mt-1 text-sm break-anywhere text-fg">{work.role}</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">Scope</dt>
            <dd className="mt-1 text-sm break-anywhere text-fg">{showcase?.scope ?? kindLabel[work.kind]}</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">Timeline</dt>
            <dd className="mt-1 text-sm tabular-nums text-fg">{work.year}</dd>
          </div>
        </dl>
      </header>

      <div
        className="relative mx-auto mt-6 aspect-[4/3] max-w-[740px] overflow-hidden rounded-2xl border border-line"
        style={{ background: showcase?.image.background ?? "var(--color-card)" }}
      >
        {showcase ? (
          <ShimmerImage
            src={showcase.image.src}
            alt={showcase.image.alt}
            width={showcase.image.width}
            height={showcase.image.height}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 z-[1] h-full w-full object-contain"
          />
        ) : (
          <MediaBox label={`${title} · hero`} ratio="fill" className="h-full rounded-none border-0" />
        )}
      </div>

      <div className="mx-auto mt-10 flex max-w-[740px] flex-col gap-10">
        <Section id="context" eyebrow="01 Context" title="Context">
          <PendingNote />
        </Section>

        <Section id="direction" eyebrow="02 Direction & System" title="Direction & System">
          <PendingNote />
        </Section>

        <Section id="craft" eyebrow="03 Key Screens & Craft" title="Key Screens & Craft">
          {showcase ? (
            <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line" style={{ background: showcase.image.background }}>
              <ShimmerImage
                src={showcase.image.src}
                alt={showcase.image.alt}
                width={showcase.image.width}
                height={showcase.image.height}
                className="absolute inset-0 z-[1] h-full w-full object-contain"
              />
            </figure>
          ) : (
            <MediaBox label={`${title} · screen`} ratio="4/3" />
          )}
          <PendingNote />
        </Section>

        <Section id="outcome" eyebrow="04 Outcome" title="Outcome">
          <PendingNote />
        </Section>

        <nav aria-label="Next project">
          <CaseStudyLink
            href={`/work/${nextWork.slug}`}
            className={`${cardBase} ${cardHover} pressable flex min-w-0 items-center justify-between gap-3 p-4 md:p-5`}
          >
            <span className="flex min-w-0 flex-col">
              <span className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">Next project</span>
              <span className="truncate text-base font-normal text-fg">{nextTitle}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-fg">
              →
            </span>
          </CaseStudyLink>
        </nav>

        <CaseStudyChrome />
      </div>
    </article>
  );
}
