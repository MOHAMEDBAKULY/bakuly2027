import Link from "next/link";
import type { ReactNode } from "react";
import { contact, profile } from "@/lib/content";
import { VisitorMark } from "./visitor-mark";

const primary: { href: string; text: string; label?: string }[] = [
  { href: contact.email, text: profile.email },
  { href: contact.cv, text: "CV", label: "View CV" },
];

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/* Glyphs adapted from Feather (MIT). */
const social: { href: string; name: string; tone: string; icon: ReactNode }[] = [
  {
    href: contact.instagram,
    name: "Instagram",
    tone: "social-instagram",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    href: contact.twitter,
    name: "X",
    tone: "social-x",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: contact.linkedin,
    name: "LinkedIn",
    tone: "social-linkedin",
    icon: (
      <svg {...iconProps}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <path d="M2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: contact.github,
    name: "GitHub",
    tone: "social-github",
    icon: (
      <svg {...iconProps}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
];

/* No boxes: the inline-flex height is the tap area (40px below lg). Colour changes are instant. */
const sizes = {
  card: { text: "text-sm font-medium text-fg hover:text-body", h: "min-h-10 lg:min-h-8" },
  footer: { text: "text-xs text-label hover:text-fg", h: "min-h-10 lg:min-h-7" },
};
/* 40px (32px at lg) square hit area; the negative margin lines the first glyph up with the text above. */
const iconLink =
  "social-icon pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-label lg:h-8 lg:w-8";

/* Thin muted underline; only its colour transitions. */
const underline =
  "underline decoration-micro decoration-1 underline-offset-[3px] transition-[color,text-decoration-color] duration-150 [transition-timing-function:var(--ease-out)] group-hover:decoration-fg group-focus-visible:decoration-fg";

function PrimaryLink({ href, text, label, className }: { href: string; text: string; label?: string; className: string }) {
  const content = <span className={underline}>{text}</span>;
  const cls = `group pressable inline-flex min-w-0 items-center rounded-sm break-anywhere ${className}`;
  return href.startsWith("/") ? (
    <Link href={href} aria-label={label} className={cls}>
      {content}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cls}>
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Email, CV and social icons: one source for the intro card and the footer. */
export function ContactLinks({ variant }: { variant: "card" | "footer" }) {
  const s = sizes[variant];
  const icons = (
    <ul className="-ml-3 flex shrink-0 lg:-ml-2">
      {social.map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} (opens in a new tab)`}
            className={`${iconLink} ${item.tone}`}
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
  const links = (
    <ul className="flex flex-wrap gap-x-5">
      {primary.map((item) => (
        <li key={item.text}>
          <PrimaryLink {...item} className={`${s.text} ${s.h}`} />
        </li>
      ))}
    </ul>
  );
  return variant === "card" ? (
    <div className="flex flex-col">
      {links}
      <div className="visitor-social-row flex min-h-10 min-w-0 items-center justify-between gap-2 lg:min-h-8">
        {icons}
        <VisitorMark />
      </div>
    </div>
  ) : (
    <div className="flex flex-wrap items-center gap-x-5">
      {links}
      {icons}
    </div>
  );
}
