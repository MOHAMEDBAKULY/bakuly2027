export function Section({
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
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line py-12 md:py-16">
      <h2 id={`${id}-title`} className="mb-8 flex items-baseline gap-3 text-3xl font-semibold">
        <span className="font-mono text-sm text-mid">{index}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
