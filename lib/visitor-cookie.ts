import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

export const VISITOR_COOKIE = "bk_v";
export const OWNER_COOKIE = "bk_owner";
export const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 400;
export const OWNER_COOKIE_MAX_AGE = 60 * 60 * 24 * 400;

const VISITOR_PREFIX = "v1";
const OWNER_PREFIX = "o1";
const DERIVE_LABEL = "bakuly2027-visitor-cookie-v1";

export type VisitorClaim = {
  id: string;
  n: number;
};

function hmacHex(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Cookie HMAC secret. Prefer VISITOR_COOKIE_SECRET. If that env var is unset,
 * derive a secret from BLOB_READ_WRITE_TOKEN so production needs no new env var.
 */
export function visitorCookieSecret(
  env: NodeJS.ProcessEnv = process.env,
): string {
  const explicit = env.VISITOR_COOKIE_SECRET?.trim();
  if (explicit) return explicit;
  const blob = env.BLOB_READ_WRITE_TOKEN?.trim();
  if (blob) return hmacHex(blob, DERIVE_LABEL);
  if (env.NODE_ENV !== "production") return "bakuly2027-dev-visitor-cookie";
  throw new Error("Visitor cookie secret is unavailable");
}

export function newVisitorId(): string {
  return randomUUID();
}

export function signVisitorCookie(claim: VisitorClaim, secret: string): string {
  const payload = `${VISITOR_PREFIX}.${claim.id}.${claim.n}`;
  return `${payload}.${hmacHex(secret, payload)}`;
}

export function verifyVisitorCookie(value: string | undefined, secret: string): VisitorClaim | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 4) return null;
  const [prefix, id, rawN, sig] = parts;
  if (prefix !== VISITOR_PREFIX || !id || !rawN || !sig) return null;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  if (!/^[1-9]\d*$/.test(rawN)) return null;
  const n = Number(rawN);
  if (!Number.isSafeInteger(n) || n < 1) return null;
  const payload = `${prefix}.${id}.${rawN}`;
  if (!safeEqual(sig, hmacHex(secret, payload))) return null;
  return { id, n };
}

export function signOwnerCookie(secret: string): string {
  const payload = `${OWNER_PREFIX}.1`;
  return `${payload}.${hmacHex(secret, payload)}`;
}

export function verifyOwnerCookie(value: string | undefined, secret: string): boolean {
  if (!value) return false;
  const parts = value.split(".");
  if (parts.length !== 3) return false;
  const [prefix, flag, sig] = parts;
  if (prefix !== OWNER_PREFIX || flag !== "1" || !sig) return false;
  const payload = `${prefix}.${flag}`;
  return safeEqual(sig, hmacHex(secret, payload));
}

export function cookieSecureFromRequest(request: Request): boolean {
  if (process.env.VERCEL) return true;
  const url = new URL(request.url);
  if (url.protocol === "https:") return true;
  return request.headers.get("x-forwarded-proto") === "https";
}

export function visitorCookieOptions(secure: boolean) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: VISITOR_COOKIE_MAX_AGE,
  };
}

export function ownerCookieOptions(secure: boolean) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: OWNER_COOKIE_MAX_AGE,
  };
}
