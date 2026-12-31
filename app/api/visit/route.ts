import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { resolveVisitorCount } from "@/lib/break-ui/get-portfolio";
import { DATA_COOKIE, parseDataMode } from "@/lib/break-ui/mode";
import {
  OWNER_COOKIE,
  VISITOR_COOKIE,
  cookieSecureFromRequest,
  visitorCookieOptions,
  visitorCookieSecret,
} from "@/lib/visitor-cookie";
import { getVisitorCountStore, readVisitorTotal } from "@/lib/visitor-count-store";
import { resolveVisit } from "@/lib/visitor-visit";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

async function fixtureCount(): Promise<number | null> {
  if (process.env.NODE_ENV === "production") return null;
  const mode = parseDataMode((await cookies()).get(DATA_COOKIE)?.value);
  if (mode === "demo") return null;
  return resolveVisitorCount(mode, 0);
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers });
}

export async function GET() {
  try {
    const fixture = await fixtureCount();
    if (fixture !== null) return json({ count: fixture, numbered: false, owner: false });
    const count = await readVisitorTotal(getVisitorCountStore());
    return json({ count, numbered: false, owner: false });
  } catch {
    return json({ error: "Visit count is unavailable." }, 503);
  }
}

export async function POST(request: Request) {
  try {
    const fixture = await fixtureCount();
    if (fixture !== null) return json({ count: fixture, numbered: true, owner: false });

    const jar = await cookies();
    const secret = visitorCookieSecret();
    const result = await resolveVisit({
      visitorCookie: jar.get(VISITOR_COOKIE)?.value,
      ownerCookie: jar.get(OWNER_COOKIE)?.value,
      secret,
      store: getVisitorCountStore(),
      bot: {
        userAgent: request.headers.get("user-agent"),
        purpose: request.headers.get("purpose"),
        secPurpose: request.headers.get("sec-purpose"),
      },
    });

    const response = json({
      count: result.count,
      numbered: result.numbered,
      owner: result.owner,
    });

    if (result.setVisitorCookie) {
      response.cookies.set(
        VISITOR_COOKIE,
        result.setVisitorCookie,
        visitorCookieOptions(cookieSecureFromRequest(request)),
      );
    }

    return response;
  } catch {
    return json({ error: "Visit count is unavailable." }, 503);
  }
}
