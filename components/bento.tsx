import { profile } from "@/lib/content";
import { NairobiClock } from "./clock";
import { MediaBox } from "./media-box";

type Span = "wide" | "tall" | "square" | "compact" | "feature";

/** 4-col grid on desktop (auto rows 148px), 2-col on mobile (auto rows 124px). */
const spanClass: Record<Span, string> = {
  feature: "col-span-2 row-span-2",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  square: "col-span-1 row-span-1",
  compact: "col-span-1 row-span-1",
};

type MediaCard = { kind: "media"; span: Span; category: string; title: string };

const mediaCards: MediaCard[] = [
  { kind: "media", span: "feature", category: "UI shot", title: "Feature UI shot (dummy)" },
  { kind: "media", span: "tall", category: "Editorial / print", title: "Builders Space Magazine (placeholder)" },
  { kind: "media", span: "square", category: "Merch", title: "RenderCon Kenya shirt (placeholder)" },
  { kind: "media", span: "square", category: "UI shot", title: "Square UI shot (dummy)" },
  { kind: "media", span: "wide", category: "Motion", title: "Motion study (dummy)" },
  { kind: "media", span: "tall", category: "Poster", title: "Event poster (dummy)" },
  { kind: "media", span: "compact", category: "Artifact", title: "Sticker sheet (dummy)" },
  { kind: "media", span: "compact", category: "Playground", title: "Experiment 01 (dummy)" },
  { kind: "media", span: "wide", category: "Side build", title: "Side build 01 (dummy)" },
  { kind: "media", span: "compact", category: "Artifact", title: "Icon set (dummy)" },
  { kind: "media", span: "square", category: "Playground", title: "Experiment 02 (dummy)" },
];

const card = "flex flex-col gap-1.5 border border-line bg-surface p-2.5 min-h-0 overflow-hidden";

function MediaTile({ c }: { c: MediaCard }) {
  return (
    <article className={`${card} ${spanClass[c.span]}`}>
      <div className="min-h-0 flex-1">
        <MediaBox label={c.category} ratio="fill" />
      </div>
      <h3 className="truncate text-xs">{c.title}</h3>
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
  const [feature, magazine, shirt, squareUi, motion, poster, sticker, exp1, side, icons, exp2] = mediaCards;

  return (
    <div className="grid grid-flow-dense auto-rows-[124px] grid-cols-2 gap-2 md:auto-rows-[148px] md:grid-cols-4">
      <MediaTile c={feature} />
      <MediaTile c={magazine} />

      <article className={`${card} ${spanClass.square} justify-between`}>
        <p className="font-mono text-2xs text-mid">Location</p>
        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold">{profile.city}, KE</p>
          <NairobiClock />
        </div>
      </article>

      <MediaTile c={shirt} />
      <MediaTile c={squareUi} />

      <article className={`${card} ${spanClass.tall}`}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Goals / Bucket list</h3>
          <span className="font-mono text-2xs tabular-nums text-mid">
            {doneCount}/{goals.length}
          </span>
        </div>
        <ul className="flex flex-col gap-1.5 text-xs">
          {goals.map((g) => (
            <li key={g.label} className={g.done ? "text-mid line-through" : ""}>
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

      <article className={`${card} col-span-2 row-span-2 md:row-span-1`}>
        <h3 className="text-base font-semibold">What excites me / Wish I&apos;d designed</h3>
        <p className="text-sm text-mid">Dummy POV line one about a product worth admiring.</p>
        <p className="text-sm text-mid">Dummy POV line two on why it works.</p>
        <p className="text-sm text-mid">Dummy POV line three, what to steal.</p>
      </article>

      <MediaTile c={sticker} />
      <MediaTile c={exp1} />
      <MediaTile c={side} />

      <article className={`${card} ${spanClass.square} justify-between`}>
        <p className="font-mono text-2xs text-mid">Currently building</p>
        <p className="text-base font-semibold">Dummy project name</p>
        <p className="inline-flex w-fit items-center gap-2 border border-line px-1.5 py-0.5 font-mono text-2xs">
          <span className="h-1.5 w-1.5 bg-fg" aria-hidden="true" />
          In progress (dummy)
        </p>
      </article>

      <MediaTile c={icons} />
      <MediaTile c={exp2} />
    </div>
  );
}
