import { playgroundItems } from "@/lib/playground";
import { PlaygroundClip } from "./playground-clip";
import { ShimmerImage } from "./shimmer-image";

export function PlaygroundView() {
  return (
    <section aria-labelledby="playground-title" className="pb-8 pt-4 md:pt-6">
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <h1 id="playground-title" className="text-lg font-medium text-fg md:text-xl">
          Playground
        </h1>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <ul className="columns-1 gap-3 sm:columns-2 lg:columns-3 lg:gap-4">
        {playgroundItems.map((item) => {
          const labelId = `playground-${item.id}`;
          return (
            <li key={item.id} className="mb-3 break-inside-avoid lg:mb-4">
              <figure>
                {item.kind === "video" ? (
                  <PlaygroundClip item={item} />
                ) : (
                  <div
                    className="relative w-full overflow-hidden rounded-2xl border border-line bg-inner"
                    style={{ aspectRatio: `${item.width} / ${item.height}` }}
                  >
                    <ShimmerImage
                      src={item.src}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 z-[1] h-full w-full object-contain"
                    />
                  </div>
                )}
                <figcaption id={labelId} className="mt-2 text-xs text-label">
                  {item.title}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
