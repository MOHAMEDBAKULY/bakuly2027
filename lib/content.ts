type WorkKind = "flagship" | "visual" | "case-study" | "research";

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
  // Brand names not supplied with these two logos; labels describe the mark instead of guessing.
  { name: "Client logo: purple circle with white atom symbol", logo: "/logos/client-logo-react-atom.webp" },
  { name: "Client logo: light node cross on dark square", logo: "/logos/client-logo-node-cross.webp" },
];

export const works: Work[] = [
  { slug: "product-ui-01", kind: "flagship", title: "Product UI 01 (dummy)", outcome: "Dummy outcome: shipped end-to-end product UI", role: "Product design", year: "2026" },
  { slug: "builderspace-branding", kind: "visual", title: "Builderspace", outcome: "Dummy: identity, posters and event system", role: "Branding", year: "2026" },
  { slug: "fotoally-visuals", kind: "visual", title: "FotoAlly", outcome: "Dummy: launch visuals and app shots", role: "Founding Designer", year: "2026" },
  { slug: "audread-visuals", kind: "visual", title: "Audread", outcome: "Dummy: listening-first reading UI", role: "Design + build", year: "2025" },
  { slug: "kahawani", kind: "case-study", title: "Kahawani — Mombasa Coffee Brand", outcome: "Coastal coffee identity: emblems, packaging, signage, menu, and merch", role: "Brand Identity", year: "Mombasa" },
  { slug: "savannah-pay", kind: "case-study", title: "Savannah Pay — Mobile Money & Credit", outcome: "Kenyan mobile wallet for payments, micro-loans, and budgeting", role: "Product Design", year: "Kenya" },
  { slug: "myoneapp-redesign", kind: "case-study", title: "MyOneApp (M-PESA) Redesign", outcome: "Home redesigned after a 22-pin audit: swipeable wallet cards, Frequents under the balance, 1-tap Repeat", role: "Product Redesign", year: "M-PESA" },
  { slug: "audread-ux-audit", kind: "research", title: "Audread UX/UI Audit", outcome: "24 issues across 140 phone screenshots · 1.89 GB RAM peak · 13-week redesign roadmap", role: "UX/UI Audit", year: "Nov 2026" },
  { slug: "ecitizen-ux-audit", kind: "research", title: "eCitizen Login / Notice of Marriage UX/UI Audit", outcome: "16 findings across 6 pre-form screens · redesigned from 6 steps down to 3", role: "UX/UI Audit", year: "Dec 2026" },
  { slug: "fotoally-ux-audit", kind: "research", title: "Fotoally UX/UI Audit", outcome: "27 findings (4 P0, 15 P1, 8 P2) across 323 frames · M-PESA STK & handoff readiness", role: "UX/UI Audit", year: "Nov 2026" },
  { slug: "mpesa-ux-audit", kind: "research", title: "MyOneApp (M-PESA) UX/UI Audit", outcome: "18 findings (7 Major, Accessibility grade D) from 52 adb dumps & 42 phone screenshots", role: "UX/UI Audit", year: "Nov 2026" },
  { slug: "loose-cut", kind: "flagship", title: "Loose Cut Podcast Brand", outcome: "Podcast identity, guidelines, and merch", role: "Brand Identity Designer", year: "2026" },
  { slug: "patikana-farm", kind: "flagship", title: "Patikana Farm App", outcome: "Farm-to-shop marketplace with M-Pesa escrow", role: "Lead Product Designer", year: "2026" },
  { slug: "synthetic-data", kind: "flagship", title: "Synthetic Data AI Platform", outcome: "Enterprise console for licensed and custom training data", role: "Lead Product Designer", year: "2026" },
  { slug: "fitup", kind: "flagship", title: "FitUp Gym App", outcome: "Adaptive training, Sunday meal prep, and calorie logging", role: "Lead Product Designer", year: "2026" },
  { slug: "aws-pwani-2026", kind: "flagship", title: "AWS Kenya 2026 Pwani Edition", outcome: "Community Day identity, schedule, and campaign", role: "Brand Designer", year: "2026" },
  { slug: "pycon-africa-2026", kind: "flagship", title: "PyCon Africa 2026", outcome: "Kampala campaign, tickets, badges, and keynotes", role: "Brand Designer", year: "2026" },
];

const bySlug = (slug: string) => works.find((w) => w.slug === slug)!;

/** Hero previews are their own entries, so they never repeat the 01 Flagship Work cards. */
type Showcase = {
  title: string;
  category: string;
  scope: string;
  image: { src: string; alt: string; width: number; height: number; background: string };
};

/** Hero showcase projects. Case-study pages use these titles and the real hero artwork. */
export const showcases: Record<string, Showcase> = {
  "product-ui-01": {
    title: "Hospital System",
    category: "Product UI",
    scope: "Health records",
    image: {
      src: "/hero/product-ui-showcase.webp",
      alt: "Three mobile health records screens for records home, lab result, and sharing and access",
      width: 1440,
      height: 1005,
      background: "#e9eaee",
    },
  },
  "builderspace-branding": {
    title: "Builderspace Magazine",
    category: "Editorial",
    scope: "Magazine",
    image: {
      src: "/hero/builderspace-year-one.webp",
      alt: "Builders Space Year One magazine cover",
      width: 1000,
      height: 1415,
      background: "#f5c208",
    },
  },
  "fotoally-visuals": {
    title: "Tijarah Hub",
    category: "Product UI",
    scope: "Trading dashboard",
    image: {
      src: "/hero/tijarahub-wallet.webp",
      alt: "TijaraHub Wallet trading dashboard UI",
      width: 1600,
      height: 1301,
      background: "#0a0a0a",
    },
  },
  "audread-visuals": {
    title: "Audread",
    category: "Brand",
    scope: "App icons",
    image: {
      src: "/hero/audread-icons.webp",
      alt: "Six Audread mascot app icon variants",
      width: 960,
      height: 960,
      background: "#f4f5f7",
    },
  },
};

export const showcaseOrder = ["product-ui-01", "builderspace-branding", "fotoally-visuals", "audread-visuals"];

export const heroProduct = bySlug("product-ui-01");
export const heroVisuals = {
  poster: bySlug("builderspace-branding"),
  fotoally: bySlug("fotoally-visuals"),
  audread: bySlug("audread-visuals"),
};
/** Flagship order on the Work grid. The dashboard hero bento stays on showcaseOrder. */
const flagshipLead = ["loose-cut", "patikana-farm", "synthetic-data", "fitup", "aws-pwani-2026", "pycon-africa-2026"];
export const flagships = [
  ...flagshipLead.map(bySlug),
  ...works.filter((w) => w.kind === "flagship" && w !== heroProduct && !flagshipLead.includes(w.slug)),
];

export type FlagshipCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
  background: string;
};

/** Square lockup. The flagship cell is square on a phone and near 4:3 on desktop, so the image is contained on its own red. */
export const flagshipCovers: Record<string, FlagshipCover> = {
  "loose-cut": {
    src: "/case-studies/loose-cut/01-hero-mic.webp",
    alt: "Loose Cut mic lockup. A black condenser microphone between the words Loose and Cut on Splice Red.",
    width: 5336,
    height: 5336,
    background: "#F0212B",
  },
  "patikana-farm": {
    src: "/case-studies/patikana-farm/01-onboarding-story.webp",
    alt: "Patikana Farm onboarding. Three phones: the splash, a harvest story, and a verified farmer.",
    width: 3200,
    height: 2120,
    background: "#E6E7E3",
  },
  "synthetic-data": {
    src: "/case-studies/synthetic-data/01-onboarding.webp",
    alt: "Synthetic Data onboarding. An orange dithered CRT beside the step-3 modality picker.",
    width: 2880,
    height: 2000,
    background: "#F6F6F7",
  },
  fitup: {
    src: "/case-studies/fitup/01-cover-overview.webp",
    alt: "FitUp cover. Training, meals and calories in one plan, across welcome, home, and cooking mode.",
    width: 3840,
    height: 2160,
    background: "#0A0A0A",
  },
  "aws-pwani-2026": {
    src: "/case-studies/aws-pwani-2026/01-karibu-pwani-stage.webp",
    alt: "Karibu Pwani welcome stage. AWS Community Day Kenya, Pwani Edition, Saturday 4th July 2026.",
    width: 4000,
    height: 2000,
    background: "#09051C",
  },
  "pycon-africa-2026": {
    src: "/case-studies/pycon-africa-2026/01-countdown-12-days.webp",
    alt: "PyCon Africa 2026 countdown. 12 days to go, Kampala, 7–11 October, Speke Resort Munyonyo.",
    width: 1024,
    height: 1024,
    background: "#EEB573",
  },
};
export const researchOrder = [
  "audread-ux-audit",
  "ecitizen-ux-audit",
  "fotoally-ux-audit",
  "mpesa-ux-audit",
];

export const studyCovers: Record<string, FlagshipCover> = {
  "savannah-pay": {
    src: "/case-studies/savannah-pay/00-thumbnail-signup-home-16x9.webp",
    alt: "Savannah Pay sign-up and home board: phone code verification with deferred ID check, 4-digit PIN, and home dashboard",
    width: 1280,
    height: 720,
    background: "#EDEDF0",
  },
  kahawani: {
    src: "/case-studies/kahawani/03-storefront-signage.webp",
    alt: "Kahawani storefront sign with the K rosette medallion, wordmark, and tagline above a terracotta awning",
    width: 1400,
    height: 933,
    background: "#FFF1D6",
  },
  "myoneapp-redesign": {
    src: "/case-studies/myoneapp-redesign/00-cover.webp",
    alt: "Redesigned MyOneApp home with dark M-PESA and Airtime wallet cards above Frequents and Do it again",
    width: 1600,
    height: 900,
    background: "#EBEBEB",
  },
  "audread-ux-audit": {
    src: "/research/audread/01-cover.webp",
    alt: "Audread UX/UI Audit cover slide",
    width: 1600,
    height: 900,
    background: "#0B0E17",
  },
  "ecitizen-ux-audit": {
    src: "/research/ecitizen/01-cover.webp",
    alt: "eCitizen notice of marriage UX/UI audit cover slide",
    width: 1600,
    height: 900,
    background: "#0B0547",
  },
  "fotoally-ux-audit": {
    src: "/research/fotoally/01-cover.webp",
    alt: "Fotoally UX/UI Audit cover slide",
    width: 1600,
    height: 900,
    background: "#FFFFFF",
  },
  "mpesa-ux-audit": {
    src: "/research/mpesa/01-cover.webp",
    alt: "MyOneApp M-PESA UX/UI Audit cover slide",
    width: 1600,
    height: 900,
    background: "#050505",
  },
};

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

/** Life & Photos slider: one photo at a time. object-position keeps faces in the 4:3 / fill crop. */
export const photos: { src: string; alt: string; tag: string; width: number; height: number; position: string }[] = [
  { src: "/life/03-devfest-nairobi-2025.webp", alt: "DevFest Nairobi 2025 photo frame", tag: "DevFest Nairobi Frame", width: 720, height: 960, position: "50% 28%" },
  { src: "/life/02-tech-meetup-trio.webp", alt: "Three friends at a tech meetup", tag: "Tech Meetup Trio", width: 720, height: 960, position: "50% 16%" },
  { src: "/life/04-gdg-nairobi-friends.webp", alt: "Friends at GDG Nairobi", tag: "GDG Nairobi Friends", width: 723, height: 960, position: "50% 26%" },
  { src: "/life/05-eid-traditional.webp", alt: "Eid gathering in traditional dress", tag: "Eid Celebration Day", width: 720, height: 960, position: "50% 20%" },
  { src: "/life/06-build-with-ai-cafe.webp", alt: "Build with AI meetup at a cafe", tag: "Build With AI", width: 960, height: 640, position: "48% 42%" },
  { src: "/life/07-morning-run.webp", alt: "Morning run selfie", tag: "Morning Run Club", width: 720, height: 960, position: "50% 64%" },
  { src: "/life/08-mt-longonot-crater.webp", alt: "Group at Mt Longonot crater", tag: "Mt Longonot Hike", width: 720, height: 480, position: "22% 38%" },
  { src: "/life/09-tailscale-meetup-nairobi.webp", alt: "Tailscale meetup Nairobi", tag: "Tailscale Nairobi Meetup", width: 720, height: 960, position: "50% 18%" },
  { src: "/life/10-community-panel.webp", alt: "Community panel discussion", tag: "Tech Community Panel", width: 960, height: 539, position: "50% 38%" },
  { src: "/life/11-blockchain-centre-talk.webp", alt: "Talk at Blockchain Centre", tag: "Blockchain Centre Talk", width: 960, height: 640, position: "32% 42%" },
  { src: "/life/12-nairobi-community-selfie.webp", alt: "Nairobi community selfie", tag: "Nairobi Community Selfie", width: 960, height: 720, position: "50% 42%" },
  { src: "/life/13-devfest-nairobi-wall.webp", alt: "DevFest Nairobi sponsor wall", tag: "DevFest Photo Wall", width: 960, height: 640, position: "36% 55%" },
  { src: "/life/14-moringa-school.webp", alt: "Visit to Moringa School", tag: "Moringa School Visit", width: 540, height: 960, position: "50% 28%" },
  { src: "/life/15-ux-ui-audit-talk.webp", alt: "UX/UI audit workshop talk", tag: "UX Audit Session", width: 960, height: 762, position: "82% 48%" },
  { src: "/life/16-football-huddle.webp", alt: "Football huddle on the pitch", tag: "Weekend Football Huddle", width: 720, height: 960, position: "50% 64%" },
  { src: "/life/17-pycon-africa-staff.webp", alt: "PyCon Africa staff", tag: "PyCon Africa Crew", width: 720, height: 960, position: "50% 26%" },
  { src: "/life/18-community-steps.webp", alt: "Community group on the steps", tag: "Community Group Steps", width: 720, height: 960, position: "50% 40%" },
  { src: "/life/19-pycon-africa-kampala-2026.webp", alt: "PyCon Africa Kampala 2026 group", tag: "PyCon Africa Kampala", width: 640, height: 960, position: "50% 50%" },
  { src: "/life/01-friends-gophercon.webp", alt: "Friends at GopherCon", tag: "GopherCon Friends Hangout", width: 960, height: 720, position: "50% 32%" },
  { src: "/life/20-aws-community-day-pwani-2026.webp", alt: "AWS Community Day Kenya Pwani 2026", tag: "AWS Pwani Community", width: 960, height: 910, position: "50% 26%" },
];

export const books: {
  title: string;
  author: string;
  status: "Reading" | "Next" | "Finished";
  cover: string;
  width: number;
  height: number;
}[] = [
  { title: "The Problems of Philosophy", author: "Bertrand Russell", status: "Reading", cover: "/books/01-problems-of-philosophy.webp", width: 113, height: 160 },
  { title: "Developing Talent in Young People", author: "Benjamin S. Bloom", status: "Reading", cover: "/books/02-developing-talent.webp", width: 101, height: 160 },
  { title: "Don't Make Me Think, Revisited", author: "Steve Krug", status: "Reading", cover: "/books/03-dont-make-me-think.webp", width: 114, height: 160 },
  { title: "Grid Systems in Graphic Design", author: "Josef Müller-Brockmann", status: "Next", cover: "/books/04-grid-systems.webp", width: 116, height: 160 },
  { title: "The Mysteries of the Human Soul", author: "Imam Ghazali", status: "Next", cover: "/books/05-mysteries-of-the-human-soul.webp", width: 122, height: 160 },
  { title: "Book of Ideas", author: "Radim Malinic", status: "Finished", cover: "/books/06-book-of-ideas.webp", width: 122, height: 160 },
];

export const liveProducts = [
  {
    name: "FotoAlly",
    href: "https://fotoally.com/",
    caption: "Beta marketplace. Clients post a gig and get bids from vetted photographers and videographers across Kenya.",
    image: { src: "/built-interactive/01-fotoally.webp", alt: "FotoAlly homepage. Hire top-tier photographers and videographers.", width: 2880, height: 1800 },
  },
  {
    name: "Tropical Heat",
    href: "https://tropical-heat-website-mocha.vercel.app/",
    caption: "Product site and shop for Tropical Heat Pure Ground Garam Masala, in a 100g shaker can.",
    image: { src: "/built-interactive/02-tropical-heat.webp", alt: "Tropical Heat homepage. Feel the heat, Pure Ground Garam Masala.", width: 2880, height: 1800 },
  },
  {
    name: "Sahani",
    href: "https://sahani-ke.vercel.app/en",
    caption: "Digital travel atlas of East Africa and beyond, by Maryam Rashid.",
    image: { src: "/built-interactive/03-sahani.webp", alt: "Sahani homepage. A digital atlas of East Africa and beyond.", width: 2880, height: 1800 },
  },
] as const;
