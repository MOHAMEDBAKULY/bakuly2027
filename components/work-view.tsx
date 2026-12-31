"use client";

import { Bento } from "@/components/bento";
import { StudyFilter } from "@/components/study-filter";
import { Band, Label, bento, cardBase, cardHover } from "@/components/ui";
import { StopwatchWidget, SubmitWidget } from "@/components/widgets";
import { ShimmerImage } from "@/components/shimmer-image";
import { FlagshipCard, WorkRow } from "@/components/work-card";
import { usePortfolio } from "@/components/break-ui-provider";
import { formatEntryCount } from "@/lib/format";

const flagshipSpans = [
  "col-span-2 row-span-2 md:col-span-3 lg:col-span-2",
  "col-span-2 row-span-2 md:col-span-3 lg:col-span-2",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1 md:col-span-3 lg:col-span-1",
];

export function WorkView() {
  const { flagshipCovers, flagships, liveProducts, studies, studyCovers } = usePortfolio();
  const rows = Object.fromEntries(studies.map((w) => [w.slug, <WorkRow key={w.slug} work={w} cover={studyCovers[w.slug]} />]));

  return (
    <div className="pb-8">
      <Band id="work" index="01" title="Flagship Work" className="pt-4 md:pt-6">
        <div className={`${bento} auto-rows-[184px] md:auto-rows-[204px] lg:auto-rows-[224px]`}>
          {flagships.length === 0 ? (
            <p className="col-span-full px-1 text-sm text-label">No flagship work yet</p>
          ) : (
            flagships.map((w, i) => (
              <FlagshipCard key={w.slug} work={w} cover={flagshipCovers[w.slug]} className={flagshipSpans[i] ?? "col-span-2"} />
            ))
          )}
        </div>
      </Band>

      <Band id="built" index="02" title="Built & Interactive">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-3 lg:gap-4">
          {liveProducts.length === 0 ? (
            <p className="text-sm text-label">No live products yet</p>
          ) : liveProducts.map((product) => (
            <a
              key={product.name}
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardBase} ${cardHover} pressable flex h-full min-w-0 flex-col gap-2.5 p-2.5`}
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-inner">
                <ShimmerImage
                  src={product.image.src}
                  alt={product.image.alt}
                  width={product.image.width}
                  height={product.image.height}
                  className="absolute inset-0 z-[1] h-full w-full object-cover object-top"
                />
              </span>
              <span className="flex min-w-0 items-center justify-between gap-2 px-1.5">
                <h3 title={product.name} className="min-w-0 truncate text-base font-normal text-fg">{product.name}</h3>
                <span aria-hidden="true" className="shrink-0 text-sm text-label">
                  ↗
                </span>
              </span>
              <p className="min-h-[3.75rem] px-1.5 pb-1 text-sm text-label">{product.caption}</p>
              <span className="sr-only">Opens in a new tab</span>
            </a>
          ))}
        </div>
        <div className={`${bento} mt-3 lg:mt-4`}>
          <div className="col-span-2 h-[256px] md:col-span-3 lg:col-span-2">
            <StopwatchWidget />
          </div>
          <div className="col-span-2 h-[256px] md:col-span-3 lg:col-span-2">
            <SubmitWidget />
          </div>
          <article className={`${cardBase} col-span-full flex flex-col gap-3 p-4`}>
            <div className="flex min-w-0 items-center justify-between gap-3">
              <h3 className="min-w-0 truncate text-base font-normal text-fg">Case Studies &amp; Research</h3>
              <Label className="shrink-0 tabular-nums">{formatEntryCount(studies.length)}</Label>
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
