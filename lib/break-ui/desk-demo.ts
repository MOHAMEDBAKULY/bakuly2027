export type KitabuShotData = { src: string; title: string; width: number; height: number };
export type MerchandisePiece = { src: string; brand: string; title: string; width: number; height: number; bg: string };
export type HistoricalPoster = { src: string; title: string; alt: string };
export type DeskSlide = { src: string; title: string; width: number; height: number; bg: string };
export type PalplussView = {
  id: "grid" | "final";
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  bg: string;
};
export type DeskStillData = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  bg: string;
  position?: "center" | "top" | "left-top";
};
export type Goal = { label: string; done: boolean };

const KITABU = "/creative-desk/kitabu";
const MERCH = "/creative-desk/merchandise";
const FLARE = "/creative-desk/flare";
const VERIDIAN = "/creative-desk/veridian";

export const demoKitabuShots: KitabuShotData[] = [
  { src: `${KITABU}/01-home-dashboard.webp`, title: "Home dashboard", width: 1600, height: 1000 },
  { src: `${KITABU}/02-foundations.webp`, title: "Foundations", width: 1600, height: 1000 },
  { src: `${KITABU}/03-flow-map.webp`, title: "Flow map", width: 1600, height: 1040 },
  { src: `${KITABU}/04-onboarding-subjects.webp`, title: "Onboarding: pick your subjects", width: 1600, height: 1000 },
  { src: `${KITABU}/05-onboarding-daily-goal.webp`, title: "Onboarding: daily goal", width: 1600, height: 1000 },
  { src: `${KITABU}/06-subject-folder.webp`, title: "Subject folder", width: 1600, height: 1048 },
  { src: `${KITABU}/07-lesson-player.webp`, title: "Lesson player", width: 1600, height: 1000 },
  { src: `${KITABU}/08-quiz.webp`, title: "Living things quiz", width: 1600, height: 1000 },
  { src: `${KITABU}/09-quiz-results.webp`, title: "Quiz results", width: 1440, height: 900 },
  { src: `${KITABU}/10-library.webp`, title: "Library", width: 1600, height: 1000 },
  { src: `${KITABU}/11-progress.webp`, title: "Progress", width: 1600, height: 1000 },
  { src: `${KITABU}/12-rewards.webp`, title: "Rewards", width: 1600, height: 1000 },
  { src: `${KITABU}/13-term-report.webp`, title: "Term 3 report", width: 1600, height: 1000 },
];

export const demoMerchandise: MerchandisePiece[] = [
  { src: `${MERCH}/01-loose-cut-white-puffer.webp`, brand: "Loose Cut", title: "White puffer jacket", width: 1600, height: 1067, bg: "#282828" },
  { src: `${MERCH}/02-loose-cut-red-puffer.webp`, brand: "Loose Cut", title: "Red puffer jacket", width: 1600, height: 1067, bg: "#282828" },
  { src: `${MERCH}/03-loose-cut-red-hoodie-graphic.webp`, brand: "Loose Cut", title: "Red graphic hoodie", width: 1600, height: 1067, bg: "#D2D2D2" },
  { src: `${MERCH}/04-loose-cut-red-hoodie-minimal.webp`, brand: "Loose Cut", title: "Red minimal hoodie", width: 1600, height: 1067, bg: "#D2D2D2" },
  { src: `${MERCH}/05-loose-cut-cap.webp`, brand: "Loose Cut", title: "White embroidered cap", width: 1600, height: 1067, bg: "#E2E2E2" },
  { src: `${MERCH}/06-loose-cut-bottle.webp`, brand: "Loose Cut", title: "Insulated bottle", width: 1600, height: 1067, bg: "#B9CCE4" },
  { src: `${MERCH}/07-pycon-africa-hoodie.webp`, brand: "PyCon Africa 26", title: "Black zip hoodie", width: 1600, height: 1067, bg: "#E2E2E2" },
  { src: `${MERCH}/08-flare-cards.webp`, brand: "Flare", title: "Brand ID cards", width: 1600, height: 900, bg: "#F0F0F0" },
  { src: `${MERCH}/09-veridian-axis-packaging.webp`, brand: "Veridian Axis", title: "Cup and packaging tube", width: 1600, height: 900, bg: "#B4B4B4" },
  { src: `${MERCH}/10-veridian-axis-totes.webp`, brand: "Veridian Axis", title: "Tote bags", width: 1600, height: 900, bg: "#8FA9CC" },
  { src: `${MERCH}/11-veridian-axis-apparel.webp`, brand: "Veridian Axis", title: "Apparel collection", width: 1600, height: 900, bg: "#0147AD" },
];

export const demoHistoricalPosters: HistoricalPoster[] = [
  {
    src: "/posters/kabaka-mutesa-ii.webp",
    title: "Kabaka Mutesa II",
    alt: "Kabaka Mutesa II editorial poster. A bronze statue of the young Kabaka seated on a carved throne, between the words Kabaka and Mutesa II on a dark espresso background.",
  },
  {
    src: "/posters/kabaka-mutesa-ii-split.webp",
    title: "Kabaka Mutesa II · II",
    alt: "Kabaka Mutesa II editorial split poster. The bronze statue sits to the right, with KAB at the top right and AKA at the bottom left on a dark espresso background.",
  },
  {
    src: "/posters/menelik-ii.webp",
    title: "Menelik II",
    alt: "Menelik II editorial poster. A bronze statue of Emperor Menelik II seated on a throne, holding a staff, on a cobalt blue background of concentric ripples.",
  },
];

export const demoFlareSlides: DeskSlide[] = [
  { src: `${FLARE}/01-brand-philosophy.webp`, title: "Brand philosophy", width: 1024, height: 576, bg: "#760d00" },
  { src: `${FLARE}/02-brand-purpose.webp`, title: "Brand purpose", width: 1024, height: 576, bg: "#3a302a" },
  { src: `${FLARE}/03-target-audience.webp`, title: "Target audience", width: 1024, height: 576, bg: "#760d00" },
  { src: `${FLARE}/04-brand-personality.webp`, title: "Brand personality", width: 1024, height: 576, bg: "#760d00" },
  { src: `${FLARE}/05-brand-voice.webp`, title: "Brand voice and tone", width: 1024, height: 576, bg: "#3a302a" },
  { src: `${FLARE}/06-color-application.webp`, title: "Color application", width: 1600, height: 900, bg: "#3a2f2c" },
  { src: `${FLARE}/07-brand-application.webp`, title: "Brand application", width: 1024, height: 576, bg: "#3a302a" },
  { src: `${FLARE}/08-merchandise.webp`, title: "Shirt, caps, signs and bags", width: 1024, height: 576, bg: "#c41901" },
  { src: `${FLARE}/09-cards.webp`, title: "Cards", width: 1600, height: 900, bg: "#f0f0f0" },
];

export const demoVeridianSlides: DeskSlide[] = [
  { src: `${VERIDIAN}/01-harnessing-elements.webp`, title: "Harnessing global elements", width: 1920, height: 1080, bg: "#141a1a" },
  { src: `${VERIDIAN}/02-systemic-containment.webp`, title: "Systemic containment", width: 1024, height: 576, bg: "#555356" },
  { src: `${VERIDIAN}/03-zero-variance.webp`, title: "Zero-variance consumption", width: 1024, height: 576, bg: "#f7f6f1" },
  { src: `${VERIDIAN}/04-signage.webp`, title: "Building signage", width: 1024, height: 576, bg: "#393333" },
];

export const demoPalplussViews: PalplussView[] = [
  {
    id: "grid",
    label: "Grid",
    src: "/creative-desk/palpluss/palpluss-grid.webp",
    alt: "Palpluss logo construction grid with dotted alignment guides",
    width: 2153,
    height: 1083,
    bg: "#121212",
  },
  {
    id: "final",
    label: "Final",
    src: "/creative-desk/palpluss/palpluss-lockup.webp",
    alt: "Palpluss final logo lockup with iridescent glass cubes",
    width: 2160,
    height: 1080,
    bg: "#000000",
  },
];

export const demoGoals: Goal[] = [
  { label: "Hike every month in 2027", done: false },
  { label: "Design my own custom typeface", done: false },
  { label: "A trip to Lake Turkana", done: false },
  { label: "A trip to Madagascar", done: false },
  { label: "Run a 5K under 20 minutes", done: false },
  { label: "Save 3 million KES", done: false },
];

export const demoWishes = [
  "Redesign the Standard Chartered bank app",
  "Create my own font by July 2027",
  "Grow FotoAlly into a fully fledged startup",
];

export const demoCurrentlyBuilding = "Audread";

export const demoPalplussCampaign: DeskStillData = {
  src: "/creative-desk/palpluss/palpluss-campaign.webp",
  alt: "Palpluss campaign poster. Skip Daraja, Start shipping, with STK Push, B2C payouts, and webhooks, beside a phone showing the product.",
  title: "Palpluss",
  width: 768,
  height: 1024,
  bg: "#000000",
  position: "left-top",
};

export const demoLooseCutPosters: DeskStillData = {
  src: "/creative-desk/loose-cut-posters.webp",
  alt: "Loose Cut outdoor posters. Three framed boards on a paved plaza: Say less? Nah, say everything; Unfiltered Uncut Unmuted; and The real conversation starts when the cameras stop.",
  title: "Loose Cut posters",
  width: 1024,
  height: 682,
  bg: "#14351a",
};

export const demoAvocado: DeskStillData = {
  src: "/creative-desk/avocado.webp",
  alt: "Paper-cut avocado halves on a warm yellow background, with faceted green flesh and a brown pit.",
  title: "Avocado",
  width: 1024,
  height: 1024,
  bg: "#f7c04a",
};

export const demoPineapple: DeskStillData = {
  src: "/creative-desk/pineapple.webp",
  alt: "Paper-cut pineapple cluster on a warm yellow background, with faceted yellow bodies and green crowns.",
  title: "Pineapple",
  width: 1024,
  height: 1024,
  bg: "#f4bc4b",
};

export const demoLooseCutStage = {
  src: "/creative-desk/loose-cut-stage.webp",
  alt: 'Loose Cut curved red LED stage with two grey armchairs, reading "THIS IS THE LOOSE CUT · Off Script"',
  title: "Loose Cut stage",
  width: 1600,
  height: 1200,
};

export const demoLooseCutFlatlay = {
  src: "/creative-desk/loose-cut-shufa-aliku.webp",
  alt: "Loose Cut · Shufa Aliku flat-lay. A phone showing the Shufa Aliku lockup rests on a light desk beside the purple Loose Cut notebook, keys, and AirPods.",
  title: "Loose Cut · Shufa Aliku",
  width: 1600,
  height: 1067,
  bg: "#d4d4d4",
};
