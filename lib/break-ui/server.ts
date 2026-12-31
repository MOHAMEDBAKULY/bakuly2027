import { headers } from "next/headers";
import { getPortfolio } from "./get-portfolio";
import { DATA_HEADER, parseDataMode, type DataMode } from "./mode";
import type { PortfolioData } from "./types";

export async function readDataMode(): Promise<DataMode> {
  if (process.env.NODE_ENV === "production") return "demo";
  const value = (await headers()).get(DATA_HEADER);
  return parseDataMode(value);
}

export async function readPortfolio(): Promise<PortfolioData> {
  return getPortfolio(await readDataMode());
}
