import { Bone } from "@/components/skeleton";

export default function Loading() {
  return (
    <div className="pb-8 pt-8 md:pt-10" aria-busy="true">
      <p className="sr-only">Loading visitors</p>
      <div className="flex flex-col items-center">
        <Bone className="h-10 w-[172px] rounded-full" />
        <Bone className="mt-4 h-10 w-full max-w-md rounded-md" />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="rounded-[30px] border-2 border-[rgb(171_171_171_/_0.25)] bg-[#0f0f0f] p-2">
            <Bone className="aspect-square w-full rounded-[20px]" />
            <div className="flex flex-col gap-2 px-1 pb-1 pt-2">
              <Bone className="h-5 w-24 rounded-md" />
              <Bone className="h-4 w-40 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
