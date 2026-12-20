type Ratio = "16/10" | "4/3" | "1/1" | "3/4" | "fill";

const ratioClass: Record<Ratio, string> = {
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  fill: "h-full",
};

export function MediaBox({ label, ratio = "16/10" }: { label: string; ratio?: Ratio }) {
  return (
    <div
      className={`${ratioClass[ratio]} relative w-full overflow-hidden border border-line bg-bg print-plain`}
      role="img"
      aria-label={`Wireframe placeholder: ${label}`}
    >
      <svg className="absolute inset-0 h-full w-full text-line" aria-hidden="true" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" />
      </svg>
      <span className="absolute left-2 top-2 bg-surface px-2 py-1 font-mono text-xs text-mid">{label}</span>
    </div>
  );
}
