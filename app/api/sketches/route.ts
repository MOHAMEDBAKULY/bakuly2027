import { NextResponse } from "next/server";
import { listMarks, saveMark } from "@/lib/visitor-store";
import { MAX_SKETCH_BYTES, validateMarkFields } from "@/lib/visitor-validate";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET() {
  try {
    const marks = await listMarks();
    return NextResponse.json({ marks }, { headers });
  } catch {
    return NextResponse.json({ error: "The wall is unavailable." }, { status: 503, headers });
  }
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const name = String(form.get("name") ?? "");
    const message = String(form.get("message") ?? "");
    const fieldError = validateMarkFields(name, message);
    if (fieldError) return NextResponse.json({ error: fieldError }, { status: 400, headers });

    const file = form.get("sketch");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Sketch image is required." }, { status: 400, headers });
    }
    if (file.size > MAX_SKETCH_BYTES) {
      return NextResponse.json({ error: "Sketch image is too large." }, { status: 400, headers });
    }
    const png = new Uint8Array(await file.arrayBuffer());
    const mark = await saveMark({ name, message, png });
    return NextResponse.json({ mark }, { headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save the sketch.";
    const status = message.includes("must") || message.includes("Please") || message.includes("too large") || message.includes("PNG")
      ? 400
      : 503;
    return NextResponse.json({ error: message }, { status, headers });
  }
}
