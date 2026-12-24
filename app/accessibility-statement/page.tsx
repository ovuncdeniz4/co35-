import type { Metadata } from "next";
import { LegalView } from "@/components/LegalView";
import { accessibilitySections } from "@/lib/legal";

export const metadata: Metadata = { title: "Accessibility Statement" };

export default function AccessibilityPage() {
  return <LegalView title="Accessibility Statement" sections={accessibilitySections} />;
}
