import { playgroundItems, playgroundSpanClass } from "@/lib/playground";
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
      <div className="playground-bento-wrap">
        <ul className="playground-bento grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-6">
          {playgroundItems.map((item) => (
            <li
              key={item.id}
              className={`relative min-h-0 min-w-0 rounded-xl border border-line bg-inner ${playgroundSpanClass(item.span)}`}
            >
              {item.kind === "video" ? (
                <PlaygroundClip item={item} />
              ) : (
                <div className="absolute inset-0 overflow-hidden rounded-xl">
                  <ShimmerImage
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 z-[1] h-full w-full object-cover"
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
