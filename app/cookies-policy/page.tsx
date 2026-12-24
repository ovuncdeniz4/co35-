import type { Metadata } from "next";
import { LegalView } from "@/components/LegalView";
import { cookiesSections } from "@/lib/legal";

export const metadata: Metadata = { title: "Cookies Policy" };

export default function CookiesPage() {
  return <LegalView title="Cookies Policy" sections={cookiesSections} />;
}
