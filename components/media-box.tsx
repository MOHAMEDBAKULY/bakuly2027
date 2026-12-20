type Ratio = "16/9" | "16/10" | "4/3" | "1/1" | "3/4" | "fill";

const ratioClass: Record<Ratio, string> = {
  "16/9": "aspect-video",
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
      <span className="absolute left-1.5 top-1.5 bg-surface px-1.5 py-0.5 font-mono text-2xs text-mid">{label}</span>
    </div>
  );
}
