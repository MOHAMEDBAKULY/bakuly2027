import { KitabuShot } from "./kitabu-shot";
import { HistoricalPostersSlot } from "./historical-posters";
import { LooseCutFlatlay } from "./loose-cut-flatlay";
import { LooseCutShot } from "./loose-cut-shot";
import { MerchandiseShot } from "./merchandise-shot";
import { MediaBox } from "./media-box";
import { PalplussSketch } from "./palpluss-sketch";
import { Label, cardBase } from "./ui";

type Span = "wide" | "tall" | "square" | "feature";

/** Fixed row heights (124 / 140 / 156px) keep every tile's size known before load. */
const spanClass: Record<Span, string> = {
  feature: "col-span-2 row-span-2",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  square: "col-span-1 row-span-1",
};

type MediaCard = { span: Span; category: string; title: string };

const mediaCards: MediaCard[] = [
  { span: "feature", category: "UI shot", title: "Kitabu Project" },
  { span: "tall", category: "Editorial / print", title: "Builders Space Magazine (placeholder)" },
  { span: "square", category: "Process", title: "Process sketch (dummy)" },
  { span: "square", category: "Merch", title: "Merchandise" },
  { span: "square", category: "UI shot", title: "Square UI shot (dummy)" },
  { span: "wide", category: "Motion", title: "Motion study (dummy)" },
  { span: "tall", category: "Poster", title: "Event poster (dummy)" },
  { span: "square", category: "Artifact", title: "Loose Cut · Shufa Aliku" },
  { span: "square", category: "Playground", title: "Experiment 01 (dummy)" },
  { span: "wide", category: "Side build", title: "Side build 01 (dummy)" },
  { span: "square", category: "Artifact", title: "Icon set (dummy)" },
  { span: "square", category: "Playground", title: "Experiment 02 (dummy)" },
];

const card = `${cardBase} flex min-h-0 flex-col gap-2 overflow-hidden p-2.5`;
const widget = `${cardBase} flex min-h-0 flex-col gap-2 overflow-hidden p-3.5`;

function MediaTile({ c }: { c: MediaCard }) {
  return (
    <article className={`${card} ${spanClass[c.span]}`}>
      <div className="min-h-0 flex-1">
        <MediaBox label={c.category} ratio="fill" />
      </div>
      <h3 className="min-w-0 truncate px-1 text-xs text-body">{c.title}</h3>
    </article>
  );
}

const goals = [
  { label: "Dummy goal 01", done: true },
  { label: "Dummy goal 02", done: true },
  { label: "Dummy goal 03", done: false },
  { label: "Dummy goal 04", done: false },
  { label: "Dummy goal 05", done: false },
];

export function Bento() {
  const doneCount = goals.filter((g) => g.done).length;
  const [feature, , sketch, shirt, squareUi, motion, poster, sticker, exp1, side, icons, exp2] = mediaCards;

  return (
    <div className="grid grid-flow-dense auto-rows-[124px] grid-cols-2 gap-3 md:auto-rows-[140px] md:grid-cols-3 lg:auto-rows-[156px] lg:grid-cols-4 lg:gap-4">
      <article className={`${card} ${spanClass[feature.span]}`}>
        <KitabuShot />
      </article>
      <HistoricalPostersSlot />

      <PalplussSketch className={`${card} ${spanClass[sketch.span]}`} />

      <article className={`${card} ${spanClass[shirt.span]} @container`}>
        <MerchandiseShot />
      </article>
      <article className={`${card} ${spanClass[squareUi.span]}`}>
        <div className="min-h-0 flex-1">
          <LooseCutShot />
        </div>
        <h3 className="min-w-0 truncate px-1 text-xs text-body">Loose Cut stage visual</h3>
      </article>

      <article className={`${widget} ${spanClass.tall}`}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-normal text-fg">Goals</h3>
          <span className="font-mono text-2xs tabular-nums text-micro">
            {doneCount}/{goals.length}
          </span>
        </div>
        <ul className="flex flex-col gap-1.5 text-xs">
          {goals.map((g) => (
            <li key={g.label} className={`min-w-0 break-anywhere ${g.done ? "text-label line-through" : "text-body"}`}>
              <span className="font-mono" aria-hidden="true">
                {g.done ? "[x] " : "[ ] "}
              </span>
              {g.label}
              <span className="sr-only">{g.done ? " (done)" : " (open)"}</span>
            </li>
          ))}
        </ul>
      </article>

      <MediaTile c={motion} />
      <MediaTile c={poster} />

      <article className={`${widget} col-span-2 row-span-2 md:row-span-1`}>
        <h3 className="text-base font-normal text-fg">What excites me / Wish I&apos;d designed</h3>
        <p className="text-sm text-body">Dummy POV line one about a product worth admiring.</p>
        <p className="text-sm text-label">Dummy POV line two on why it works.</p>
        <p className="text-sm text-label">Dummy POV line three, what to steal.</p>
      </article>

      <LooseCutFlatlay className={`${card} ${spanClass[sticker.span]}`} />
      <MediaTile c={exp1} />
      <MediaTile c={side} />

      <article className={`${widget} ${spanClass.square} justify-between`}>
        <Label>Currently building</Label>
        <p className="text-base font-normal text-fg">Dummy project name</p>
        <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-inner px-2 py-0.5 font-mono text-2xs text-label">
          <span className="h-1.5 w-1.5 rounded-full bg-fg" aria-hidden="true" />
          In progress
        </p>
      </article>

      <MediaTile c={icons} />
      <MediaTile c={exp2} />
    </div>
  );
}
