"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/lib/content";
import { ContactLinks } from "./contact-links";
import { useSiteView } from "./view-state";

export function SiteFooter() {
  const pathname = usePathname();
  const { view } = useSiteView();
  const show = pathname === "/" ? view === "work" : true;
  if (!show) return null;

  return (
    <footer className="no-print mx-auto max-w-[1280px] px-4 md:px-8">
      <div className="flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-label">
          {profile.name} · {profile.city}
        </p>
        <nav aria-label="Contact">
          <ContactLinks variant="footer" />
        </nav>
      </div>
    </footer>
  );
}
