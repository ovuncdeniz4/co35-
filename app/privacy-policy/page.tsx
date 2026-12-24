import type { Metadata } from "next";
import { LegalView } from "@/components/LegalView";
import { privacySections } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <LegalView title="Privacy Policy" sections={privacySections} />;
}
