import { CONTENT_LIMITS } from "./content-limits";

export const cvLimits = CONTENT_LIMITS;

export type CvLink = { href: string; text: string };

export type CvExperience = { role: string; org: string; period?: string; points: string[] };

export type CvSkill = { group: string; items: string };

export type CvReference = { name: string; role: string; phone: string; email: string };

export type CvContent = {
  name: string;
  titles: string;
  city: string;
  email: string;
  phone: string;
  links: CvLink[];
  summary: string;
  experience: CvExperience[];
  brandProjects: string;
  skills: CvSkill[];
  community: string;
  education: string[];
  otherExperience: string[];
  languages: string[];
  references: CvReference[];
};

export const cvContent: CvContent = {
  name: "Mohamed Rashid Khamis Bakuly",
  titles: "Graphic Designer · Brand Designer · UX/UI Designer",
  city: "Nairobi, Kenya",
  email: "mohamed.bakuly@gmail.com",
  phone: "+254 791 701 364",
  links: [
    { href: "https://bakuly2027.vercel.app", text: "bakuly2027.vercel.app" },
    { href: "https://www.linkedin.com/in/mohamed-bakuly-053b66199/", text: "linkedin.com/in/mohamed-bakuly-053b66199" },
    { href: "https://github.com/MOHAMEDBAKULY", text: "github.com/MOHAMEDBAKULY" },
  ],
  summary:
    "Designer with 4 years of experience in brand identity, event branding and UX/UI. I take brands from concept to execution across digital, print, merchandise and stage, and turn technical subjects into clear, engaging visuals. Experienced leading creative teams and working with stakeholders, printers and production partners to ship production-ready work.",
  experience: [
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
  ],
  brandProjects: "FLARE · The Veridian Axis · Loose Cut · Palpluss.",
  skills: [
    {
      group: "Design",
      items:
        "Brand Identity · Graphic Design · Event & Campaign Branding · Visual Communication · Print & Large-Format Production · Merchandise Design",
    },
    { group: "UX/UI", items: "UX/UI Design · Prototyping · Design Systems · Figma" },
    { group: "Leadership", items: "Creative Leadership · Team Coordination · Content Strategy" },
  ],
  community:
    "Founding member, NIA Afriika · Volunteer designer for tech communities: AWS Kenya, AWS Community Day Pwani, PyCon Africa",
  education: [
    "Bachelor of Arts in Psychology and Philosophy, University of Nairobi · expected Dec 2030",
    "Diploma in Information Technology, JKUAT · 2023 – 2024",
    "Google UX Design Certificate",
    "Google IT Support Specialization",
    "Successful Negotiation, University of Michigan",
  ],
  otherExperience: [
    "ICT Attachment, ICT Authority (Oct 2024 – Dec 2024): networking, hardware and ICT infrastructure support.",
  ],
  languages: ["English (C1)"],
  references: [
    { name: "Phillip Mbaruku", role: "Regional Manager, ICT Authority", phone: "+254 722 643 509", email: "mbaruku.wangai@ict.go.ke" },
    { name: "Jacob Moracha", role: "AWS Pwani Community Lead", phone: "+254 791 648 620", email: "JacobMoracha@gmail.com" },
    { name: "Yasir Shariff", role: "Director, Shariff Consultancy", phone: "+254 106 006 006", email: "Yasir@shariffconsultancy.com" },
  ],
};
