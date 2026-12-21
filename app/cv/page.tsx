import type { Metadata } from "next";
import { Fragment } from "react";
import { contact, profile } from "@/lib/content";
import { PrintButton } from "./print-button";

export const metadata: Metadata = { title: "CV · Mohamed Bakuly" };

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const links = [
  { href: "https://bakuly2027.vercel.app", text: "bakuly2027.vercel.app" },
  { href: "https://www.linkedin.com/in/mohamed-bakuly-053b66199/", text: "linkedin.com/in/mohamed-bakuly-053b66199" },
  { href: "https://github.com/MOHAMEDBAKULY", text: "github.com/MOHAMEDBAKULY" },
];

const experience: { role: string; org: string; period?: string; points: string[] }[] = [
  {
    role: "Lead Designer",
    org: "Builderspace",
    period: "Sep 2026 – Present",
    points: ["Lead creative direction across Builderspace's visual output.", "Own the Builderspace brand and design its posters."],
  },
  {
    role: "Founding Designer",
    org: "FotoAlly",
    period: "2023 – Present",
    points: [
      "Founding designer of FotoAlly, a marketplace where clients post a gig and get bids from photographers and videographers across Kenya.",
      "Design the product's web and mobile UX/UI, and audited its journeys, wallet flows and build readiness.",
    ],
  },
  {
    role: "Communications & Design Team Lead",
    org: "PyCon Africa 2026, Kampala, Uganda",
    period: "2026",
    points: [
      "Built the PyCon Africa 2026 event brand from the ground up across social, digital, print, merchandise and venue.",
      "Led an international team of designers and communication strategists, keeping visuals consistent across every touchpoint.",
      "Designed posters, campaign graphics, T-shirts, hoodies, pull-up, teardrop and stage banners, and YouTube thumbnails.",
      "Worked with video editors to keep video, social and event branding aligned.",
    ],
  },
  {
    role: "Design Lead (Volunteer)",
    org: "AWS User Groups Pwani",
    period: "Jul 2025 – Present",
    points: [
      "Own the visual identity and brand of AWS User Groups Pwani.",
      "Created the full visual system for AWS Community Day Kenya – Pwani Edition 2026, applied across digital, print, merch and on-site.",
      "Delivered posters, social creatives, thumbnails, stage and pull-up banners, apparel and speaker materials.",
      "Produced print-ready assets with AWS leaders, sponsors and printers, in line with AWS brand standards.",
    ],
  },
  {
    role: "Brand Design Consultant",
    org: "Shariff Consultancy",
    period: "2026 · 2 months",
    points: [
      "Designed logos, campaign graphics, ads and social creatives, and set the visual direction for the brand (work under NDA).",
    ],
  },
  {
    role: "Designer",
    org: "Hiah AI Healthcare",
    points: ["Designed UIs, prototypes and digital product experiences; built design systems with developers."],
  },
];

const skills = [
  {
    group: "Design",
    items: "Brand Identity · Graphic Design · Event & Campaign Branding · Visual Communication · Print & Large-Format Production · Merchandise Design",
  },
  { group: "UX/UI", items: "UX/UI Design · Prototyping · Design Systems · Figma" },
  { group: "Leadership", items: "Creative Leadership · Team Coordination · Content Strategy" },
];

const education = [
  "BA Psychology, University of Nairobi · expected Dec 2030",
  "Diploma in Information Technology, JKUAT · 2023 – 2024",
  "Google UX Design Certificate",
  "Google IT Support Specialization",
  "Successful Negotiation, University of Michigan",
];

const references = [
  { name: "Phillip Mbaruku", role: "Regional Manager, ICT Authority", phone: "+254 722 643 509", email: "mbaruku.wangai@ict.go.ke" },
  { name: "Jacob Moracha", role: "AWS Pwani Community Lead", phone: "+254 791 648 620", email: "JacobMoracha@gmail.com" },
  { name: "Yasir Shariff", role: "Director, Shariff Consultancy", phone: "+254 106 006 006", email: "Yasir@shariffconsultancy.com" },
];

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

export default function CvPage() {
  return (
    <div className="cv-page pb-16 pt-4 md:pt-6">
      <article className="cv-article mx-auto max-w-[76ch] rounded-2xl border border-line bg-card px-5 py-6 text-sm text-body print-plain md:px-10 md:py-10">
        <header className="flex flex-col gap-1 pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.02em] break-anywhere text-fg print-plain md:text-4xl">
            Mohamed Rashid Khamis Bakuly
          </h1>
          <p className="text-base font-medium break-anywhere text-fg print-plain">Graphic Designer · Brand Designer · UX/UI Designer</p>
          <p className="cv-row text-xs text-label print-plain">
            <span>Nairobi, Kenya</span>
            <span className="cv-sep" aria-hidden="true"> · </span>
            <a href={contact.email} {...external} className={link}>
              {profile.email}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span className="cv-sep" aria-hidden="true"> · </span>
            <a href="tel:+254791701364" className={`${link} tabular-nums`}>+254 791 701 364</a>
          </p>
          <p className="cv-row cv-links text-xs text-label print-plain">
            {links.map((l, i) => (
              <Fragment key={l.href}>
                {i > 0 && <span className="cv-sep" aria-hidden="true"> · </span>}
                <a href={l.href} {...external} className={link}>
                  {l.text}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Fragment>
            ))}
          </p>
          <div className="pt-3">
            <PrintButton />
          </div>
        </header>

        <CvSection title="Profile">
          {/* Reserves the measured line count per width (see .cv-summary) so the font swap can't push the page down. */}
          <p className="cv-summary">
            Designer with 4 years of experience in brand identity, event branding and UX/UI. I take brands from concept
            to execution across digital, print, merchandise and stage, and turn technical subjects into clear, engaging
            visuals. Experienced leading creative teams and working with stakeholders, printers and production partners
            to ship production-ready work.
          </p>
        </CvSection>

        <CvSection title="Design experience">
          {experience.map((e) => (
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

        <CvSection title="Selected brand projects">
          <p>
            FLARE · The Veridian Axis · Loose Cut · Palpluss. Case studies at{" "}
            <a href="https://bakuly2027.vercel.app/#work" {...external} className={link}>
              bakuly2027.vercel.app
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </CvSection>

        <CvSection title="Skills">
          <dl className="flex flex-col gap-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="inline font-medium text-fg print-plain">{s.group}: </dt>
                <dd className="inline">{s.items}</dd>
              </div>
            ))}
          </dl>
        </CvSection>

        <CvSection title="Community">
          <p>
            Founding member, NIA Afriika · Volunteer designer for tech communities: AWS Kenya, AWS Community Day Pwani,
            PyCon Africa
          </p>
        </CvSection>

        <CvSection title="Education & certifications">
          <ul className={list}>
            {education.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </CvSection>

        <CvSection title="Other experience">
          <ul className={list}>
            <li>ICT Attachment, ICT Authority (Oct 2024 – Dec 2024): networking, hardware and ICT infrastructure support.</li>
          </ul>
        </CvSection>

        <CvSection title="Languages">
          <ul className={list}>
            <li>English (C1)</li>
          </ul>
        </CvSection>

        <CvSection title="References">
          <ul className="flex flex-col gap-2">
            {references.map((r) => (
              <li key={r.name} className="cv-entry">
                <span className="font-medium text-fg print-plain">{r.name}</span>, {r.role} ·{" "}
                <a href={tel(r.phone)} className={`${link} tabular-nums`}>{r.phone}</a> ·{" "}
                <a href={`mailto:${r.email}`} className={`${link} break-words`}>{r.email}</a>
              </li>
            ))}
          </ul>
        </CvSection>
      </article>
    </div>
  );
}
