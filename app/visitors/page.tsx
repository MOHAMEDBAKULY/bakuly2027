import type { Metadata } from "next";
import { VisitorDraw } from "@/components/visitor-draw";

export const metadata: Metadata = { title: "Leave your mark · Mohamed Bakuly" };

export default function VisitorsPage() {
  return <VisitorDraw />;
}
