import type { CaseStudy } from "@/lib/case-studies";
import type {
  FlagshipCover,
  Work,
} from "@/lib/content";
import type { CvContent } from "@/lib/cv-content";
import type { Poster } from "@/lib/posters";
import type { SketchMark } from "@/lib/visitor-validate";
import type { WeatherPayload } from "@/lib/weather";
import type {
  DeskSlide,
  DeskStillData,
  Goal,
  HistoricalPoster,
  KitabuShotData,
  MerchandisePiece,
  PalplussView,
} from "./desk-demo";

export type ProfileData = {
  name: string;
  positioning: string;
  role: string;
  email: string;
  city: string;
  bio: string;
};

export type ContactData = {
  email: string;
  cv: string;
  twitter: string;
  linkedin: string;
};

export type Brand = { name: string; logo: string };
export type CurrentWorkItem = { name: string; note: string };
export type Experiment = { name: string; href: string; status?: string };
export type Talk = { title: string; place: string; year: string; href: string };
export type Photo = { src: string; alt: string; tag: string; width: number; height: number; position: string };
export type Book = {
  title: string;
  author: string;
  status: "Reading" | "Next" | "Finished";
  cover: string;
  width: number;
  height: number;
};
export type LiveProduct = {
  name: string;
  href: string;
  caption: string;
  image: { src: string; alt: string; width: number; height: number };
};
export type Showcase = {
  title: string;
  category: string;
  scope: string;
  image: { src: string; alt: string; width: number; height: number; background: string };
};

export type ReleaseCopy = {
  title: string;
  repo: string;
  branch: string;
  commit: string;
  scanFailure: string;
};

export type PortfolioData = {
  profile: ProfileData;
  contact: ContactData;
  brands: Brand[];
  works: Work[];
  showcases: Record<string, Showcase>;
  showcaseOrder: string[];
  flagships: Work[];
  flagshipCovers: Record<string, FlagshipCover>;
  studies: Work[];
  studyCovers: Record<string, FlagshipCover>;
  researchOrder: string[];
  currentWork: CurrentWorkItem[];
  experiments: Experiment[];
  talks: Talk[];
  photos: Photo[];
  books: Book[];
  liveProducts: LiveProduct[];
  caseStudies: Record<string, CaseStudy>;
  posters: Poster[];
  pyconAfricaPosters: Poster[];
  kitabuShots: KitabuShotData[];
  merchandise: MerchandisePiece[];
  historicalPosters: HistoricalPoster[];
  flareSlides: DeskSlide[];
  veridianSlides: DeskSlide[];
  palplussViews: PalplussView[];
  goals: Goal[];
  wishes: string[];
  currentlyBuilding: string;
  palplussCampaign: DeskStillData;
  looseCutPosters: DeskStillData;
  avocado: DeskStillData;
  pineapple: DeskStillData;
  looseCutStage: { src: string; alt: string; title: string; width: number; height: number };
  looseCutFlatlay: { src: string; alt: string; title: string; width: number; height: number; bg: string };
  cv: CvContent;
  visitorCount: number | null;
  visitorMarks: SketchMark[] | null;
  weather: WeatherPayload | null;
  release: ReleaseCopy;
};
