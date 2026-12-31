/** 2 cols mobile, 3 tablet, 4 desktop; 12px gaps, 16px from lg. */
export const bento = "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4";

export const cardBase = "rounded-2xl border border-line bg-card";
/** Interactive cards: colour changes are instant; only transform/opacity ever animate. */
export const cardHover = "card-hover";

export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const tone = /\btext-(fg|body|label|micro)\b/.test(className) ? "" : "text-micro";
  return <p className={`font-mono text-2xs uppercase tracking-[0.04em] ${tone} ${className}`}>{children}</p>;
}

export function Band({
  id,
  index,
  title,
  children,
  className = "pt-10 md:pt-12",
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={className}>
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <span className="font-mono text-2xs text-micro">{index}</span>
        <h2 id={`${id}-title`} className="min-w-0 text-lg font-medium text-fg md:text-xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}
