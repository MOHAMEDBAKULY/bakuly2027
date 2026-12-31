export type PlaygroundSpan = {
  col: 1 | 2;
  row: 1 | 2;
};

export type PlaygroundVideo = {
  kind: "video";
  id: string;
  title: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  webm?: string;
  span: {
    base: PlaygroundSpan;
    md: PlaygroundSpan;
    lg: PlaygroundSpan;
    xl: PlaygroundSpan;
  };
};

export type PlaygroundStill = {
  kind: "image";
  id: string;
  title: string;
  src: string;
  width: number;
  height: number;
  span: {
    base: PlaygroundSpan;
    md: PlaygroundSpan;
    lg: PlaygroundSpan;
    xl: PlaygroundSpan;
  };
};

export type PlaygroundItem = PlaygroundVideo | PlaygroundStill;

const square = { col: 1, row: 1 } as const;
const wide = { col: 2, row: 1 } as const;
const tall = { col: 1, row: 2 } as const;
const hero = { col: 2, row: 2 } as const;

const same = (span: PlaygroundSpan) => ({ base: span, md: span, lg: span, xl: span });

/**
 * Mixed Playground order. Same-project clips are never neighbors.
 * Spans follow aspect: portraits tall, landscapes wide, one square hero.
 * 618fed47 is 2×2 only at the 4-column breakpoint so the grid stays gap-free.
 */
export const playgroundItems: PlaygroundItem[] = [
  {
    kind: "video",
    id: "618fed47",
    title: "Dashboard widget grid pan",
    src: "/playground/618fed47.mp4",
    webm: "/playground/618fed47.webm",
    poster: "/playground/618fed47-poster.webp",
    width: 1280,
    height: 720,
    span: { base: wide, md: wide, lg: hero, xl: wide },
  },
  {
    kind: "video",
    id: "86368af8",
    title: "Travel booking confirmed, Queenstown",
    src: "/playground/86368af8.mp4",
    poster: "/playground/86368af8-poster.webp",
    width: 960,
    height: 1280,
    span: same(tall),
  },
  {
    kind: "video",
    id: "c6d7970b",
    title: "Kahawani coaster reveal",
    src: "/playground/c6d7970b.mp4",
    poster: "/playground/c6d7970b-poster.webp",
    width: 1024,
    height: 1280,
    span: same(tall),
  },
  {
    kind: "video",
    id: "88203513",
    title: "Shariff Consultancy landing page scroll",
    src: "/playground/88203513.mp4",
    poster: "/playground/88203513-poster.webp",
    width: 960,
    height: 1280,
    span: same(tall),
  },
  {
    kind: "video",
    id: "8419a3b0",
    title: "007 James Bond Archive mobile screens",
    src: "/playground/8419a3b0.mp4",
    poster: "/playground/8419a3b0-poster.webp",
    width: 1000,
    height: 600,
    span: same(wide),
  },
  {
    kind: "video",
    id: "c1468794",
    title: "Wanjiru's Farm checkout, M-Pesa price counter",
    src: "/playground/c1468794.mp4",
    poster: "/playground/c1468794-poster.webp",
    width: 1280,
    height: 960,
    span: same(square),
  },
  {
    kind: "video",
    id: "42b8176e",
    title: "TijaraHub dashboard, green particle burst",
    src: "/playground/42b8176e.mp4",
    poster: "/playground/42b8176e-poster.webp",
    width: 1280,
    height: 960,
    span: same(square),
  },
  {
    kind: "video",
    id: "e0b56620",
    title: "Medical app, share record with a doctor",
    src: "/playground/e0b56620.mp4",
    poster: "/playground/e0b56620-poster.webp",
    width: 1280,
    height: 1280,
    span: same(hero),
  },
  {
    kind: "video",
    id: "0761416d",
    title: "Loose Cut brand guidelines, grid shatter",
    src: "/playground/0761416d.mp4",
    poster: "/playground/0761416d-poster.webp",
    width: 1280,
    height: 960,
    span: same(square),
  },
  {
    kind: "video",
    id: "983fe2b3",
    title: "PatikanaFarm order flow, farmer to M-Pesa checkout to delivery",
    src: "/playground/983fe2b3.mp4",
    poster: "/playground/983fe2b3-poster.webp",
    width: 1208,
    height: 1280,
    span: same(square),
  },
  {
    kind: "image",
    id: "3c58579c",
    title: "Review order modal, EUR/USD 1:50 with stop and target",
    src: "/playground/3c58579c.webp",
    width: 1600,
    height: 1000,
    span: same(wide),
  },
  {
    kind: "video",
    id: "323ea5cf",
    title: "Kitabu dashboard, skeleton to loaded",
    src: "/playground/323ea5cf.mp4",
    poster: "/playground/323ea5cf-poster.webp",
    width: 1280,
    height: 960,
    span: same(square),
  },
  {
    kind: "video",
    id: "f139e46c",
    title: "Social post carousel (FLARE, islima, Veridian Axis)",
    src: "/playground/f139e46c.mp4",
    poster: "/playground/f139e46c-poster.webp",
    width: 960,
    height: 1280,
    span: same(tall),
  },
  {
    kind: "video",
    id: "d1eec0e2",
    title: "Three-phone showcase, savannahpay and Wanjiru's Farms",
    src: "/playground/d1eec0e2.mp4",
    poster: "/playground/d1eec0e2-poster.webp",
    width: 1024,
    height: 1280,
    span: same(tall),
  },
  {
    kind: "video",
    id: "d480c352",
    title: "Loose Cut podcast cover carousel",
    src: "/playground/d480c352.mp4",
    poster: "/playground/d480c352-poster.webp",
    width: 1024,
    height: 1280,
    span: same(tall),
  },
  {
    kind: "video",
    id: "67f944b6",
    title: "TijaraHub dashboard, blue particle burst",
    src: "/playground/67f944b6.mp4",
    poster: "/playground/67f944b6-poster.webp",
    width: 1280,
    height: 960,
    span: same(square),
  },
  {
    kind: "video",
    id: "dbe9ffd6",
    title: "Trading order modal, Buy EUR/USD with live price and confirm",
    src: "/playground/dbe9ffd6.mp4",
    poster: "/playground/dbe9ffd6-poster.webp",
    width: 1280,
    height: 568,
    span: same(wide),
  },
];

export function playgroundSpanClass(span: PlaygroundItem["span"]) {
  const col = { 1: "col-span-1", 2: "col-span-2" } as const;
  const row = { 1: "row-span-1", 2: "row-span-2" } as const;
  const mdCol = { 1: "md:col-span-1", 2: "md:col-span-2" } as const;
  const mdRow = { 1: "md:row-span-1", 2: "md:row-span-2" } as const;
  const lgCol = { 1: "lg:col-span-1", 2: "lg:col-span-2" } as const;
  const lgRow = { 1: "lg:row-span-1", 2: "lg:row-span-2" } as const;
  const xlCol = { 1: "xl:col-span-1", 2: "xl:col-span-2" } as const;
  const xlRow = { 1: "xl:row-span-1", 2: "xl:row-span-2" } as const;
  return [
    col[span.base.col],
    row[span.base.row],
    mdCol[span.md.col],
    mdRow[span.md.row],
    lgCol[span.lg.col],
    lgRow[span.lg.row],
    xlCol[span.xl.col],
    xlRow[span.xl.row],
  ].join(" ");
}
