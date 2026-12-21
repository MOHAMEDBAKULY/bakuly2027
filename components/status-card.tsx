/** Intentional empty / upcoming slot. Copy stays editable; it never invents a story. */
export function StatusCard({
  eyebrow = "Coming soon",
  title = "Case study notes pending",
  body,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-inner px-4 py-4">
      <p className="font-mono text-2xs uppercase tracking-[0.04em] text-micro">{eyebrow}</p>
      <p className="mt-2 text-sm font-medium text-fg">{title}</p>
      {body ? <p className="mt-1 text-sm text-body">{body}</p> : null}
    </div>
  );
}
