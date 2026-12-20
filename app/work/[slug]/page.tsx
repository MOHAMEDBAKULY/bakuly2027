import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaBox } from "@/components/media-box";
import { Tag } from "@/components/work-card";
import { kindLabel, works } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  return { title: work ? `${work.title} · Mohamed Bakuly` : "Work" };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[240px_1fr] md:gap-8">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="flex max-w-[68ch] flex-col gap-4 text-base text-mid">{children}</div>
    </section>
  );
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const index = works.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();
  const work = works[index];
  const next = works[(index + 1) % works.length];

  return (
    <article className="py-12 md:py-16">
      <header className="flex flex-col gap-4 pb-8">
        <p className="font-mono text-xs text-mid">{kindLabel[work.kind]}</p>
        <h1 className="text-3xl font-semibold md:text-5xl">{work.title}</h1>
        <div className="flex flex-wrap gap-2">
          <Tag>{work.role}</Tag>
          <Tag>{work.year}</Tag>
        </div>
      </header>

      <section aria-labelledby="result" className="flex flex-col gap-4 pb-10">
        <h2 id="result" className="text-xl font-semibold">
          Shipped Result First
        </h2>
        <MediaBox label="Shipped result · hero" ratio="16/10" />
        <p className="text-base">{work.outcome}</p>
      </section>

      <Block title="Business Context & Constraints">
        <p>Dummy: who the business serves, what was at stake, and the timeline.</p>
        <p>Dummy: constraints (team size, tech, budget, regulation).</p>
      </Block>

      {work.kind === "research" && (
        <Block title="Research / Evidence">
          <p>Dummy: method, sample size, and what was measured.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <MediaBox label="Evidence · chart" ratio="4/3" />
            <MediaBox label="Evidence · quotes" ratio="4/3" />
          </div>
        </Block>
      )}

      <Block title="Key Design & Code Calls Made">
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          <li>Dummy call 01: decision and the trade-off it resolved.</li>
          <li>Dummy call 02: decision and the trade-off it resolved.</li>
          <li>Dummy call 03: decision and the trade-off it resolved.</li>
        </ol>
        <MediaBox label="Before / after" ratio="16/10" />
      </Block>

      <Block title="Commercial / User Outcome">
        <dl className="grid grid-cols-3 gap-4 font-mono tabular-nums text-fg">
          {["Metric A", "Metric B", "Metric C"].map((m) => (
            <div key={m} className="border border-line bg-surface p-3">
              <dt className="text-xs text-mid">{m} (dummy)</dt>
              <dd className="text-xl">00%</dd>
            </div>
          ))}
        </dl>
      </Block>

      <nav aria-label="Next project" className="border-t border-line pt-10">
        <Link href={`/work/${next.slug}`} className="flex items-center justify-between border border-line bg-surface p-4 hover:border-mid">
          <span className="flex flex-col">
            <span className="font-mono text-xs text-mid">Next project</span>
            <span className="text-xl font-semibold">{next.title}</span>
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </article>
  );
}
