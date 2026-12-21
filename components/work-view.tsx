import { Bento } from "@/components/bento";
import { MediaBox } from "@/components/media-box";
import { StudyFilter } from "@/components/study-filter";
import { Band, Label, bento, cardBase } from "@/components/ui";
import { StopwatchWidget, SubmitWidget } from "@/components/widgets";
import { FlagshipCard, WorkRow } from "@/components/work-card";
import { flagshipCovers, flagships, liveProducts, studies } from "@/lib/content";

const flagshipSpans = [
  "col-span-2 row-span-2",
  "col-span-2 md:col-span-1 md:row-span-2 lg:col-span-2 lg:row-span-1",
  "col-span-1",
  "col-span-1 md:col-span-2 lg:col-span-1",
  "col-span-2 md:col-span-3 lg:col-span-4",
];

const productSpans = ["col-span-1", "col-span-1", "col-span-2 md:col-span-1 lg:col-span-2"];

export function WorkView() {
  const rows = Object.fromEntries(studies.map((w) => [w.slug, <WorkRow key={w.slug} work={w} />]));

  return (
    <div className="pb-8">
      <Band id="work" index="01" title="Flagship Work" className="pt-4 md:pt-6">
        <div className={`${bento} auto-rows-[184px] md:auto-rows-[204px] lg:auto-rows-[224px]`}>
          {flagships.map((w, i) => (
            <FlagshipCard key={w.slug} work={w} cover={flagshipCovers[w.slug]} className={flagshipSpans[i] ?? "col-span-2"} />
          ))}
        </div>
      </Band>

      <Band id="built" index="02" title="Built & Interactive">
        <div className={bento}>
          {liveProducts.map((p, i) => (
            <article key={p} className={`${cardBase} flex flex-col gap-2.5 p-2.5 lg:h-[212px] ${productSpans[i]}`}>
              <MediaBox label="Live product" ratio="16/10" className="lg:aspect-auto lg:h-auto lg:min-h-0 lg:flex-1" />
              <h3 className="min-w-0 truncate px-1.5 pb-1 text-base font-semibold text-fg">{p}</h3>
            </article>
          ))}
          <div className="col-span-2 h-[168px] md:col-span-2 lg:col-span-2">
            <StopwatchWidget />
          </div>
          <div className="col-span-2 h-[168px] md:col-span-1 lg:col-span-2">
            <SubmitWidget />
          </div>
          <article className={`${cardBase} col-span-full flex flex-col gap-3 p-4`}>
            <div className="flex min-w-0 items-center justify-between gap-3">
              <h3 className="min-w-0 truncate text-base font-semibold text-fg">Case Studies &amp; Research</h3>
              <Label className="shrink-0 tabular-nums">{studies.length} entries</Label>
            </div>
            <StudyFilter items={studies} rows={rows} />
          </article>
        </div>
      </Band>

      <Band id="desk" index="03" title="Creative Desk">
        <Bento />
      </Band>
    </div>
  );
}
