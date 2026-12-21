import type { ReactNode } from "react";

/** Image tiles: the outer card is the only frame; media is clipped to its radius. */
export const mediaCard = "@container relative min-h-0 overflow-hidden rounded-2xl border border-line bg-card";

const pill =
  "rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,10,13,0.88)] text-[#F2F2F2] shadow-[0_1px_8px_rgb(0_0_0/0.45)] backdrop-blur-md";

/** 40px hit area; visual icon can sit smaller inside. */
export const tileHit =
  "pressable inline-flex h-10 min-w-10 items-center justify-center rounded-full text-[#F2F2F2] hover:bg-[rgba(255,255,255,0.12)] hover:text-white focus-visible:[outline-offset:-2px]";

export function TilePager({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex items-center ${pill} ${className}`}>{children}</div>;
}

export function TileOverlay({
  title,
  category,
  titleAriaLabel,
  children,
}: {
  title: string;
  category?: string;
  titleAriaLabel?: string;
  children?: ReactNode;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[rgba(10,10,13,0.82)] via-[rgba(10,10,13,0.4)] to-transparent"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex min-h-10 flex-col items-stretch gap-1 p-1.5 @[220px]:flex-row @[220px]:items-end @[220px]:gap-1.5">
        <div className={`min-w-0 max-w-full px-2 py-1 @[220px]:flex-1 ${pill}`}>
          {category ? (
            <p className="truncate font-mono text-2xs uppercase tracking-[0.04em] text-[#D4D4D4]">{category}</p>
          ) : null}
          <h3 aria-label={titleAriaLabel} className="truncate text-xs font-normal text-[#F2F2F2]">
            {title}
          </h3>
        </div>
        {children ? <div className="pointer-events-auto self-end">{children}</div> : null}
      </div>
    </>
  );
}
