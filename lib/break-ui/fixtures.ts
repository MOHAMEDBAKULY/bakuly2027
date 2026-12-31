import type { CaseStudy } from "@/lib/case-studies";
import type { Work } from "@/lib/content";
import type { Poster } from "@/lib/posters";
import type { SketchMark } from "@/lib/visitor-validate";
import { demoPortfolio } from "./demo";
import type { DataMode } from "./mode";
import type { Book, Photo, PortfolioData } from "./types";
import { visitorCountSamples } from "./visitor-counts";

export { visitorCountSamples };

const MISSING = "/break-ui/missing.webp";
const PANORAMA = "/case-studies/aws-pwani-2026/01-karibu-pwani-stage.webp";
const TALL = "/life/14-moringa-school.webp";

const LONG_EMAIL = "bartholomew.fitzgerald@northwind-industries-holdings.example.com";
const LONG_URL =
  "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved";

function clone<T>(value: T): T {
  return structuredClone(value);
}

function cloneStudy(study: CaseStudy): CaseStudy {
  return structuredClone(study);
}

function sketch(partial: Partial<SketchMark> & Pick<SketchMark, "id" | "name" | "message">): SketchMark {
  return {
    imageUrl: "/life/01-friends-gophercon.webp",
    createdAt: "2026-12-31T12:00:00.000Z",
    ...partial,
  };
}

function mutateStudy(study: CaseStudy, patch: Partial<CaseStudy>): CaseStudy {
  return { ...cloneStudy(study), ...patch };
}

function worstStudies(base: Record<string, CaseStudy>): Record<string, CaseStudy> {
  const next = clone(base);
  const mediavault = next["product-ui-01"];
  if (mediavault) {
    next["product-ui-01"] = mutateStudy(mediavault, {
      eyebrow: "Benachrichtigungseinstellungen",
      title: "Aleksandra Wiśniewska-Kowalczyk — Hospital & Patient Records Across Shared Family Phones",
      subtitle: undefined,
      description:
        "A phone vault for patients in Kenya. Twenty-one screens, seven flows, and a doctor link that needs no app. Line one\nLine two.",
      meta: [
        { label: "Role", value: "Senior Product Design Engineer, Platform Infrastructure" },
        { label: "Scope", value: "Mobile App · Doctor Web Share · Motion · Offline sync · Clinic import" },
        { label: "Flows", value: "" },
        { label: "Market", value: "Kenya (+254) · Uganda · Tanzania · Rwanda" },
      ],
      numbers: [
        { value: "1284", detail: "Screens across 7 core patient flows" },
        { value: "0", unit: "steps", detail: "To share records. Windows are 24h, 7d, 30d, or until you stop" },
        { value: "1", detail: "Apps for the doctor. The link is medivault.co.ke/s/…" },
        { value: "12345678.9", unit: "KES", detail: "Face ID auto-lock, with a log of every view" },
      ],
      hero: {
        ...mediavault.hero,
        kind: "image",
        src: MISSING,
        poster: MISSING,
        alt: "Missing MediVault motion prototype",
      },
      heroNote: "",
      externalLink: { label: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf", href: LONG_URL },
    });
  }
  const tijarah = next["fotoally-visuals"];
  if (tijarah) {
    next["fotoally-visuals"] = mutateStudy(tijarah, {
      title: "TijaraHub — Retail Trading Platform for East African desks that settle in shillings",
      subtitle: "   ",
      hero: {
        ...tijarah.hero,
        src: PANORAMA,
        width: 4000,
        height: 2000,
        alt: "Panorama used as a trading cover",
      },
    });
  }
  const loose = next["loose-cut"];
  if (loose) {
    next["loose-cut"] = mutateStudy(loose, {
      title: "نور الهدى عبد الرحمن — Loose Cut Podcast Brand",
      meta: loose.meta.map((item, i) => (i === 1 ? { ...item, value: "<script>alert(1)</script> &amp; **bold**" } : item)),
    });
  }
  const audit = next["audread-ux-audit"];
  if (audit) {
    next["audread-ux-audit"] = mutateStudy(audit, {
      title: "Đặng Thị Ngọc Hân — Audread UX/UI Audit on shared low-end phones",
      numbers: [
        { value: "0", detail: "Issues audited: 5 Critical, 9 Major, 4 Workaround, 3 Irritant, 3 Cosmetic" },
        { value: "1.89", unit: "GB", detail: "Peak RAM on one Sketchfab 3D model (1.35 GB still held after leaving)" },
        { value: "NaN", unit: "s", detail: "Cold start on a real Galaxy A15, with a 17.7 MB install size" },
        { value: "142%", unit: "wks", detail: "Phased roadmap from school validation to signed-off Figma handover" },
      ],
    });
  }
  return next;
}

function worstWorks(base: Work[]): Work[] {
  return base.map((work) => {
    if (work.slug === "loose-cut") {
      return {
        ...work,
        title: "Christopher Alexander Montgomery III — Loose Cut Podcast Brand Identity",
        outcome:
          "Podcast identity, guidelines, and merch for a weekly conversation show that records in Nairobi and publishes in English and Swahili.",
        role: "Senior Product Design Engineer, Platform Infrastructure",
        year: "2026–2027",
      };
    }
    if (work.slug === "patikana-farm") return { ...work, title: "Jo", role: "UX", year: "1" };
    if (work.slug === "synthetic-data") return { ...work, title: "王秀英", role: "品牌设计", year: "Nov 2026" };
    if (work.slug === "fitup") return { ...work, title: "🦊 Fox", role: "Design + build", year: "" };
    if (work.slug === "aws-pwani-2026") {
      return {
        ...work,
        title: "AWS Kenya 2026 Pwani Edition Community Day identity, schedule, and campaign",
        role: "Invitation expired 12 days ago",
        year: "Mombasa",
      };
    }
    if (work.slug === "kahawani") {
      return {
        ...work,
        title: "María José de la Cruz y Fernández — Kahawani Mombasa Coffee Brand",
        role: "Brand Identity Designer, Packaging & Signage",
      };
    }
    if (work.slug === "savannah-pay") return { ...work, title: "J", role: "Product Design" };
    if (work.slug === "fotoally-ux-audit") {
      return { ...work, title: "  Sam   Lee  — Fotoally UX/UI Audit", role: "UX/UI Audit" };
    }
    if (work.slug === "ecitizen-ux-audit") {
      return {
        ...work,
        title: "eCitizen Login / Notice of Marriage UX/UI Audit for the coastal registry desk",
        role: "UX/UI Audit",
      };
    }
    return work;
  });
}

function worstPosters(base: Poster[]): Poster[] {
  return base.map((poster, index) => {
    if (index === 0) {
      return {
        ...poster,
        title: "Paramètres de confidentialité et de sécurité",
        src: MISSING,
      };
    }
    if (index === 1) {
      return { ...poster, title: "Benachrichtigungseinstellungen" };
    }
    if (index === 2) {
      return { ...poster, title: "Untitled", src: PANORAMA, width: 4000, height: 2000 };
    }
    if (index === 3) {
      return { ...poster, title: "   " };
    }
    return poster;
  });
}

function hugeList<T>(base: T[], count: number, stamp: (item: T, index: number) => T): T[] {
  if (base.length === 0) return [];
  return Array.from({ length: count }, (_, index) => stamp(clone(base[index % base.length]), index));
}

function buildWorst(): PortfolioData {
  const data = clone(demoPortfolio);
  data.profile = {
    name: "Aleksandra Wiśniewska-Kowalczyk",
    positioning: "Senior Product Design Engineer, Platform Infrastructure",
    role: "Lead Designer @ Northwind Industries Holdings",
    email: LONG_EMAIL,
    city: "Dar es Salaam",
    bio: "4+ years designing and shipping products with AWS Kenya, PyCon Africa, RenderCon Kenya, Shariff Consultancy, and Audread. Also: <b>literal tags</b> &amp; a pasted note that keeps going so the reserved bio box has to decide whether to clip or grow.",
  };
  data.contact = {
    email: `mailto:${LONG_EMAIL}`,
    cv: "/cv",
    twitter: "https://x.com/thisisaverylongusernamethatisallowed",
    linkedin: LONG_URL,
  };
  data.currentWork = [
    { name: "Konstantin Oberhauser-Wettstein Studio", note: "Senior Product Design Engineer, Platform Infrastructure" },
    { name: "Jo", note: "UX" },
    { name: "Ólafur Darri Ólafsson", note: "" },
  ];
  data.experiments = [
    {
      name: "Stadium Viewer 3D for Talanta Sports City wayfinding",
      href: LONG_URL,
      status: "Invitation expired 12 days ago",
    },
    { name: "J", href: "https://example.org/", status: "Live" },
    { name: "Chat UI", href: "https://example.com/", status: undefined },
  ];
  data.talks = [
    {
      title: "Beyond AI Slop: designing interfaces that survive real names, real counts, and real inboxes",
      place: "Dar es Salaam",
      year: "2026",
      href: LONG_URL,
    },
    { title: "Jo", place: "Online", year: "1", href: "https://example.org/" },
    { title: "Master the Pen Tool", place: "Benachrichtigungseinstellungen", year: "2026", href: "https://example.com/" },
  ];
  data.brands = data.brands.map((brand, index) => {
    if (index === 0) return { name: "Client logo: purple circle with white atom symbol", logo: MISSING };
    if (index === 1) return { ...brand, name: "AWS User Groups Pwani Community Day Kenya" };
    return brand;
  });
  data.photos = data.photos.map((photo, index) => {
    if (index === 0) {
      return {
        ...photo,
        tag: "Paramètres de confidentialité et de sécurité",
        src: MISSING,
        alt: "Missing photo",
      };
    }
    if (index === 1) {
      return { ...photo, tag: "J", src: PANORAMA, width: 4000, height: 2000, position: "50% 50%" };
    }
    if (index === 2) {
      return { ...photo, tag: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC", src: TALL, width: 540, height: 960 };
    }
    return photo;
  });
  data.books = data.books.map((book, index) => {
    if (index === 0) {
      return {
        ...book,
        title: "The Problems of Philosophy and the Limits of Everyday Language",
        author: "Bertrand Russell",
        cover: MISSING,
      };
    }
    if (index === 1) {
      return { ...book, title: "Jo", author: "J", status: "Reading" };
    }
    if (index === 2) {
      return { ...book, title: "Grid Systems in Graphic Design", author: "Josef Müller-Brockmann", status: "Next" };
    }
    return book;
  });
  data.works = worstWorks(data.works);
  data.flagships = data.flagships.map((item) => data.works.find((work) => work.slug === item.slug) ?? item);
  data.studies = data.studies.map((item) => data.works.find((work) => work.slug === item.slug) ?? item);
  data.flagshipCovers = {
    ...data.flagshipCovers,
    "loose-cut": { ...data.flagshipCovers["loose-cut"], src: MISSING, alt: "Missing Loose Cut cover" },
    "aws-pwani-2026": {
      ...data.flagshipCovers["aws-pwani-2026"],
      src: TALL,
      width: 540,
      height: 960,
      alt: "Tall crop used as a flagship cover",
    },
  };
  data.studyCovers = {
    ...data.studyCovers,
    kahawani: { ...data.studyCovers.kahawani, src: MISSING, alt: "Missing Kahawani cover" },
  };
  data.showcases = {
    ...data.showcases,
    "product-ui-01": {
      ...data.showcases["product-ui-01"],
      title: "Hospital System for shared family phones in coastal clinics",
      image: { ...data.showcases["product-ui-01"].image, src: MISSING, alt: "Missing hospital showcase" },
    },
    "builderspace-branding": {
      ...data.showcases["builderspace-branding"],
      title: "Builderspace Magazine Year One — coastal edition",
    },
  };
  data.liveProducts = data.liveProducts.map((product, index) => {
    if (index === 0) {
      return {
        ...product,
        name: "FotoAlly marketplace for photographers and videographers across Kenya",
        caption:
          "Beta marketplace. Clients post a gig and get bids from vetted photographers and videographers across Kenya. A second sentence makes the reserved caption box wrap past three lines on a 320px card.",
        href: LONG_URL,
        image: { ...product.image, src: MISSING },
      };
    }
    if (index === 1) return { ...product, name: "Jo", caption: "Shop." };
    return product;
  });
  data.caseStudies = worstStudies(data.caseStudies);
  data.posters = worstPosters(data.posters);
  data.pyconAfricaPosters = worstPosters(data.pyconAfricaPosters);
  data.kitabuShots = data.kitabuShots.map((shot, index) => {
    if (index === 0) return { ...shot, title: "Home dashboard for Form 4 learners on shared phones", src: MISSING };
    if (index === 1) return { ...shot, title: "J" };
    return shot;
  });
  data.merchandise = data.merchandise.map((piece, index) => {
    if (index === 0) {
      return {
        ...piece,
        brand: "Christopher Alexander Montgomery III",
        title: "White puffer jacket with embroidered wordmark and interior pocket print",
        src: PANORAMA,
        width: 4000,
        height: 2000,
      };
    }
    if (index === 1) return { ...piece, brand: "Jo", title: "J" };
    return piece;
  });
  data.historicalPosters = data.historicalPosters.map((poster, index) =>
    index === 0 ? { ...poster, title: "Kabaka Mutesa II editorial poster, coastal edition", src: MISSING } : poster,
  );
  data.flareSlides = data.flareSlides.map((slide, index) =>
    index === 0 ? { ...slide, title: "Brand philosophy for a multi-market launch", src: MISSING } : slide,
  );
  data.veridianSlides = data.veridianSlides.map((slide, index) =>
    index === 0 ? { ...slide, title: "Harnessing global elements across packaging and signage" } : slide,
  );
  data.palplussViews = data.palplussViews.map((view, index) =>
    index === 0 ? { ...view, label: "Grid", alt: view.alt, src: MISSING } : view,
  );
  data.goals = [
    { label: "Hike every month in 2027, including Mount Kenya and Longonot", done: false },
    { label: "Design my own custom typeface", done: true },
    { label: "A trip to Lake Turkana", done: false },
    { label: "Benachrichtigungseinstellungen", done: false },
    { label: "Run a 5K under 20 minutes", done: true },
    { label: "Save 3 million KES", done: false },
  ];
  data.wishes = [
    "Redesign the Standard Chartered bank app for shared family phones",
    "Create my own font by July 2027",
    "Grow FotoAlly into a fully fledged startup across East Africa",
  ];
  data.currentlyBuilding = "Audread KCSE learning app for shared phones";
  data.palplussCampaign = {
    ...data.palplussCampaign,
    title: "Palpluss campaign poster for STK Push and B2C payouts",
    src: MISSING,
  };
  data.looseCutPosters = { ...data.looseCutPosters, title: "Loose Cut outdoor posters on a paved plaza" };
  data.avocado = { ...data.avocado, src: PANORAMA, width: 4000, height: 2000, title: "Avocado" };
  data.pineapple = { ...data.pineapple, src: TALL, width: 540, height: 960 };
  data.looseCutStage = {
    ...data.looseCutStage,
    title: "Loose Cut stage visual — THIS IS THE LOOSE CUT · Off Script",
    src: MISSING,
  };
  data.looseCutFlatlay = {
    ...data.looseCutFlatlay,
    title: "Loose Cut · Shufa Aliku flat-lay on a light desk",
  };
  data.cv = {
    ...data.cv,
    name: "Aleksandra Wiśniewska-Kowalczyk",
    titles: "Senior Product Design Engineer, Platform Infrastructure · Brand Designer · UX/UI Designer",
    city: "Dar es Salaam, Tanzania",
    email: LONG_EMAIL,
    phone: "+254 791 701 364",
    links: [
      { href: LONG_URL, text: "example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a" },
      { href: "https://example.com/in/a", text: "linkedin.com/in/a" },
      {
        href: "https://example.com/MOHAMEDBAKULY",
        text: "github.com/thisisaverylongusernamethatisallowed",
      },
    ],
    summary:
      "Designer with 4 years of experience in brand identity, event branding and UX/UI. I take brands from concept to execution across digital, print, merchandise and stage, and turn technical subjects into clear, engaging visuals. Experienced leading creative teams and working with stakeholders, printers and production partners to ship production-ready work. Pasted note: Line one\nLine two.",
    experience: data.cv.experience.map((entry, index) => {
      if (index === 0) {
        return {
          ...entry,
          role: "Senior Product Design Engineer, Platform Infrastructure",
          org: "Northwind Industries Holdings",
          period: "Sep 2026 – Present",
        };
      }
      if (index === 1) return { ...entry, role: "Jo", org: "J", period: undefined };
      if (index === 5) return { ...entry, period: undefined };
      return entry;
    }),
    references: [
      {
        name: "Christopher Alexander Montgomery III",
        role: "Regional Manager, ICT Authority",
        phone: "+254 722 643 509",
        email: LONG_EMAIL,
      },
      { name: "J", role: "Lead", phone: "+254 791 648 620", email: "a@b.co" },
      {
        name: "نور الهدى عبد الرحمن",
        role: "Director, Shariff Consultancy",
        phone: "+254 106 006 006",
        email: "ops@sub.department.region.example.co.uk",
      },
    ],
  };
  data.visitorCount = visitorCountSamples[5];
  data.visitorMarks = [
    sketch({
      id: "worst-1",
      name: "Aleksandra Wiśniewska",
      message: "Left a mark after the Nairobi meetup and the long walk back through town tonight.",
    }),
    sketch({
      id: "worst-2",
      name: "J",
      message: "Hi",
      imageUrl: MISSING,
    }),
    sketch({
      id: "worst-3",
      name: "🦊 Fox",
      message: "See https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
    }),
    sketch({
      id: "worst-4",
      name: "王秀英",
      message: "设计作品很清楚，谢谢。",
    }),
    sketch({
      id: "worst-5",
      name: "نور الهدى",
      message: "شكرًا على المعرض والصور من نيروبي.",
      imageUrl: PANORAMA,
    }),
  ];
  data.weather = {
    city: "Dar es Salaam Metropolitan Area",
    tempC: -12,
    condition: "Benachrichtigungseinstellungen",
    icon: "storm",
    windKmh: 1284,
    windDeg: 359,
    sunset: "18:30",
  };
  data.release = {
    title: "Release v12.345.6789-hotfix",
    repo: "northwind-industries-holdings-checkout-api",
    branch: "feature/q3-launch-docs-unresolved",
    commit: "9f8e7d6",
    scanFailure: "1284 high-severity issues",
  };
  return data;
}

function buildEmpty(): PortfolioData {
  const data = clone(demoPortfolio);
  data.brands = [];
  data.works = [];
  data.flagships = [];
  data.studies = [];
  data.currentWork = [];
  data.experiments = [];
  data.talks = [];
  data.photos = [];
  data.books = [];
  data.liveProducts = [];
  data.posters = [];
  data.pyconAfricaPosters = [];
  data.kitabuShots = [];
  data.merchandise = [];
  data.historicalPosters = [];
  data.flareSlides = [];
  data.veridianSlides = [];
  data.palplussViews = [];
  data.goals = [];
  data.wishes = [];
  data.currentlyBuilding = "";
  data.cv = {
    ...data.cv,
    experience: [],
    skills: [],
    education: [],
    otherExperience: [],
    languages: [],
    references: [],
    links: [],
  };
  data.visitorCount = 0;
  data.visitorMarks = [];
  data.caseStudies = Object.fromEntries(
    Object.entries(data.caseStudies).map(([slug, study]) => [
      slug,
      { ...study, sections: [], numbers: [], meta: [], heroNote: "", subtitle: undefined },
    ]),
  );
  return data;
}

function buildOne(): PortfolioData {
  const data = clone(demoPortfolio);
  data.brands = data.brands.slice(0, 1);
  data.flagships = data.flagships.slice(0, 1);
  data.studies = data.studies.slice(0, 1);
  data.works = [...data.flagships, ...data.studies];
  data.currentWork = data.currentWork.slice(0, 1);
  data.experiments = data.experiments.slice(0, 1);
  data.talks = data.talks.slice(0, 1);
  data.photos = data.photos.slice(0, 1);
  data.books = data.books.slice(0, 1);
  data.liveProducts = data.liveProducts.slice(0, 1);
  data.posters = data.posters.slice(0, 1);
  data.pyconAfricaPosters = data.pyconAfricaPosters.slice(0, 1);
  data.kitabuShots = data.kitabuShots.slice(0, 1);
  data.merchandise = data.merchandise.slice(0, 1);
  data.historicalPosters = data.historicalPosters.slice(0, 1);
  data.flareSlides = data.flareSlides.slice(0, 1);
  data.veridianSlides = data.veridianSlides.slice(0, 1);
  data.palplussViews = data.palplussViews.slice(0, 1);
  data.goals = data.goals.slice(0, 1);
  data.wishes = data.wishes.slice(0, 1);
  data.cv = {
    ...data.cv,
    experience: data.cv.experience.slice(0, 1),
    skills: data.cv.skills.slice(0, 1),
    education: data.cv.education.slice(0, 1),
    otherExperience: data.cv.otherExperience.slice(0, 1),
    languages: data.cv.languages.slice(0, 1),
    references: data.cv.references.slice(0, 1),
    links: data.cv.links.slice(0, 1),
  };
  data.visitorCount = 1;
  data.visitorMarks = [
    sketch({
      id: "one-1",
      name: "Jo",
      message: "One mark on the wall.",
    }),
  ];
  return data;
}

function buildHuge(): PortfolioData {
  const data = clone(demoPortfolio);
  data.flagships = hugeList(data.flagships, 48, (item, index) => ({
    ...item,
    slug: `${item.slug}-huge-${index}`,
    title: `${item.title} ${index + 1}`,
  }));
  data.studies = hugeList(data.studies, 120, (item, index) => ({
    ...item,
    slug: `${item.slug}-huge-${index}`,
    title: `${item.title} ${index + 1}`,
  }));
  data.works = [...data.flagships, ...data.studies];
  data.flagshipCovers = Object.fromEntries(
    data.flagships.map((item, index) => {
      const source = demoPortfolio.flagships[index % demoPortfolio.flagships.length];
      return [item.slug, demoPortfolio.flagshipCovers[source.slug]];
    }),
  );
  data.studyCovers = Object.fromEntries(
    data.studies.map((item, index) => {
      const source = demoPortfolio.studies[index % demoPortfolio.studies.length];
      return [item.slug, demoPortfolio.studyCovers[source.slug]];
    }),
  );
  data.photos = hugeList(data.photos, 240, (item: Photo, index) => ({
    ...item,
    src: item.src,
    tag: `${item.tag} ${index + 1}`,
    alt: `${item.alt} ${index + 1}`,
  }));
  data.books = hugeList(data.books, 96, (item: Book, index) => ({
    ...item,
    title: `${item.title} ${index + 1}`,
  }));
  data.posters = hugeList(data.posters, 1000, (item, index) => ({
    ...item,
    title: `${item.title} ${index + 1}`,
    src: item.src,
  }));
  data.pyconAfricaPosters = hugeList(data.pyconAfricaPosters, 48, (item, index) => ({
    ...item,
    title: `${item.title} ${index + 1}`,
  }));
  data.kitabuShots = hugeList(data.kitabuShots, 120, (item, index) => ({
    ...item,
    title: `${item.title} ${index + 1}`,
  }));
  data.merchandise = hugeList(data.merchandise, 120, (item, index) => ({
    ...item,
    title: `${item.title} ${index + 1}`,
  }));
  data.talks = hugeList(data.talks, 40, (item, index) => ({ ...item, title: `${item.title} ${index + 1}` }));
  data.experiments = hugeList(data.experiments, 24, (item, index) => ({ ...item, name: `${item.name} ${index + 1}` }));
  data.currentWork = hugeList(data.currentWork, 24, (item, index) => ({ ...item, name: `${item.name} ${index + 1}` }));
  data.liveProducts = hugeList(data.liveProducts, 24, (item, index) => ({ ...item, name: `${item.name} ${index + 1}` }));
  data.brands = hugeList(data.brands, 48, (item, index) => ({ ...item, name: `${item.name} ${index + 1}` }));
  data.visitorCount = visitorCountSamples[4];
  data.visitorMarks = hugeList(
    [
      sketch({ id: "huge-0", name: "Visitor", message: "A saved mark from the wall." }),
    ],
    1000,
    (item, index) => ({
      ...item,
      id: `huge-${index}`,
      name: `Visitor ${index + 1}`,
      message: `Saved mark ${index + 1} from the visitor wall.`,
    }),
  );
  data.cv = {
    ...data.cv,
    experience: hugeList(data.cv.experience, 40, (item, index) => ({
      ...item,
      role: `${item.role} ${index + 1}`,
      org: `${item.org} ${index + 1}`,
    })),
  };
  return data;
}

const worstPortfolio = buildWorst();
const emptyPortfolio = buildEmpty();
const onePortfolio = buildOne();
const hugePortfolio = buildHuge();

export function portfolioFor(mode: DataMode): PortfolioData {
  if (mode === "worst") return worstPortfolio;
  if (mode === "empty") return emptyPortfolio;
  if (mode === "one") return onePortfolio;
  if (mode === "huge") return hugePortfolio;
  return demoPortfolio;
}
