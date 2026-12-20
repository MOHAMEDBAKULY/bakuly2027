import type { Metadata } from "next";
import { profile } from "@/lib/content";

export const metadata: Metadata = { title: "CV · Mohamed Bakuly" };

const experience = [
  { role: "Lead Designer", org: "Builderspace", period: "20XX–Present" },
  { role: "Dummy role 02", org: "Dummy company", period: "20XX–20XX" },
  { role: "Dummy role 03", org: "Dummy company", period: "20XX–20XX" },
];

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-2 border-t border-line py-6 print-plain sm:grid-cols-[160px_1fr] sm:gap-8">
      <h2 className="font-mono text-xs uppercase text-mid print-plain">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <article className="mx-auto max-w-[72ch] py-12 text-base md:py-16">
      <header className="flex flex-col gap-2 pb-8">
        <h1 className="text-3xl font-semibold">{profile.name}</h1>
        <p>{profile.positioning} (dummy)</p>
        <p className="text-sm text-mid print-plain">
          {profile.city}, Kenya · <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </header>

      <CvSection title="Summary">
        <p>Dummy summary: two sentences on focus, scope of work, and the kind of teams you lead.</p>
      </CvSection>

      <CvSection title="Experience">
        {experience.map((e) => (
          <div key={e.role} className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">
                {e.role}, {e.org}
              </h3>
              <span className="font-mono text-xs tabular-nums text-mid print-plain">{e.period}</span>
            </div>
            <ul className="list-disc pl-5 text-mid print-plain">
              <li>Dummy achievement with a measurable result.</li>
              <li>Dummy achievement with a measurable result.</li>
            </ul>
          </div>
        ))}
      </CvSection>

      <CvSection title="Selected work">
        <p>Dummy: three to five flagship projects, one line each.</p>
      </CvSection>

      <CvSection title="Skills">
        <p>Dummy: product design, design systems, prototyping, front-end engineering.</p>
      </CvSection>

      <CvSection title="Education">
        <p>Dummy degree, institution, year.</p>
      </CvSection>
    </article>
  );
}
