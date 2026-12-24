import type { Metadata } from "next";
import { VisitorsView } from "@/components/visitors-view";
import { listMarks } from "@/lib/visitor-store";
import type { SketchMark } from "@/lib/visitor-validate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Visitors · Mohamed Bakuly",
};

export default async function VisitorsPage() {
  let marks: SketchMark[] = [];
  try {
    marks = await listMarks();
  } catch {
    marks = [];
  }
  return <VisitorsView initialMarks={marks} />;
}
