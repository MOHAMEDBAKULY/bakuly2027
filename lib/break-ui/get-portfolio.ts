import { demoPortfolio } from "./demo";
import { portfolioFor } from "./fixtures";
import { isBreakUiEnabled, parseDataMode, type DataMode } from "./mode";
import type { PortfolioData } from "./types";

export function getPortfolio(mode: DataMode = "demo"): PortfolioData {
  if (!isBreakUiEnabled()) return demoPortfolio;
  return portfolioFor(parseDataMode(mode));
}

export function resolveVisitorMarks(mode: DataMode, live: PortfolioData["visitorMarks"]): NonNullable<PortfolioData["visitorMarks"]> {
  const data = getPortfolio(mode);
  if (data.visitorMarks) return data.visitorMarks;
  return live ?? [];
}

export function resolveVisitorCount(mode: DataMode, live: number): number {
  const data = getPortfolio(mode);
  return data.visitorCount ?? live;
}
