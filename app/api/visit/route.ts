import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { resolveVisitorCount } from "@/lib/break-ui/get-portfolio";
import { DATA_COOKIE, parseDataMode } from "@/lib/break-ui/mode";
import { incrementVisitCount, readVisitCount } from "@/lib/visitor-store";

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

export async function GET() {
  try {
    const fixture = await fixtureCount();
    if (fixture !== null) return NextResponse.json({ count: fixture }, { headers });
    const count = await readVisitCount();
    return NextResponse.json({ count }, { headers });
  } catch {
    return NextResponse.json({ error: "Visit count is unavailable." }, { status: 503, headers });
  }
}

export async function POST() {
  try {
    const fixture = await fixtureCount();
    if (fixture !== null) return NextResponse.json({ count: fixture }, { headers });
    const count = await incrementVisitCount();
    return NextResponse.json({ count }, { headers });
  } catch {
    return NextResponse.json({ error: "Visit count is unavailable." }, { status: 503, headers });
  }
}
