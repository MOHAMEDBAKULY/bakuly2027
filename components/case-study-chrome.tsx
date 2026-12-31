"use client";

import { useEffect, useState } from "react";
import { CaseStudyLink } from "./case-study-link";

const defaultSections = [
  { id: "context", label: "01 Context" },
  { id: "direction", label: "02 Direction & System" },
  { id: "craft", label: "03 Key Screens & Craft" },
  { id: "outcome", label: "04 Outcome" },
] as const;

export function CaseStudyChrome({
  sections = defaultSections,
}: {
  sections?: readonly { id: string; label: string }[];
}) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : Math.min(1, window.scrollY / max));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <>
      <nav
        aria-label="Case study sections"
        className="pointer-events-none fixed top-28 left-[max(1.5rem,env(safe-area-inset-left))] z-10 hidden w-44 lg:block"
      >
        <ol className="pointer-events-auto flex flex-col gap-2">
          {sections.map((section) => {
            const current = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={current ? "true" : undefined}
                  className={`pressable block font-mono text-2xs uppercase tracking-[0.04em] ${current ? "text-fg" : "text-micro hover:text-label"}`}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-28 right-[max(1.25rem,env(safe-area-inset-right))] z-10 hidden h-[42dvh] w-0.5 bg-line-strong lg:block"
      >
        <span
          className="absolute top-0 left-0 w-0.5 origin-top bg-fg"
          style={{ height: "100%", transform: `scaleY(${progress})` }}
        />
      </div>

      <div className="mt-10">
        <CaseStudyLink
          href="/#work"
          className="pressable inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-medium text-fg"
        >
          Back to Work
        </CaseStudyLink>
      </div>
    </>
  );
}
