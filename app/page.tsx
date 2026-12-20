import { BooksCard, PhotosCard, TalksCard } from "@/components/about-cards";
import { Bento } from "@/components/bento";
import { Intro } from "@/components/intro";
import { MediaBox } from "@/components/media-box";
import { StudyFilter } from "@/components/study-filter";
import { Band, Label, bento, cardBase } from "@/components/ui";
import { StopwatchWidget, SubmitWidget } from "@/components/widgets";
import { FlagshipCard, WorkRow } from "@/components/work-card";
import { flagships, liveProducts, studies } from "@/lib/content";

/** Per-card spans for 2 / 3 / 4 columns: big feature, wide, then two squares. */
const flagshipSpans = [
  "col-span-2 row-span-2",
  "col-span-2 md:col-span-1 md:row-span-2 lg:col-span-2 lg:row-span-1",
  "col-span-1",
  "col-span-1 md:col-span-2 lg:col-span-1",
];

const productSpans = ["col-span-1", "col-span-1", "col-span-2 md:col-span-1 lg:col-span-2"];

export default function Home() {
  const rows = Object.fromEntries(studies.map((w) => [w.slug, <WorkRow key={w.slug} work={w} />]));

  return (
    <div className="pb-16">
      <Intro />

      <Band id="work" index="01" title="Flagship Work">
        <div className={`${bento} auto-rows-[184px] md:auto-rows-[204px] lg:auto-rows-[224px]`}>
          {flagships.map((w, i) => (
            <FlagshipCard key={w.slug} work={w} className={flagshipSpans[i]} />
          ))}
        </div>
      </Band>

      <Band id="built" index="02" title="Built & Interactive">
        <div className={bento}>
          {liveProducts.map((p, i) => (
            <article key={p.name} className={`${cardBase} flex flex-col gap-2.5 p-2.5 ${productSpans[i]}`}>
              <MediaBox label="Live product" ratio="16/10" className="lg:aspect-auto lg:h-[136px]" />
              <div className="flex flex-col gap-0.5 px-1.5 pb-1">
                <h3 className="truncate text-base font-semibold text-fg">{p.name}</h3>
                <p className="truncate text-xs text-label">{p.note}</p>
              </div>
            </article>
          ))}
          <div className="col-span-2 h-[168px] md:col-span-2 lg:col-span-2">
            <StopwatchWidget />
          </div>
          <div className="col-span-2 h-[168px] md:col-span-1 lg:col-span-2">
            <SubmitWidget />
          </div>
          <article className={`${cardBase} col-span-full flex flex-col gap-3 p-4`}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-fg">Case Studies &amp; Research</h3>
              <Label>{studies.length} entries</Label>
            </div>
            <StudyFilter items={studies} rows={rows} />
          </article>
        </div>
      </Band>

      <Band id="life" index="03" title="Talks, Life & Books">
        <div className={bento}>
          <PhotosCard className="col-span-2 md:row-span-2" />
          <TalksCard className="col-span-2 md:col-span-1 md:row-span-2 lg:col-span-2 lg:row-span-1" />
          <BooksCard className="col-span-2 md:col-span-3 lg:col-span-2" />
        </div>
      </Band>

      <Band id="desk" index="04" title="Creative Desk">
        <Bento />
      </Band>
    </div>
  );
}
