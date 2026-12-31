import { isBotVisit, type BotCheckInput } from "./visitor-bot";
import {
  newVisitorId,
  signOwnerCookie,
  signVisitorCookie,
  verifyOwnerCookie,
  verifyVisitorCookie,
  type VisitorClaim,
} from "./visitor-cookie";
import {
  assignNextVisitorNumber,
  readVisitorTotal,
  type VisitorCountStore,
} from "./visitor-count-store";

export type VisitResult = {
  count: number;
  numbered: boolean;
  owner: boolean;
  setVisitorCookie?: string;
  setOwnerCookie?: string;
};

export type VisitInput = {
  visitorCookie?: string;
  ownerCookie?: string;
  secret: string;
  store: VisitorCountStore;
  bot: BotCheckInput;
  assignIfNew?: boolean;
};

export async function resolveVisit(input: VisitInput): Promise<VisitResult> {
  const owner = verifyOwnerCookie(input.ownerCookie, input.secret);
  const claim = verifyVisitorCookie(input.visitorCookie, input.secret);

  if (owner) {
    const count = claim?.n ?? (await readVisitorTotal(input.store));
    return { count, numbered: false, owner: true };
  }

  if (claim) {
    return { count: claim.n, numbered: true, owner: false };
  }

  if (isBotVisit(input.bot) || input.assignIfNew === false) {
    const count = await readVisitorTotal(input.store);
    return { count, numbered: false, owner: false };
  }

  const n = await assignNextVisitorNumber(input.store);
  const nextClaim: VisitorClaim = { id: newVisitorId(), n };
  return {
    count: n,
    numbered: true,
    owner: false,
    setVisitorCookie: signVisitorCookie(nextClaim, input.secret),
  };
}

export function ownerVisitCookies(secret: string, existingVisitorCookie?: string): {
  ownerCookie: string;
  visitorCookie?: string;
} {
  return {
    ownerCookie: signOwnerCookie(secret),
    visitorCookie: existingVisitorCookie,
  };
}
