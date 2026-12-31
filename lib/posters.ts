import { CONTENT_LIMITS } from "./content-limits";

export const posterLimits = CONTENT_LIMITS;

export type Poster = {
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  /** Tag placement inside the poster, picked to sit in each artwork's empty space. */
  tagClass: string;
  /** Campaign used only to keep similar posters from sitting next to each other. */
  campaign: string;
};

const tl = "left-[3.5%] top-[3%] py-1 leading-4";
const tr = "right-[3.5%] top-[3%] py-1 leading-4";
const bl = "left-[3.5%] bottom-[3%] py-1 leading-4";
const br = "right-[3.5%] bottom-[3%] py-1 leading-4";
const veridianTag = "left-[3.5%] bottom-[8.5%] py-1 leading-4";
const pyconTag = "left-[3.5%] top-[12%] py-1 leading-4";
const awsTop = "left-1/2 top-[3%] -translate-x-1/2 py-1 leading-4";

/** Real poster artwork; PyCon alt text reused from its case study. */
const catalog: Poster[] = [
  {
    src: "/case-studies/pycon-africa-2026/15-coming-to-kampala-poster.webp",
    width: 1200,
    height: 1600,
    title: "PyCon Africa 2026",
    alt: "PyCon Africa is coming to Kampala. Speke Resort Munyonyo, October 7–11, 2026.",
    tagClass: "left-1/2 top-[6.9%] max-w-[58%] -translate-x-1/2 -translate-y-1/2 py-1 leading-4",
    campaign: "pycon",
  },
  {
    src: "/posters/kabaka-mutesa-ii-3x4.webp",
    width: 1600,
    height: 2133,
    title: "Kabaka Mutesa II",
    alt: "Kabaka Mutesa II editorial poster. A bronze statue of the young Kabaka seated on a carved throne, between the words Kabaka and Mutesa II on a dark espresso background.",
    tagClass: "right-[3.5%] top-[16%] py-0.5 leading-4",
    campaign: "kabaka",
  },
  {
    src: "/posters/kabaka-mutesa-ii-split-3x4.webp",
    width: 1600,
    height: 2133,
    title: "Kabaka Mutesa II · II",
    alt: "Kabaka Mutesa II editorial split poster. The bronze statue sits to the right, with KAB at the top right and AKA at the bottom left on a dark espresso background.",
    tagClass: "left-[3.5%] top-[1.4%] py-1 leading-4",
    campaign: "kabaka",
  },
  {
    src: "/posters/menelik-ii-3x4.webp",
    width: 1600,
    height: 2133,
    title: "Menelik II",
    alt: "Menelik II editorial poster. A bronze statue of Emperor Menelik II seated on a throne, holding a staff, on a cobalt blue background of concentric ripples.",
    tagClass: "left-1/2 top-[10.5%] -translate-x-1/2 -translate-y-1/2 py-1 leading-4",
    campaign: "menelik",
  },
  {
    src: "/posters/veridian-expert-hands.webp",
    width: 768,
    height: 1024,
    title: "Veridian · Expert Hands",
    alt: "Veridian Axis poster. A technician in a navy hard hat holds a vintage suitcase, with the headline Expert hands installing your bright future.",
    tagClass: veridianTag,
    campaign: "veridian",
  },
  {
    src: "/posters/veridian-real-people.webp",
    width: 768,
    height: 1024,
    title: "Veridian · Real People",
    alt: "Veridian Axis poster. A welder in goggles and gloves works a torch, with the headline Real people bringing you cleaner power.",
    tagClass: veridianTag,
    campaign: "veridian",
  },
  {
    src: "/posters/veridian-constant-power.webp",
    width: 768,
    height: 1024,
    title: "Veridian · Constant Power",
    alt: "Veridian Axis poster. A star-shaped collage of hydro, wind, solar, and industrial energy, with the headline Constant Power Through Elemental Mastery.",
    tagClass: veridianTag,
    campaign: "veridian",
  },
  {
    src: "/posters/veridian-service-history.webp",
    width: 768,
    height: 1024,
    title: "Veridian · Service History",
    alt: "Veridian Axis poster. A smiling technician in a blue hard hat holds a tablet and stylus, with the headline Your service history at our fingertips.",
    tagClass: veridianTag,
    campaign: "veridian",
  },
  {
    src: "/posters/veridian-natural-sunlight.webp",
    width: 768,
    height: 1024,
    title: "Veridian · Natural Sunlight",
    alt: "Veridian Axis poster. A dark house with a full rooftop solar array, with the headline Natural sunlight running your daily life.",
    tagClass: veridianTag,
    campaign: "veridian",
  },
  {
    src: "/posters/veridian-sustaining-communities.webp",
    width: 768,
    height: 1024,
    title: "Veridian · Communities",
    alt: "Veridian Axis poster. Three wind turbines over green fields at dusk, with the headline Sustaining communities with every single turn.",
    tagClass: veridianTag,
    campaign: "veridian",
  },
  {
    src: "/posters/malaria-plasmodium.webp",
    width: 1200,
    height: 1600,
    title: "Malaria",
    alt: "Typographic poster on dark green. Malaria, 1880, Plasmodium parasite, infected female Anopheles mosquitoes, high severe chills.",
    tagClass: "left-[3.5%] top-[3%] py-1 leading-4",
    campaign: "epidemic",
  },
  {
    src: "/posters/smallpox-variola.webp",
    width: 1200,
    height: 1600,
    title: "Smallpox",
    alt: "Typographic poster on purple. Smallpox, Variola virus, 1796, WHO, permanent scars, India.",
    tagClass: "right-[3.5%] top-[28%] py-1 leading-4",
    campaign: "epidemic",
  },
  {
    src: "/posters/bubonic-plague.webp",
    width: 1200,
    height: 1600,
    title: "Bubonic Plague",
    alt: "Typographic poster on brown. Bubonic plague, Yersinia pestis, swollen lymph nodes, 60 percent.",
    tagClass: "right-[3.5%] top-[0.6%] py-1 leading-4",
    campaign: "epidemic",
  },
  {
    src: "/posters/flare-you-will-notice.webp",
    width: 819,
    height: 1024,
    title: "FLARE · You Will Notice",
    alt: "FLARE poster. Split close-up of two faces, with the headline You will Notice THE DAY IT HAPPENS and Renewal Noir bottles.",
    tagClass: "left-[3.5%] top-[3%] py-1 leading-4",
    campaign: "flare",
  },
  {
    src: "/posters/flare-whole-story.webp",
    width: 655,
    height: 819,
    title: "FLARE · The Whole Story",
    alt: "FLARE poster. A Renewal Noir pump bottle with callouts for Bond Builder, Oil Skin, UV-light Skin Protection, and Skin restoration. Headline: The whole Story IN ONE FRAME.",
    tagClass: tl,
    campaign: "flare",
  },
  {
    src: "/posters/flare-contrast-is-not-a-conflict.webp",
    width: 819,
    height: 1024,
    title: "FLARE · Contrast",
    alt: "FLARE poster. A portrait with vitiligo, with the headline Contrast Is NOT A CONFLICT and the line Two tones. One skin.",
    tagClass: "left-[3.5%] top-[3%] py-1 leading-4",
    campaign: "flare",
  },
  {
    src: "/posters/flare-between-you-and-your-mirror.webp",
    width: 819,
    height: 1024,
    title: "FLARE · Your Mirror",
    alt: "FLARE poster. A smiling woman with cream on her face holds a Renewal Noir bottle, with the headline Between You and YOUR MIRROR.",
    tagClass: tl,
    campaign: "flare",
  },
  {
    src: "/posters/flare-arranged-down.webp",
    width: 819,
    height: 1024,
    title: "FLARE · Arranged Down",
    alt: "FLARE poster. Three Renewal Noir products with benefit callouts, with the headline Arranged Down TO THE LAST LAYER.",
    tagClass: tl,
    campaign: "flare",
  },
  {
    src: "/posters/flare-distance-flatters.webp",
    width: 655,
    height: 819,
    title: "FLARE · Distance Flatters",
    alt: "FLARE poster. A close-up portrait with braids and red lipstick, with the headline Distance Flatters THIS DOES NOT NEED IT.",
    tagClass: tl,
    campaign: "flare",
  },
  {
    src: "/posters/flare-grown-not-made.webp",
    width: 819,
    height: 1024,
    title: "FLARE · Grown, Not Made",
    alt: "FLARE poster. A close-up portrait with flowers in the hair, with the headline Grown Not Made THE DIFFERENCE SHOWS.",
    tagClass: tl,
    campaign: "flare",
  },
  {
    src: "/posters/flare-the-first-one.webp",
    width: 819,
    height: 1024,
    title: "FLARE · The First One",
    alt: "FLARE poster. A Renewal Noir pump bottle on mossy rocks, with the headline The first One TO NOTICE WAS YOU.",
    tagClass: tl,
    campaign: "flare",
  },
  {
    src: "/posters/loose-cut-mclaren.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · McLaren",
    alt: "Loose Cut poster. A person in a black McLaren Formula 1 Team jacket sits against a bright pink background, with the LC mark and a Loose Cut stamp.",
    tagClass: br,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-headphones-smile.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · Headphones",
    alt: "Loose Cut poster. A smiling person with curly hair holds beige over-ear headphones against a white background.",
    tagClass: bl,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-this-out.webp",
    width: 1120,
    height: 1600,
    title: "Loose Cut · This Out",
    alt: "Loose Cut poster. A seated person in a patterned headscarf against red, with the lines They Edited, THIS OUT, and We Didn't.",
    tagClass: tr,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-press-play.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · Press Play",
    alt: "Loose Cut poster. A smiling person in a red puffer jacket holds black headphones, with the headline PRESS PLAY ON THE UNCUT TRUTH.",
    tagClass: tr,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-unfiltered.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · Unfiltered",
    alt: "Loose Cut poster. A person in a leather jacket steps onto speakers, with the words UNFILTERED, UNCUT, UNMUTED in red.",
    tagClass: "right-[28%] top-[3%] py-1 leading-4",
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-boombox.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · Boombox",
    alt: "Loose Cut poster. A person in sunglasses and a white headwrap leans on a silver boombox against a black background.",
    tagClass: tr,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-mic.webp",
    width: 724,
    height: 1024,
    title: "Loose Cut · Mic",
    alt: "Loose Cut poster. Stacked red LC marks on pink, a studio microphone, and the line Where the unfinished becomes the story.",
    tagClass: tr,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-say-everything.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · Say Everything",
    alt: "Loose Cut poster. A person with bleached hair and headphones holds a lollipop against pink, with the headline SAY LESS? NAH. SAY EVERYTHING.",
    tagClass: br,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-cameras-stop.webp",
    width: 716,
    height: 1024,
    title: "Loose Cut · Cameras Stop",
    alt: "Loose Cut poster. A person in a hoodie lifts silver headphones inside a red LC frame, with the headline THE REAL CONVERSATION STARTS WHEN THE CAMERAS STOP.",
    tagClass: tl,
    campaign: "loose-cut",
  },
  {
    src: "/posters/loose-cut-shufa-aliku.webp",
    width: 724,
    height: 1024,
    title: "Loose Cut · Shufa Aliku",
    alt: "Loose Cut poster. Shufa Aliku leans on a silver boombox against black, with the name Shufa Aliku in large white type.",
    tagClass: br,
    campaign: "loose-cut",
  },
  {
    src: "/posters/pycon-oreilly-membership.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · O'Reilly",
    alt: "PyCon Africa 2026 square poster. Your PyCon Africa 2026 ticket now comes with a free 30-day O'Reilly membership, with three O'Reilly Python books.",
    tagClass: "right-[3.5%] top-[38%] py-1 leading-4",
    campaign: "pycon",
  },
  {
    src: "/posters/pycon-chris-orwa.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · Chris Orwa",
    alt: "PyCon Africa 2026 square keynote poster for Chris Orwa, Data Scientist and AI Leader, speaking 7th October 2026 in Kampala.",
    tagClass: pyconTag,
    campaign: "pycon",
  },
  {
    src: "/posters/pycon-bulk-tickets.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · Bulk Tickets",
    alt: "PyCon Africa 2026 square poster. Bulk tickets are here: five or more people, every ticket drops to $54 from $79.",
    tagClass: "left-[36%] top-[35.5%] py-1 leading-4",
    campaign: "pycon",
  },
  {
    src: "/posters/pycon-30-days.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · 30 Days",
    alt: "PyCon Africa 2026 square countdown poster. Are you ready? 30 days to go until Africa's Python community comes together.",
    tagClass: pyconTag,
    campaign: "pycon",
  },
  {
    src: "/posters/pycon-guido.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · Guido",
    alt: "PyCon Africa 2026 square closing keynote poster for Guido van Rossum, The Evolution of Python: Lessons from Its Creator, 11th October 2026.",
    tagClass: "right-[3.5%] top-[12%] py-1 leading-4",
    campaign: "pycon",
  },
  {
    src: "/posters/pycon-john-kimani.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · John Kimani",
    alt: "PyCon Africa 2026 square keynote poster for John Kimani, Building the agentic future with Google Antigravity, 9th October 2026.",
    tagClass: pyconTag,
    campaign: "pycon",
  },
  {
    src: "/posters/pycon-14-days.webp",
    width: 1024,
    height: 1024,
    title: "PyCon · 14 Days",
    alt: "PyCon Africa 2026 square countdown poster. Are you ready? 14 days to go until Africa's Python community comes together.",
    tagClass: pyconTag,
    campaign: "pycon",
  },
  {
    src: "/posters/palpluss-skip-daraja-icons.webp",
    width: 768,
    height: 1024,
    title: "PalPluss · Skip Daraja",
    alt: "PalPluss poster. SKIP DARAJA START SHIPPING, with a phone mockup and icons for response time, integration time, uptime, and free tokens.",
    tagClass: "left-[3.5%] top-[38%] py-1 leading-4",
    campaign: "palpluss",
  },
  {
    src: "/posters/palpluss-skip-daraja-pills.webp",
    width: 768,
    height: 1024,
    title: "PalPluss · Payments",
    alt: "PalPluss poster. Skip Daraja Start shipping, with a phone mockup and pills for 5 min integration time, 200ms response time, and 99% uptime.",
    tagClass: "right-[3.5%] top-[18%] py-1 leading-4",
    campaign: "palpluss",
  },
  {
    src: "/posters/builders-space-why-exists.webp",
    width: 1131,
    height: 1600,
    title: "Builders Space · Why",
    alt: "Builders Space Issue 01 poster. WHY BUILDERS SPACE EXISTS, The Developer-to-Builder Gap, essay by Alex Muturi, June 2026.",
    tagClass: "right-[3.5%] bottom-[3%] py-1 leading-4",
    campaign: "builders-space",
  },
  {
    src: "/posters/builders-space-open-mic.webp",
    width: 723,
    height: 1024,
    title: "Builders Space · Open Mic",
    alt: "Builders Space Issue 01 Open Mic poster. Nested teal play triangles on navy, with the caption Open Mic Night, first Open Mic 1 August 2026.",
    tagClass: "left-[3.5%] top-[8%] py-1 leading-4",
    campaign: "builders-space",
  },
  {
    src: "/posters/builders-space-dont-import-the-hype.webp",
    width: 1131,
    height: 1600,
    title: "Builders Space · Hype",
    alt: "Builders Space Issue 01 poster. Large yellow HYPE type crossed by a bar, with the headline Don't Import the Hype and Practical AI for African markets.",
    tagClass: "right-[3.5%] bottom-[3%] py-1 leading-4",
    campaign: "builders-space",
  },
  {
    src: "/posters/aws-pwani-belinda-thank-you.webp",
    width: 1200,
    height: 1600,
    title: "AWS Pwani · Thank You",
    alt: "AWS Pwani Speaker Series poster. Portrait of Belinda Ntinyari, Cloud and DevOps Engineer, with the headline Thank You Builder.",
    tagClass: awsTop,
    campaign: "aws-pwani",
  },
  {
    src: "/posters/aws-pwani-welcome-november.webp",
    width: 768,
    height: 1024,
    title: "AWS Pwani · November",
    alt: "AWS User Group Pwani poster. Welcome November, with a crystalline 11 sculpture and the line AWS Pwani Happy Halloween.",
    tagClass: awsTop,
    campaign: "aws-pwani",
  },
  {
    src: "/posters/aws-pwani-saimanoj-webhooks.webp",
    width: 1200,
    height: 1600,
    title: "AWS Pwani · Webhooks",
    alt: "AWS Pwani Speaker Series poster. Saimanoj Seshagiri, Building M-Pesa-Scale Webhooks on AWS Lambda, 25th August 2026, 8pm to 9pm.",
    tagClass: awsTop,
    campaign: "aws-pwani",
  },
  {
    src: "/posters/aws-pwani-happy-december.webp",
    width: 768,
    height: 1024,
    title: "AWS Pwani · December",
    alt: "AWS User Group Pwani poster. Happy December, with a white mascot in a Santa suit holding an AWS cloud.",
    tagClass: awsTop,
    campaign: "aws-pwani",
  },
  {
    src: "/posters/aws-pwani-mashujaa.webp",
    width: 768,
    height: 1024,
    title: "AWS Pwani · Mashujaa",
    alt: "AWS User Group Pwani poster. Happy Mashujaa day, Celebrating the Heroes Who Shape Our Future, 20th October, with three portrait panels.",
    tagClass: awsTop,
    campaign: "aws-pwani",
  },
  {
    src: "/posters/aws-pwani-jamuhuri.webp",
    width: 768,
    height: 1024,
    title: "AWS Pwani · Jamuhuri",
    alt: "AWS User Group Pwani poster. Happy Jamuhuri, with a 3D 63 sculpture in Kenyan flag colours over a coastal village model.",
    tagClass: awsTop,
    campaign: "aws-pwani",
  },
];

/** AWS Pwani · Jamuhuri frame. Every non-PyCon poster uses this ratio. */
export const POSTER_FRAME = { width: 768, height: 1024 } as const;

/** Stable seed so server and client render the same mixed order. */
const SHUFFLE_SEED = 20271224;

function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], seed: number): T[] {
  const rng = mulberry32(seed);
  const next = items.slice();
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function conflictsAt(placed: Poster[], index: number, campaign: string) {
  if (index > 0 && placed[index - 1].campaign === campaign) return true;
  for (const cols of [2, 3]) {
    const above = index - cols;
    if (above >= 0 && placed[above].campaign === campaign) return true;
  }
  return false;
}

/** Mix the catalog so the same campaign is not adjacent while scrolling at 1, 2, or 3 columns. */
export function mixPosters(items: readonly Poster[], seed = SHUFFLE_SEED): Poster[] {
  const remaining = shuffle(items, seed);
  const placed: Poster[] = [];
  while (remaining.length) {
    const index = placed.length;
    let pick = remaining.findIndex((poster) => !conflictsAt(placed, index, poster.campaign));
    if (pick < 0) pick = 0;
    placed.push(remaining.splice(pick, 1)[0]);
  }
  return placed;
}

const mixedPosters: Poster[] = mixPosters(catalog);

/** Mixed campaign order, with PyCon Africa held out for the group at the bottom. */
export const posters: Poster[] = mixedPosters.filter((poster) => poster.campaign !== "pycon");

/** PyCon Africa posters, kept at their own size and shown after the main grid. */
export const pyconAfricaPosters: Poster[] = mixedPosters.filter((poster) => poster.campaign === "pycon");
