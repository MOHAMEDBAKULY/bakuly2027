"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type MenuState = "closed" | "open";
type NavLink = { readonly href: string; readonly label: string };

export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [state, setState] = useState<MenuState>("closed");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const open = state === "open";

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [open]);

  const close = (returnFocus: boolean) => {
    setState("closed");
    if (returnFocus) buttonRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== "Tab" || !open || !panelRef.current) return;
    const focusables = [buttonRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(
      (el): el is HTMLElement => el !== null,
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="md:hidden" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setState(open ? "closed" : "open")}
        className="h-10 w-20 border border-line text-xs"
      >
        {open ? "Close" : "Menu"}
      </button>
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="absolute inset-x-0 top-14 border-b border-line bg-surface"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col px-4 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => close(false)} className="flex h-11 items-center text-base">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
