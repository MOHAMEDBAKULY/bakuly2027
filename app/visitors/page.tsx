import type { Metadata } from "next";
import { VisitorsView } from "@/components/visitors-view";
import { resolveVisitorMarks } from "@/lib/break-ui/get-portfolio";
import { readDataMode } from "@/lib/break-ui/server";
import { listMarks } from "@/lib/visitor-store";
import type { SketchMark } from "@/lib/visitor-validate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Visitors · Mohamed Bakuly",
};

export default async function VisitorsPage() {
  const mode = await readDataMode();
  let marks: SketchMark[] = [];
  try {
    marks = await listMarks();
  } catch {
    marks = [];
  }
  return <VisitorsView initialMarks={resolveVisitorMarks(mode, marks)} />;
}
