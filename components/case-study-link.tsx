"use client";

import { useSiteView } from "./view-state";

export function CaseStudyLink({
  href,
  className,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">) {
  const { leaveTo } = useSiteView();

  return (
    <a
      href={href}
      className={className}
      {...rest}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        leaveTo(href, { x: event.clientX, y: event.clientY });
      }}
    >
      {children}
    </a>
  );
}
