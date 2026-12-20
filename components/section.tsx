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
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line py-8 md:py-10">
      <h2 id={`${id}-title`} className="mb-4 flex items-center gap-2 text-lg font-semibold md:text-xl">
        <span className="font-mono text-2xs text-mid">{index}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
