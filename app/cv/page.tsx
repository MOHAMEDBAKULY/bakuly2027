import type { Metadata } from "next";
import { Fragment } from "react";
import { PrintButton } from "./print-button";
import { readPortfolio } from "@/lib/break-ui/server";

export const metadata: Metadata = { title: "CV · Mohamed Bakuly" };

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
const link = "break-anywhere text-fg underline decoration-micro decoration-1 underline-offset-[3px] hover:decoration-fg";
const list = "list-disc pl-5 text-label print-plain";

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section grid gap-1.5 border-t border-line py-5 print-plain sm:grid-cols-[136px_1fr] sm:gap-6">
      <h2 className="font-mono text-2xs uppercase tracking-[0.04em] text-micro print-plain">{title}</h2>
      <div className="flex min-w-0 flex-col gap-3">{children}</div>
    </section>
  );
}

export default async function CvPage() {
  const { cv } = await readPortfolio();

  return (
    <div className="cv-page pb-16 pt-4 md:pt-6">
      <article className="cv-article mx-auto max-w-[76ch] rounded-2xl border border-line bg-card px-5 py-6 text-sm text-body print-plain md:px-10 md:py-10">
        <header className="flex flex-col gap-1 pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.02em] break-anywhere text-fg print-plain md:text-4xl">
            {cv.name}
          </h1>
          <p className="text-base font-medium break-anywhere text-fg print-plain">{cv.titles}</p>
          <p className="cv-row text-xs text-label print-plain">
            <span>{cv.city}</span>
            <span className="cv-sep" aria-hidden="true"> · </span>
            <a href={`mailto:${cv.email}`} className={link}>
              {cv.email}
            </a>
            <span className="cv-sep" aria-hidden="true"> · </span>
            <a href={tel(cv.phone)} className={`${link} tabular-nums`}>{cv.phone}</a>
          </p>
          {cv.links.length > 0 ? (
          <p className="cv-row cv-links text-xs text-label print-plain">
            {cv.links.map((l, i) => (
              <Fragment key={l.href}>
                {i > 0 && <span className="cv-sep" aria-hidden="true"> · </span>}
                <a href={l.href} {...external} className={link}>
                  {l.text}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Fragment>
            ))}
          </p>
          ) : null}
          <div className="pt-3">
            <PrintButton />
          </div>
        </header>

        <CvSection title="Profile">
          {/* Reserves the measured line count per width (see .cv-summary) so the font swap can't push the page down. */}
          <p className="cv-summary">{cv.summary}</p>
        </CvSection>

        {cv.experience.length > 0 ? (
        <CvSection title="Design experience">
          {cv.experience.map((e) => (
            <div key={e.role} className="cv-entry flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <h3 className="text-base font-semibold text-fg print-plain">
                  {e.role} · {e.org}
                </h3>
                {e.period && <span className="font-mono text-2xs tabular-nums text-micro print-plain">{e.period}</span>}
              </div>
              <ul className={list}>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </CvSection>
        ) : null}

        {cv.brandProjects.trim() ? (
        <CvSection title="Selected brand projects">
          <p>
            {cv.brandProjects} Case studies at{" "}
            <a href="https://bakuly2027.vercel.app/#work" {...external} className={link}>
              bakuly2027.vercel.app
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </CvSection>
        ) : null}

        {cv.skills.length > 0 ? (
        <CvSection title="Skills">
          <dl className="flex flex-col gap-2">
            {cv.skills.map((s) => (
              <div key={s.group}>
                <dt className="inline font-medium text-fg print-plain">{s.group}: </dt>
                <dd className="inline">{s.items}</dd>
              </div>
            ))}
          </dl>
        </CvSection>
        ) : null}

        {cv.community.trim() ? (
        <CvSection title="Community">
          <p>{cv.community}</p>
        </CvSection>
        ) : null}

        {cv.education.length > 0 ? (
        <CvSection title="Education & certifications">
          <ul className={list}>
            {cv.education.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </CvSection>
        ) : null}

        {cv.otherExperience.length > 0 ? (
        <CvSection title="Other experience">
          <ul className={list}>
            {cv.otherExperience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CvSection>
        ) : null}

        {cv.languages.length > 0 ? (
        <CvSection title="Languages">
          <ul className={list}>
            {cv.languages.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CvSection>
        ) : null}

        {cv.references.length > 0 ? (
        <CvSection title="References">
          <ul className="flex flex-col gap-2">
            {cv.references.map((r) => (
              <li key={r.name} className="cv-entry">
                <span className="font-medium text-fg print-plain">{r.name}</span>, {r.role} ·{" "}
                <a href={tel(r.phone)} className={`${link} tabular-nums`}>{r.phone}</a> ·{" "}
                <a href={`mailto:${r.email}`} className={`${link} break-words`}>{r.email}</a>
              </li>
            ))}
          </ul>
        </CvSection>
        ) : null}
      </article>
    </div>
  );
}
