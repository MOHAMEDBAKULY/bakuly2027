"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { flushSync } from "react-dom";
import { playEnergyHaloBlast } from "./energy-halo-blast";

export type SiteView = "dashboard" | "work" | "playground" | "posters";

type Origin = { x: number; y: number };

type ViewContextValue = {
  view: SiteView;
  transitioning: boolean;
  go: (view: SiteView, origin?: Origin) => void;
  leaveTo: (href: string, origin?: Origin) => void;
};

const ViewContext = createContext<ViewContextValue | null>(null);

function viewFromHash(hash: string): SiteView {
  const id = hash.replace(/^#/, "");
  if (id === "work") return "work";
  if (id === "playground" || id === "desk") return "playground";
  if (id === "posters") return "posters";
  return "dashboard";
}

/** Views that live in the Playground space, where the dock shows Posters instead of Dashboard and Work. */
export function isPlaygroundSpace(view: SiteView) {
  return view === "playground" || view === "posters";
}

function hashFor(view: SiteView) {
  const search = typeof window === "undefined" ? "" : window.location.search;
  return view === "dashboard" ? `/${search}` : `/${search}#${view}`;
}

function defaultOrigin(): Origin {
  return { x: window.innerWidth * 0.5, y: window.innerHeight * 0.72 };
}

export function ViewProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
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
    if (!window.location.hash && next === "dashboard") {
      history.replaceState({ view: next }, "", `/${window.location.search}`);
    }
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

  const runBlast = useCallback((origin: Origin | undefined, swap: () => void, settled: () => boolean) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setTransitioning(true);
    // Commit the new view synchronously so it is painted inside the blast as soon as it opens.
    void playEnergyHaloBlast(origin ?? defaultOrigin(), () => flushSync(swap), settled).finally(() => {
      lockRef.current = false;
      setTransitioning(false);
    });
  }, []);

  const go = useCallback(
    (next: SiteView, origin?: Origin) => {
      if (pathname !== "/") {
        const target = hashFor(next);
        runBlast(
          origin,
          () => router.push(target),
          () => window.location.pathname === "/" && viewFromHash(window.location.hash) === next,
        );
        return;
      }
      if (next === viewRef.current) {
        window.scrollTo(0, 0);
        return;
      }
      runBlast(origin, () => applyView(next, "push"), () => viewRef.current === next);
    },
    [applyView, pathname, router, runBlast],
  );

  const leaveTo = useCallback(
    (href: string, origin?: Origin) => {
      const target = href.split("#")[0] || "/";
      runBlast(origin, () => router.push(href), () => window.location.pathname === target);
    },
    [router, runBlast],
  );

  const value = useMemo(() => ({ view, transitioning, go, leaveTo }), [view, transitioning, go, leaveTo]);
  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>;
}

export function useSiteView() {
  const ctx = useContext(ViewContext);
  if (!ctx) throw new Error("useSiteView must be used within ViewProvider");
  return ctx;
}
