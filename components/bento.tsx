import { DeskStill } from "./desk-still";
import { FlareShot } from "./flare-shot";
import { KitabuShot } from "./kitabu-shot";
import { HistoricalPostersSlot } from "./historical-posters";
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
  { span: "feature", category: "Brand", title: "FLARE" },
  { span: "tall", category: "Poster", title: "Event poster (dummy)" },
  { span: "square", category: "Artifact", title: "Loose Cut · Shufa Aliku" },
  { span: "square", category: "Playground", title: "Experiment 01 (dummy)" },
  { span: "wide", category: "Side build", title: "Side build 01 (dummy)" },
  { span: "square", category: "Artifact", title: "Icon set (dummy)" },
  { span: "square", category: "Playground", title: "Experiment 02 (dummy)" },
];

const widget = `${cardBase} flex min-h-0 flex-col gap-2 overflow-hidden p-3.5`;

const goals = [
  { label: "Hike every month in 2027", done: false },
  { label: "Have a custom font", done: false },
  { label: "A trip to Lake Turkana", done: false },
  { label: "A trip to Madagascar", done: false },
  { label: "Run a 5K under 20 minutes", done: false },
  { label: "Say hi to Lubnah", done: false },
];

export function Bento() {
  const doneCount = goals.filter((g) => g.done).length;
  const [feature, , sketch, shirt, squareUi, flare, poster, sticker, exp1, side, icons, exp2] = mediaCards;

  return (
    <div className="grid grid-flow-dense auto-rows-[124px] grid-cols-2 gap-3 md:auto-rows-[140px] md:grid-cols-3 lg:auto-rows-[156px] lg:grid-cols-4 lg:gap-4">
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

      <article className={`${widget} ${spanClass.tall} gap-1.5 p-3`}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-normal text-fg">Goals</h3>
          <span className="font-mono text-2xs tabular-nums text-micro">
            {doneCount}/{goals.length}
          </span>
        </div>
        <ul className="flex min-h-0 flex-1 flex-col justify-between gap-1 text-xs">
          {goals.map((g) => (
            <li key={g.label} className={`min-w-0 break-anywhere leading-4 ${g.done ? "text-label line-through" : "text-body"}`}>
              <span className="font-mono" aria-hidden="true">
                {g.done ? "[x] " : "[ ] "}
              </span>
              {g.label}
              <span className="sr-only">{g.done ? " (done)" : " (open)"}</span>
            </li>
          ))}
        </ul>
      </article>

      <article className={`${mediaCard} ${spanClass[flare.span]}`}>
        <FlareShot />
      </article>
      <article className={`${mediaCard} ${spanClass[poster.span]}`}>
        <DeskStill
          src="/creative-desk/palpluss/palpluss-campaign.webp"
          alt="Palpluss campaign poster. Skip Daraja, Start shipping, with STK Push, B2C payouts, and webhooks, beside a phone showing the product."
          title="Palpluss"
          width={768}
          height={1024}
          bg="#000000"
          fit="contain"
        />
      </article>

      <article className={`${widget} col-span-2 row-span-2 md:row-span-1`}>
        <h3 className="text-base font-normal text-fg">What excites me / Wish I&apos;d designed</h3>
        <p className="text-sm text-body">Redesign the Standard Chartered bank app</p>
        <p className="text-sm text-label">Create my own font by July 2027</p>
        <p className="text-sm text-label">Grow FotoAlly into a fully fledged startup</p>
      </article>

      <LooseCutFlatlay className={`${mediaCard} ${spanClass[sticker.span]}`} />
      <article className={`${mediaCard} ${spanClass[exp1.span]}`}>
        <VeridianShot />
      </article>
      <article className={`${mediaCard} ${spanClass[side.span]}`}>
        <DeskStill
          src="/creative-desk/loose-cut-posters.webp"
          alt="Loose Cut outdoor posters. Three framed boards on a paved plaza: Say less? Nah, say everything; Unfiltered Uncut Unmuted; and The real conversation starts when the cameras stop."
          title="Loose Cut posters"
          width={1024}
          height={682}
          bg="#14351a"
          fit="contain"
        />
      </article>

      <article className={`${widget} ${spanClass.square} justify-between`}>
        <Label>Currently building</Label>
        <p className="text-base font-normal text-fg">Audread</p>
        <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-inner px-2 py-0.5 font-mono text-2xs text-label">
          <span className="h-1.5 w-1.5 rounded-full bg-fg" aria-hidden="true" />
          In progress
        </p>
      </article>

      <article className={`${mediaCard} ${spanClass[icons.span]}`}>
        <DeskStill
          src="/creative-desk/avocado.webp"
          alt="Paper-cut avocado halves on a warm yellow background, with faceted green flesh and a brown pit."
          title="Avocado"
          width={1024}
          height={1024}
          bg="#f7c04a"
        />
      </article>
      <article className={`${mediaCard} ${spanClass[exp2.span]}`}>
        <DeskStill
          src="/creative-desk/pineapple.webp"
          alt="Paper-cut pineapple cluster on a warm yellow background, with faceted yellow bodies and green crowns."
          title="Pineapple"
          width={1024}
          height={1024}
          bg="#f4bc4b"
        />
      </article>
    </div>
  );
}
