import type { Metadata } from "next";
import { LegalView } from "@/components/LegalView";
import { termsSections } from "@/lib/legal";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return <LegalView title="Terms & Conditions" sections={termsSections} />;
}
