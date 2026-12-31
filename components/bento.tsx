"use client";

import { usePortfolio } from "./break-ui-provider";
import { DeskStill } from "./desk-still";
import { FlareShot } from "./flare-shot";
import { KitabuShot } from "./kitabu-shot";
import { HistoricalPostersSlot } from "./historical-posters";
import { InProgressChip } from "./in-progress-chip";
import { LooseCutFlatlay } from "./loose-cut-flatlay";
import { LooseCutShot } from "./loose-cut-shot";
import { MerchandiseShot } from "./merchandise-shot";
import { PalplussSketch } from "./palpluss-sketch";
import { VeridianShot } from "./veridian-shot";
import { mediaCard } from "./tile-chrome";
import { Label, cardBase } from "./ui";

type Span = "wide" | "tall" | "square" | "feature";

/** Fixed row heights (124 / 140 / 156px) keep every tile's size known before load. */
const spanClass: Record<Span, string> = {
  feature: "col-span-2 row-span-2 h-[260px] md:h-[292px] lg:h-[328px]",
  wide: "col-span-2 row-span-1 h-[124px] md:h-[140px] lg:h-[156px]",
  tall: "col-span-1 row-span-2 h-[260px] md:h-[292px] lg:h-[328px]",
  square: "col-span-1 row-span-1 h-[124px] md:h-[140px] lg:h-[156px]",
};

type MediaCard = { span: Span; category: string; title: string };

const mediaCards: MediaCard[] = [
  { span: "feature", category: "UI shot", title: "Kitabu Project" },
  { span: "tall", category: "Editorial / print", title: "Builders Space Magazine (placeholder)" },
  { span: "square", category: "Process", title: "Process sketch (dummy)" },
  { span: "square", category: "Merch", title: "Merchandise" },
  { span: "square", category: "UI shot", title: "Square UI shot (dummy)" },
  { span: "feature", category: "Brand", title: "FLARE" },
  { span: "tall", category: "Poster", title: "Event poster (dummy)" },
  { span: "square", category: "Artifact", title: "Loose Cut · Shufa Aliku" },
  { span: "square", category: "Playground", title: "Experiment 01 (dummy)" },
  { span: "wide", category: "Side build", title: "Side build 01 (dummy)" },
  { span: "square", category: "Artifact", title: "Icon set (dummy)" },
  { span: "square", category: "Playground", title: "Experiment 02 (dummy)" },
];

const widget = `${cardBase} flex min-h-0 flex-col gap-2 overflow-hidden p-3.5`;
const widgetTight = `${cardBase} flex min-h-0 flex-col overflow-hidden`;

export function Bento() {
  const {
    goals,
    wishes,
    currentlyBuilding,
    palplussCampaign,
    looseCutPosters,
    avocado,
    pineapple,
  } = usePortfolio();
  const doneCount = goals.filter((g) => g.done).length;
  const [feature, , sketch, shirt, squareUi, flare, poster, sticker, exp1, , icons, exp2] = mediaCards;

  return (
    <div className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      <article className={`${mediaCard} ${spanClass[feature.span]}`}>
        <KitabuShot />
      </article>
      <HistoricalPostersSlot />

      <PalplussSketch className={`${mediaCard} ${spanClass[sketch.span]}`} />

      <article className={`${mediaCard} ${spanClass[shirt.span]}`}>
        <MerchandiseShot />
      </article>
      <article className={`${mediaCard} ${spanClass[squareUi.span]}`}>
        <LooseCutShot />
      </article>

      <article className={`${widgetTight} col-span-2 row-span-2 h-[260px] gap-1.5 p-3 md:col-span-1 md:h-[292px] lg:h-[328px]`}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-normal text-fg">Goals</h3>
          <span className="font-mono text-2xs tabular-nums text-micro">
            {doneCount}/{goals.length}
          </span>
        </div>
        <ul className="flex min-h-0 flex-1 flex-col justify-start gap-1 overflow-y-auto text-xs">
          {goals.length === 0 ? (
            <li className="text-label">No goals yet</li>
          ) : (
            goals.map((g) => (
              <li key={g.label} className={`min-w-0 break-words leading-4 ${g.done ? "text-label line-through" : "text-body"}`}>
                <span className="font-mono" aria-hidden="true">
                  {g.done ? "[x] " : "[ ] "}
                </span>
                {g.label}
                <span className="sr-only">{g.done ? " (done)" : " (open)"}</span>
              </li>
            ))
          )}
        </ul>
      </article>

      <article className={`${mediaCard} col-span-2 row-span-2 aspect-[16/9] h-auto w-full self-start`}>
        <FlareShot />
      </article>
      <article className={`${mediaCard} ${spanClass[poster.span]}`}>
        <DeskStill
          src={palplussCampaign.src}
          alt={palplussCampaign.alt}
          title={palplussCampaign.title}
          width={palplussCampaign.width}
          height={palplussCampaign.height}
          bg={palplussCampaign.bg}
          position={palplussCampaign.position}
        />
      </article>

      <article className={`${widgetTight} col-span-2 row-span-1 h-[124px] gap-1 p-2.5 md:h-[140px] md:p-3 lg:h-[156px]`}>
        <h3 className="text-base font-normal text-fg">What excites me / Wish I&apos;d designed</h3>
        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
          {wishes.length === 0 ? (
            <p className="text-sm text-label">No wishes yet</p>
          ) : (
            wishes.map((wish, index) => (
              <p key={wish} className={`break-words text-sm ${index === 0 ? "text-body" : "text-label"}`}>
                {wish}
              </p>
            ))
          )}
        </div>
      </article>

      <LooseCutFlatlay className={`${mediaCard} ${spanClass[sticker.span]}`} />
      <article className={`${mediaCard} ${spanClass[exp1.span]}`}>
        <VeridianShot />
      </article>
      <article className={`${mediaCard} ${spanClass.feature}`}>
        <DeskStill
          src={looseCutPosters.src}
          alt={looseCutPosters.alt}
          title={looseCutPosters.title}
          width={looseCutPosters.width}
          height={looseCutPosters.height}
          bg={looseCutPosters.bg}
        />
      </article>

      <article className={`${widget} ${spanClass.square} justify-between`}>
        <Label>Currently building</Label>
        <p className="break-words text-base font-normal text-fg">{currentlyBuilding.trim() ? currentlyBuilding : "No current build yet"}</p>
        <InProgressChip />
      </article>

      <article className={`${mediaCard} ${spanClass[icons.span]}`}>
        <DeskStill
          src={avocado.src}
          alt={avocado.alt}
          title={avocado.title}
          width={avocado.width}
          height={avocado.height}
          bg={avocado.bg}
        />
      </article>
      <article className={`${mediaCard} ${spanClass[exp2.span]}`}>
        <DeskStill
          src={pineapple.src}
          alt={pineapple.alt}
          title={pineapple.title}
          width={pineapple.width}
          height={pineapple.height}
          bg={pineapple.bg}
        />
      </article>
    </div>
  );
}
