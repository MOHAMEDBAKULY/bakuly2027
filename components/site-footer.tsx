"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ContactLinks } from "./contact-links";
import { usePortfolio } from "./break-ui-provider";
import { useSiteView } from "./view-state";
import { getWorkReady, subscribeWorkReady } from "@/lib/work-ready";

export function SiteFooter() {
  const pathname = usePathname();
  const { profile } = usePortfolio();
  const { view } = useSiteView();
  const workReady = useSyncExternalStore(subscribeWorkReady, getWorkReady, () => false);
  const show = pathname === "/" ? view === "work" && workReady : true;
  if (!show) return null;

  return (
    <footer className="site-footer no-print mx-auto max-w-[1280px]">
      <div className="flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 text-xs break-anywhere text-label">
          {profile.name} · {profile.city}
        </p>
        <nav aria-label="Contact">
          <ContactLinks variant="footer" />
        </nav>
      </div>
    </footer>
  );
}
