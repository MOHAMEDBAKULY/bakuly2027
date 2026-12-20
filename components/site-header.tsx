import Link from "next/link";
import { profile } from "@/lib/content";
import { MobileNav } from "./mobile-nav";

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#built", label: "Built" },
  { href: "/#life", label: "Life" },
  { href: "/#desk", label: "Desk" },
  { href: "/cv", label: "CV" },
] as const;

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-20 border-b border-line bg-canvas">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="inline-flex h-10 items-center text-sm font-semibold tracking-[-0.01em] text-fg">
          {profile.name}
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-5 text-xs">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-label hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav links={navLinks} />
      </div>
    </header>
  );
}
