import Link from "next/link";
import { contact, profile } from "@/lib/content";

type Item = { href: string; text: string; label?: string };

const primary: Item[] = [
  { href: contact.email, text: "Email", label: `Email ${profile.email}` },
  { href: contact.cv, text: "View CV" },
];

const social: Item[] = [
  { href: contact.instagram, text: "Instagram", label: "Instagram profile" },
  { href: contact.twitter, text: "Twitter", label: "Twitter profile" },
  { href: contact.linkedin, text: "LinkedIn", label: "LinkedIn profile" },
];

/* No boxes: the h-10 inline-flex is the tap area (40px below lg). Colour changes are instant. */
const primaryLink = "inline-flex h-10 items-center gap-1 rounded-sm text-sm font-medium text-fg hover:text-body lg:h-8";
const socialLink = "inline-flex h-10 items-center rounded-sm text-xs text-label hover:text-fg lg:h-7";

function ContactLink({ item, className, arrow }: { item: Item; className: string; arrow?: boolean }) {
  const content = (
    <>
      {item.text}
      {arrow && (
        <span aria-hidden="true" className="text-micro">
          ↗
        </span>
      )}
    </>
  );
  return item.href.startsWith("/") ? (
    <Link href={item.href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={item.href} aria-label={item.label} className={className}>
      {content}
    </a>
  );
}

/** Email, CV and socials: one source for the intro card and the footer. */
export function ContactLinks({ variant }: { variant: "card" | "footer" }) {
  if (variant === "card") {
    return (
      <div className="flex flex-col">
        <ul className="flex gap-5">
          {primary.map((item) => (
            <li key={item.text}>
              <ContactLink item={item} className={primaryLink} arrow />
            </li>
          ))}
        </ul>
        <ul className="flex gap-4">
          {social.map((item) => (
            <li key={item.text}>
              <ContactLink item={item} className={socialLink} />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-3 gap-x-4 sm:flex sm:gap-x-5">
      {[...primary, ...social].map((item) => (
        <li key={item.text}>
          <ContactLink item={item} className={`${socialLink} gap-1`} arrow={primary.includes(item)} />
        </li>
      ))}
    </ul>
  );
}
