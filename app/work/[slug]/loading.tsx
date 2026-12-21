import { Bone } from "@/components/skeleton";

const toc = ["w-24", "w-36", "w-40", "w-24"];

function Block({ withFrame = false }: { withFrame?: boolean }) {
  return (
    <section className="scroll-mt-8 border-t border-line pt-8">
      <Bone className="h-3.5 w-28 rounded-sm" />
      <Bone className="mt-2 h-[26px] w-48 rounded-md" />
      <div className="mt-4 flex flex-col gap-4">
        {withFrame ? <Bone className="aspect-[4/3] w-full rounded-2xl" /> : null}
        <div className="rounded-xl border border-dashed border-line bg-inner px-4 py-4">
          <Bone className="h-3.5 w-24 rounded-sm bg-transparent" />
          <Bone className="mt-2 h-5 w-56 rounded-md bg-transparent" />
        </div>
      </div>
    </section>
  );
}

/** Editorial case-study shell: 740px column, metadata strip, hero frame, desktop TOC and rail. */
export default function Loading() {
  return (
    <article className="min-h-[100dvh] pb-16 pt-6 md:pt-10" aria-busy="true">
      <p className="sr-only">Loading case study</p>
      <header className="mx-auto flex max-w-[740px] flex-col items-center">
        <Bone className="h-3.5 w-24 rounded-sm" />
        <Bone className="mt-3 h-8 w-full max-w-[28rem] rounded-md md:h-10" />
        <Bone className="mt-3 h-4 w-full max-w-[36rem] rounded-md" />
        <Bone className="mt-1 h-4 w-2/3 max-w-[24rem] rounded-md" />
        <div className="mt-5 grid w-full grid-cols-2 gap-3 border-y border-line py-3 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="min-w-0">
              <Bone className="h-3.5 w-14 rounded-sm" />
              <Bone className="mt-1 h-5 w-full rounded-md" />
            </div>
          ))}
        </div>
        <div className="mt-4 grid w-full grid-cols-2 gap-3">
          {Array.from({ length: 4 }, (_, i) => (
            <Bone key={i} className="h-[4.5rem] rounded-2xl" />
          ))}
        </div>
      </header>

      <Bone className="mx-auto mt-6 aspect-[3/2] w-full max-w-[740px] rounded-2xl" />

      <div className="mx-auto mt-10 flex max-w-[740px] flex-col gap-10">
        <Block />
        <Block />
        <Block withFrame />
        <Block />
        <div className="rounded-2xl border border-line bg-card p-4 md:p-5">
          <Bone className="h-3.5 w-24 rounded-sm" />
          <Bone className="mt-2 h-6 w-40 rounded-md" />
        </div>
        <Bone className="mt-10 h-10 w-32 rounded-full" />
      </div>

      <nav aria-hidden="true" className="pointer-events-none fixed top-28 left-[max(1.5rem,env(safe-area-inset-left))] z-10 hidden w-44 lg:block">
        <div className="flex flex-col gap-3">
          {toc.map((width, index) => (
            <Bone key={index} className={`h-3 ${width} rounded-sm`} />
          ))}
        </div>
      </nav>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-28 right-[max(1.25rem,env(safe-area-inset-right))] z-10 hidden h-[42dvh] w-0.5 bg-line-strong lg:block"
      />
    </article>
  );
}
