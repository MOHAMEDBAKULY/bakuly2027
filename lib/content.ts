export type WorkKind = "flagship" | "visual" | "case-study" | "research";

export type Work = {
  slug: string;
  kind: WorkKind;
  title: string;
  outcome: string;
  role: string;
  year: string;
};

export const profile = {
  name: "Mohamed Bakuly",
  positioning: "Brand & Product Designer",
  role: "Lead Designer @ Builderspace",
  email: "mohamed.bakuly@gmail.com",
  city: "Nairobi",
  bio: "4+ years designing and shipping products with AWS Kenya, PyCon Africa, RenderCon Kenya, Shariff Consultancy, and Audread.",
} as const;

/** Marquee order. Logos are 96×96 webp in public/logos/ (rendered as 40px circles). */
export const brands: { name: string; logo: string }[] = [
  { name: "Codex Kenya", logo: "/logos/codex-kenya.webp" },
  { name: "AWS User Groups Pwani", logo: "/logos/aws-user-groups-pwani.webp" },
  { name: "SpaceXAI Kenya", logo: "/logos/spacexai-kenya.webp" },
  { name: "Builderspace", logo: "/logos/builderspace.webp" },
  { name: "FotoAlly", logo: "/logos/fotoally.webp" },
  { name: "PyCon Africa", logo: "/logos/pycon-africa.webp" },
  { name: "Shariff Consultancy", logo: "/logos/shariff-consultancy.webp" },
];

export const works: Work[] = [
  { slug: "product-ui-01", kind: "flagship", title: "Product UI 01 (dummy)", outcome: "Dummy outcome: shipped end-to-end product UI", role: "Product design", year: "2026" },
  { slug: "builderspace-branding", kind: "visual", title: "Builderspace", outcome: "Dummy: identity, posters and event system", role: "Branding", year: "2026" },
  { slug: "fotoally-visuals", kind: "visual", title: "FotoAlly", outcome: "Dummy: launch visuals and app shots", role: "Founding Designer", year: "2026" },
  { slug: "audread-visuals", kind: "visual", title: "Audread", outcome: "Dummy: listening-first reading UI", role: "Design + build", year: "2025" },
  { slug: "flagship-01", kind: "flagship", title: "Flagship 01 (dummy)", outcome: "Dummy outcome: +00% activation", role: "Lead design", year: "2026" },
  { slug: "flagship-02", kind: "flagship", title: "Flagship 02 (dummy)", outcome: "Dummy outcome: 0× faster checkout", role: "Design + code", year: "2026" },
  { slug: "flagship-03", kind: "flagship", title: "Flagship 03 (dummy)", outcome: "Dummy outcome: 00k monthly users", role: "Product design", year: "2025" },
  { slug: "flagship-04", kind: "flagship", title: "Flagship 04 (dummy)", outcome: "Dummy outcome: −00% support tickets", role: "Design systems", year: "2025" },
  { slug: "case-study-01", kind: "case-study", title: "Case study 01 (dummy)", outcome: "Dummy one-line outcome", role: "Lead design", year: "2025" },
  { slug: "case-study-02", kind: "case-study", title: "Case study 02 (dummy)", outcome: "Dummy one-line outcome", role: "UX", year: "2024" },
  { slug: "case-study-03", kind: "case-study", title: "Case study 03 (dummy)", outcome: "Dummy one-line outcome", role: "Design + code", year: "2024" },
  { slug: "research-01", kind: "research", title: "Research 01 (dummy)", outcome: "Dummy finding summary", role: "Research lead", year: "2025" },
  { slug: "research-02", kind: "research", title: "Research 02 (dummy)", outcome: "Dummy finding summary", role: "Interviews", year: "2024" },
  { slug: "research-03", kind: "research", title: "Research 03 (dummy)", outcome: "Dummy finding summary", role: "Usability tests", year: "2023" },
];

const bySlug = (slug: string) => works.find((w) => w.slug === slug)!;

/** Hero previews are their own entries, so they never repeat the 01 Flagship Work cards. */
export const heroProduct = bySlug("product-ui-01");
export const heroVisuals = {
  poster: bySlug("builderspace-branding"),
  fotoally: bySlug("fotoally-visuals"),
  audread: bySlug("audread-visuals"),
};
export const flagships = works.filter((w) => w.kind === "flagship" && w !== heroProduct);
export const studies = works.filter((w) => w.kind === "case-study" || w.kind === "research");

export const kindLabel: Record<WorkKind, string> = {
  flagship: "Flagship",
  visual: "Visual",
  "case-study": "Case study",
  research: "Research",
};

export const currentWork: { name: string; note: string }[] = [
  { name: "Builderspace", note: "Branding" },
  { name: "FotoAlly", note: "Founding Designer" },
  { name: "Audread", note: "UX/UI & Research" },
];

/** Experiments: swap each href for the real URL; status is optional. */
export const experiments: { name: string; href: string; status?: string }[] = [
  { name: "Stadium Viewer 3D", href: "https://talanta-stadium-viewer.vercel.app/", status: "Live" },
  { name: "Museum Visit 3D", href: "https://museum-of-kenya.vercel.app/", status: "Live" },
  { name: "Chat UI", href: "https://claude-chat-ui-sooty.vercel.app/", status: "Live" },
];

export const talks = [
  { title: "Beyond AI Slop", place: "Nairobi", year: "2026", href: "https://beyond-ai-slop.vercel.app/1" },
  { title: "Grok Bot for Designers", place: "Nairobi", year: "2026", href: "https://www.figma.com/slides/DDf7zLO6j73ARuBodeNKPC" },
  { title: "Master the Pen Tool", place: "Online", year: "2026", href: "https://designradio.eventparlour.com/e/M32QMV" },
];

/** Shared by the intro card, the footer, and the CV page. */
export const contact = {
  email: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
  cv: "/cv",
  instagram: "https://www.instagram.com/mohamed.bakuly/",
  twitter: "https://x.com/mohamedbakuly",
  linkedin: "https://www.linkedin.com/in/mohamed-bakuly-053b66199/",
  github: "https://github.com/MOHAMEDBAKULY",
};

/** Life & Photos slider: one photo at a time. */
export const photos = ["Running", "Hikes", "Giving Talks", "Talk Q&A", "Community 01", "Community 02"] as const;

export const books: { title: string; author: string; status: "Reading" | "Finished" }[] = [
  { title: "Book 01 (dummy)", author: "Author name", status: "Reading" },
  { title: "Book 02 (dummy)", author: "Author name", status: "Reading" },
  { title: "Book 03 (dummy)", author: "Author name", status: "Finished" },
  { title: "Book 04 (dummy)", author: "Author name", status: "Finished" },
  { title: "Book 05 (dummy)", author: "Author name", status: "Finished" },
  { title: "Book 06 (dummy)", author: "Author name", status: "Finished" },
  { title: "Book 07 (dummy)", author: "Author name", status: "Finished" },
  { title: "Book 08 (dummy)", author: "Author name", status: "Finished" },
  { title: "Book 09 (dummy)", author: "Author name", status: "Finished" },
];

export const liveProducts = ["FotoAlly (placeholder)", "Live product 02 (placeholder)", "Live product 03 (placeholder)"];
