export const DATA_MODES = ["demo", "worst", "empty", "one", "huge"] as const;

export type DataMode = (typeof DATA_MODES)[number];

export const DATA_COOKIE = "break-ui-data";
export const DATA_HEADER = "x-break-ui-data";

export function isBreakUiEnabled(): boolean {
  return process.env.NODE_ENV !== "production";
}

export function parseDataMode(value: string | null | undefined): DataMode {
  if (!isBreakUiEnabled()) return "demo";
  if (value === "worst" || value === "empty" || value === "one" || value === "huge") return value;
  return "demo";
}
