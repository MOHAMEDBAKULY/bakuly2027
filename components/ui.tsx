/** 2 cols mobile, 3 tablet, 4 desktop; 12px gaps, 16px from lg. */
export const bento = "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4";

export const cardBase = "rounded-2xl border border-line bg-card";
/** Interactive cards: colour changes are instant; only transform/opacity ever animate. */
export const cardHover = "hover:border-line-strong hover:bg-hover";

export function Card({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "article" | "section";
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={`${cardBase} p-4 ${className}`}>{children}</Tag>;
}

export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono text-2xs uppercase tracking-[0.04em] text-micro ${className}`}>{children}</p>;
}

export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex h-6 items-center rounded-full border border-line bg-inner px-2.5 text-xs text-label ${className}`}>
      {children}
    </span>
  );
}

export function Band({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pt-10 md:pt-12">
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <span className="font-mono text-2xs text-micro">{index}</span>
        <h2 id={`${id}-title`} className="text-lg font-semibold text-fg md:text-xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}
