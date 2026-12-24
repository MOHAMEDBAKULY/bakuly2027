import { Bone } from "@/components/skeleton";
import { cardBase } from "@/components/ui";

const card = `${cardBase} min-h-0 min-w-0 overflow-hidden`;

/** Same grid as the dashboard hero: 4/12 intro column (~395px) and 8/12 previews (~805px) at 1440. */
export default function Loading() {
  return (
    <div className="min-h-[100dvh] pb-4" aria-busy="true">
      <p className="sr-only">Loading</p>
      <div className="flex justify-center pt-4 md:pt-6">
        <Bone className="h-6 w-[13.5rem] rounded-full" />
      </div>
      <section className="grid gap-3 pt-3 md:pt-4 lg:grid-cols-12 lg:gap-4">
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-4 lg:gap-4">
          <article className={`${cardBase} flex flex-1 flex-col gap-5 p-5`}>
            <div className="flex flex-col gap-2">
              <Bone className="h-8 w-48 rounded-md md:h-8" />
              <Bone className="h-[22px] w-56 rounded-md" />
              <Bone className="h-4 w-40 rounded-md" />
              <Bone className="intro-bio w-full rounded-md" />
            </div>
            <div className="flex flex-col gap-2">
              <Bone className="h-3.5 w-24 rounded-sm" />
              <div className="flex flex-col divide-y divide-line rounded-xl border border-line bg-inner">
                <Bone className="h-9 rounded-none bg-transparent" />
                <Bone className="h-9 rounded-none bg-transparent" />
                <Bone className="h-9 rounded-none bg-transparent" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Bone className="h-3.5 w-24 rounded-sm" />
              <div className="flex flex-col divide-y divide-line rounded-xl border border-line bg-inner">
                <Bone className="h-10 rounded-none bg-transparent lg:h-9" />
                <Bone className="h-10 rounded-none bg-transparent lg:h-9" />
                <Bone className="h-10 rounded-none bg-transparent lg:h-9" />
              </div>
            </div>
            <div className="mt-auto flex flex-col gap-2">
              <span className="h-px bg-line" aria-hidden="true" />
              <Bone className="h-10 w-full rounded-md lg:h-8" />
              <Bone className="h-10 w-40 rounded-md lg:h-8" />
            </div>
          </article>

          <section className="rounded-2xl border border-line bg-card px-3 pt-3">
            <Bone className="h-3.5 w-16 rounded-sm" />
            <div className="marquee">
              <div className="flex">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="marquee-slot">
                    <div className="marquee-logo">
                      <Bone className="h-10 w-10 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-span-8 lg:grid-cols-4 lg:grid-rows-[minmax(0,1fr)_minmax(0,0.75fr)_auto] lg:gap-4">
          <div className={`${card} col-span-2 lg:col-span-3`}>
            <span className="relative block aspect-[16/10] h-full w-full sm:aspect-[2/1] lg:aspect-auto">
              <Bone className="absolute inset-0 rounded-none" />
            </span>
          </div>
          <div className={`${card} row-span-2 lg:row-span-1`}>
            <span className="relative block h-full min-h-40 w-full">
              <Bone className="absolute inset-0 rounded-none" />
            </span>
          </div>
          <div className={`${card} lg:col-span-2`}>
            <span className="relative block aspect-[4/3] h-full w-full sm:aspect-[16/10] lg:aspect-auto">
              <Bone className="absolute inset-0 rounded-none" />
            </span>
          </div>
          <div className={card}>
            <span className="relative block aspect-[4/3] h-full w-full sm:aspect-[16/10] lg:aspect-auto">
              <Bone className="absolute inset-0 rounded-none" />
            </span>
          </div>
          <div className={`${cardBase} relative col-span-2 flex items-center justify-between gap-3 overflow-hidden p-4 lg:col-span-1 lg:flex-col lg:items-start`}>
            <Bone className="h-3.5 w-24 rounded-sm" />
            <Bone className="h-7 w-[8ch] rounded-md" />
          </div>
          <div className={`${cardBase} col-span-2 flex flex-col gap-3 p-3 md:col-span-1 lg:col-span-2`}>
            <div className="flex items-center justify-between gap-2">
              <Bone className="h-6 w-28 rounded-md" />
              <div className="flex gap-1">
                <Bone className="h-10 w-10 rounded-full lg:h-8 lg:w-8" />
                <Bone className="h-10 w-10 rounded-full lg:h-8 lg:w-8" />
              </div>
            </div>
            <Bone className="aspect-[4/3] min-h-[112px] w-full flex-1 rounded-xl lg:aspect-auto" />
          </div>
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1 lg:col-span-2 lg:gap-4">
            <div className={`${cardBase} flex flex-col gap-3 p-4`}>
              <div className="flex items-center justify-between">
                <Bone className="h-6 w-28 rounded-md" />
                <Bone className="h-2 w-16 rounded-full" />
              </div>
              <Bone className="h-9 w-full rounded-md lg:h-8" />
              <Bone className="h-9 w-full rounded-md lg:h-8" />
              <Bone className="h-9 w-full rounded-md lg:h-8" />
            </div>
            <div className={`${cardBase} flex flex-col gap-1 p-4`}>
              <Bone className="h-8 w-16 rounded-md lg:h-6" />
              <Bone className="h-10 w-full rounded-md lg:h-8" />
              <Bone className="h-10 w-full rounded-md lg:h-8" />
              <Bone className="h-10 w-full rounded-md lg:h-8" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
