"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { playPolarVeil } from "./polar-veil";

export type SiteView = "dashboard" | "work" | "playground";

type Origin = { x: number; y: number };

type ViewContextValue = {
  view: SiteView;
  transitioning: boolean;
  go: (view: SiteView, origin?: Origin) => void;
};

const ViewContext = createContext<ViewContextValue | null>(null);

export function viewFromHash(hash: string): SiteView {
  const id = hash.replace(/^#/, "");
  if (id === "work") return "work";
  if (id === "playground" || id === "desk") return "playground";
  return "dashboard";
}

function hashFor(view: SiteView) {
  return view === "dashboard" ? "/" : `/#${view}`;
}

function defaultOrigin(): Origin {
  return { x: window.innerWidth * 0.5, y: window.innerHeight * 0.72 };
}

export function ViewProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [view, setView] = useState<SiteView>("dashboard");
  const [transitioning, setTransitioning] = useState(false);
  const viewRef = useRef(view);
  const lockRef = useRef(false);
  viewRef.current = view;

  const applyView = useCallback((next: SiteView, historyMode: "push" | "replace" | "none") => {
    viewRef.current = next;
    setView(next);
    window.scrollTo(0, 0);
    if (historyMode === "none" || pathname !== "/") return;
    const url = hashFor(next);
    if (historyMode === "push") history.pushState({ view: next }, "", url);
    else history.replaceState({ view: next }, "", url);
  }, [pathname]);

  useLayoutEffect(() => {
    if (pathname !== "/") return;
    const next = viewFromHash(window.location.hash);
    viewRef.current = next;
    setView(next);
    if (!window.location.hash && next === "dashboard") history.replaceState({ view: next }, "", "/");
  }, [pathname]);

  useEffect(() => {
    const sync = () => {
      if (window.location.pathname !== "/") return;
      const next = viewFromHash(window.location.hash);
      if (next === viewRef.current) return;
      viewRef.current = next;
      setView(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const go = useCallback(
    (next: SiteView, origin?: Origin) => {
      if (pathname !== "/") {
        window.location.assign(hashFor(next));
        return;
      }
      if (lockRef.current) return;
      if (next === viewRef.current) {
        window.scrollTo(0, 0);
        return;
      }
      lockRef.current = true;
      setTransitioning(true);
      const point = origin ?? defaultOrigin();
      void playPolarVeil(point, () => applyView(next, "push")).finally(() => {
        window.setTimeout(() => {
          lockRef.current = false;
          setTransitioning(false);
        }, 280);
      });
    },
    [applyView, pathname],
  );

  const value = useMemo(() => ({ view, transitioning, go }), [view, transitioning, go]);
  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>;
}

export function useSiteView() {
  const ctx = useContext(ViewContext);
  if (!ctx) throw new Error("useSiteView must be used within ViewProvider");
  return ctx;
}
