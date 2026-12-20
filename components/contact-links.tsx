import Link from "next/link";
import { contact, profile } from "@/lib/content";

const icon = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "shrink-0",
};

const links = [
  {
    href: contact.email,
    text: "Email",
    label: `Email ${profile.email}`,
    glyph: (
      <svg {...icon}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    href: contact.cv,
    text: "View CV",
    glyph: (
      <svg {...icon}>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
    ),
  },
  {
    href: contact.instagram,
    text: "Instagram",
    label: "Instagram profile",
    glyph: (
      <svg {...icon}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: contact.linkedin,
    text: "LinkedIn",
    label: "LinkedIn profile",
    glyph: (
      <svg {...icon}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </svg>
    ),
  },
];

const styles = {
  card: {
    list: "grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2",
    link: "inline-flex h-10 w-full min-w-0 items-center gap-2 rounded-xl border border-line bg-inner px-3 text-xs text-fg hover:border-line-strong hover:bg-hover",
  },
  footer: {
    list: "grid grid-cols-2 gap-x-4 sm:flex sm:gap-x-1",
    link: "inline-flex h-10 items-center gap-2 rounded-lg px-2 text-xs text-label hover:text-fg",
  },
};

/** Email, CV, Instagram, LinkedIn: one source for the intro card and the footer. */
export function ContactLinks({ variant }: { variant: keyof typeof styles }) {
  const s = styles[variant];
  return (
    <ul className={s.list}>
      {links.map((l) => (
        <li key={l.text} className="min-w-0">
          {l.href.startsWith("/") ? (
            <Link href={l.href} className={s.link}>
              {l.glyph}
              {l.text}
            </Link>
          ) : (
            <a href={l.href} aria-label={l.label} className={s.link}>
              {l.glyph}
              <span className="truncate">{l.text}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
