import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyChrome } from "@/components/case-study-chrome";
import { CaseStudyLink } from "@/components/case-study-link";
import { EditorialStudy } from "@/components/editorial-study";
import { MediaBox } from "@/components/media-box";
import { ShimmerImage } from "@/components/shimmer-image";
import { StatusCard } from "@/components/status-card";
import { cardBase, cardHover } from "@/components/ui";
import { caseStudies } from "@/lib/case-studies";
import { kindLabel, researchOrder, showcaseOrder, showcases, works } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

// Case studies chain in list order (skipping any placeholder rows); the last one leads into Research.
function nextCaseStudy(slug: string) {
  const order = works.filter((w) => w.kind === "case-study");
  const later = order.slice(order.findIndex((w) => w.slug === slug) + 1).find((w) => !w.title.includes("(dummy)"));
  return later?.slug ?? researchOrder[0];
}

function projectTitle(slug: string, fallback: string) {
  return showcases[slug]?.title ?? fallback.replace(" (dummy)", "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (study) return { title: `${study.title} · Mohamed Bakuly`, description: study.description };
  const work = works.find((w) => w.slug === slug);
  return { title: work ? `${projectTitle(work.slug, work.title)} · Mohamed Bakuly` : "Work" };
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
      <h2 id={`${id}-title`} className="mt-2 text-xl font-semibold tracking-[-0.02em] text-fg">
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-4 text-sm text-body">{children}</div>
    </section>
  );
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const showcase = showcases[work.slug];
  const title = projectTitle(work.slug, work.title);
  const showcaseIndex = showcaseOrder.indexOf(work.slug);
  const researchIndex = researchOrder.indexOf(work.slug);
  const nextSlug =
    showcaseIndex >= 0
      ? showcaseOrder[(showcaseIndex + 1) % showcaseOrder.length]
      : researchIndex >= 0
        ? researchOrder[(researchIndex + 1) % researchOrder.length]
        : work.kind === "case-study"
          ? nextCaseStudy(work.slug)
          : works[(works.findIndex((item) => item.slug === work.slug) + 1) % works.length].slug;
  const nextWork = works.find((item) => item.slug === nextSlug)!;
  const nextTitle = projectTitle(nextWork.slug, nextWork.title);
  const study = caseStudies[work.slug];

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
        <h1 className="mt-3 max-w-full text-3xl font-semibold tracking-[-0.02em] break-anywhere text-fg md:text-4xl">{title}</h1>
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
              <span className="truncate text-base font-semibold text-fg">{nextTitle}</span>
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
