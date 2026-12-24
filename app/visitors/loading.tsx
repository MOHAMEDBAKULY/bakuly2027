import { Bone } from "@/components/skeleton";
import { cardBase } from "@/components/ui";

export default function Loading() {
  return (
    <div className="visitors-page flex flex-col gap-4 pt-4 md:pt-6" aria-busy="true">
      <p className="sr-only">Loading</p>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-2">
          <Bone className="h-8 w-48 rounded-md md:h-8" />
          <Bone className="h-5 w-full max-w-[28rem] rounded-md" />
          <Bone className="h-3.5 w-32 rounded-sm" />
        </div>
        <Bone className="h-10 w-16 rounded-full lg:h-8" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)]">
        <div className={`${cardBase} flex flex-col gap-3 p-3 sm:p-4`}>
          <Bone className="h-10 w-full rounded-md lg:h-8" />
          <Bone className="h-10 w-full rounded-md lg:h-8" />
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,16rem)]">
            <Bone className="mx-auto aspect-square w-full max-w-[min(100%,calc(100dvh-22rem))] rounded-xl lg:max-w-none" />
            <div className="flex flex-col gap-3">
              <Bone className="h-10 w-full rounded-lg" />
              <Bone className="h-[4.75rem] w-full rounded-lg" />
              <Bone className="h-10 w-full rounded-lg lg:h-8" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Bone className="h-6 w-40 rounded-md" />
          <Bone className="h-5 w-56 rounded-md" />
        </div>
      </div>
    </div>
  );
}
