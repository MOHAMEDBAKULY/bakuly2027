"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { getPortfolio } from "@/lib/break-ui/get-portfolio";
import type { DataMode } from "@/lib/break-ui/mode";
import type { PortfolioData } from "@/lib/break-ui/types";

const BreakUiContext = createContext<PortfolioData | null>(null);

export function BreakUiProvider({
  mode,
  children,
}: {
  mode: DataMode;
  children: ReactNode;
}) {
  const data = useMemo(() => getPortfolio(mode), [mode]);
  return <BreakUiContext.Provider value={data}>{children}</BreakUiContext.Provider>;
}

export function usePortfolio(): PortfolioData {
  const value = useContext(BreakUiContext);
  if (!value) return getPortfolio("demo");
  return value;
}
