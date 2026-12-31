const countFormat = new Intl.NumberFormat("en-US");
const pluralRules = new Intl.PluralRules("en");

export function formatCount(n: number): string {
  return countFormat.format(Math.trunc(n));
}

const compactCountFormat = new Intl.NumberFormat("en-US", {
  notation: "compact",
  compactDisplay: "short",
  maximumFractionDigits: 1,
  roundingMode: "floor",
});

/** Counts with 8 or more digits use compact notation. The full value stays available to the caller. */
export function formatVisitorCount(n: number): { display: string; compact: boolean; full: string } {
  const value = Math.trunc(n);
  const full = formatCount(value);
  const compact = Math.abs(value) >= 10_000_000;
  return {
    display: compact ? compactCountFormat.format(value) : full,
    compact,
    full,
  };
}

export function pluralize(count: number, one: string, other: string): string {
  return pluralRules.select(count) === "one" ? one : other;
}

export function formatEntryCount(count: number): string {
  return `${formatCount(count)} ${pluralize(count, "entry", "entries")}`;
}

/** Format a metric for display. Non-finite and out-of-range values are omitted by the caller. */
export function formatMetric(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "NaN" || trimmed === "undefined" || trimmed === "null") return null;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return null;
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);
  }
  const percent = trimmed.match(/^(-?\d+(?:\.\d+)?)%$/);
  if (percent) {
    const n = Number(percent[1]);
    if (!Number.isFinite(n) || n < 0 || n > 100) return null;
    return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n)}%`;
  }
  return trimmed;
}

/** When a metric count is 1, use the singular form of a leading plural noun. */
export function formatMetricDetail(value: string, detail: string): string {
  const n = Number(value.trim());
  if (!Number.isFinite(n) || pluralRules.select(n) !== "one") return detail;
  return detail.replace(/^([A-Za-z]+)s\b/, (word) => (word.endsWith("ss") ? word : word.slice(0, -1)));
}
