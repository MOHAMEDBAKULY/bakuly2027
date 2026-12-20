import type { Metadata } from "next";
import { profile } from "@/lib/content";

export const metadata: Metadata = { title: "CV · Mohamed Bakuly" };

const experience = [
  { role: "Lead Designer", org: "Builderspace", period: "20XX–Present" },
  { role: "Founding Designer", org: "FotoAlly", period: "20XX–20XX" },
  { role: "Dummy role 03", org: "Dummy company", period: "20XX–20XX" },
];

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-1.5 border-t border-line py-5 print-plain sm:grid-cols-[136px_1fr] sm:gap-6">
      <h2 className="font-mono text-2xs uppercase text-mid print-plain">{title}</h2>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <article className="mx-auto max-w-[68ch] py-8 text-sm md:py-10">
      <header className="flex flex-col gap-1 pb-6">
        <h1 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">{profile.name}</h1>
        <p className="text-base font-medium">{profile.positioning}</p>
        <p className="text-xs text-mid print-plain">
          {profile.city}, Kenya · <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </header>

      <CvSection title="Summary">
        {/* Reserves Inter's measured line count (5 mobile / 4 desktop) so the font swap can't push the page down. */}
        <p className="min-h-25 md:min-h-20">
          Product designer and builder with 4+ years across community, cloud, consulting and startup teams:
          PyCon Africa, AWS Kenya, Shariff Consultancy, SpaceXAI Kenya, Codex Kenya, FotoAlly (Founding
          Designer) and Audread.
        </p>
      </CvSection>

      <CvSection title="Experience">
        {experience.map((e) => (
          <div key={e.role} className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold">
                {e.role}, {e.org}
              </h3>
              <span className="font-mono text-2xs tabular-nums text-mid print-plain">{e.period}</span>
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
