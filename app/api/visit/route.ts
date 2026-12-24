import { NextResponse } from "next/server";
import { incrementVisitCount, readVisitCount } from "@/lib/visitor-store";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET() {
  try {
    const count = await readVisitCount();
    return NextResponse.json({ count }, { headers });
  } catch {
    return NextResponse.json({ error: "Visit count is unavailable." }, { status: 503, headers });
  }
}

export async function POST() {
  try {
    const count = await incrementVisitCount();
    return NextResponse.json({ count }, { headers });
  } catch {
    return NextResponse.json({ error: "Visit count is unavailable." }, { status: 503, headers });
  }
}
