const NAMED_BOTS = [
  "whatsapp",
  "facebookexternalhit",
  "linkedinbot",
  "twitterbot",
  "slackbot",
  "discordbot",
  "telegrambot",
  "googlebot",
  "bingbot",
] as const;

const GENERIC_BOT = /bot|crawler|spider|preview|headless/i;

export type BotCheckInput = {
  userAgent: string | null | undefined;
  purpose?: string | null;
  secPurpose?: string | null;
};

function headerHasPrefetch(value: string | null | undefined): boolean {
  if (!value) return false;
  return value
    .split(/[;,]/)
    .map((part) => part.trim().toLowerCase())
    .some((part) => part === "prefetch" || part.startsWith("prefetch"));
}

export function isBotVisit(input: BotCheckInput): boolean {
  if (headerHasPrefetch(input.purpose) || headerHasPrefetch(input.secPurpose)) return true;
  const ua = input.userAgent?.trim() ?? "";
  if (!ua) return true;
  const lower = ua.toLowerCase();
  if (NAMED_BOTS.some((name) => lower.includes(name))) return true;
  return GENERIC_BOT.test(ua);
}

export function isBotRequest(request: Request): boolean {
  return isBotVisit({
    userAgent: request.headers.get("user-agent"),
    purpose: request.headers.get("purpose"),
    secPurpose: request.headers.get("sec-purpose"),
  });
}
