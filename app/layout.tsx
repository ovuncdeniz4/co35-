import type { Metadata } from "next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const display = Wix_Madefor_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

const text = Wix_Madefor_Text({
  subsets: ["latin"],
  variable: "--font-text",
});

export const metadata: Metadata = {
  title: {
    default: "Co.35 | Design • Deliver • Maintain | Interior Design, Renovation & Property Services | London",
    template: "%s | Co.35",
  },
  description:
    "Co.35 is a London studio working across interior design, project delivery and property maintenance.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" id="top">
      <head>
        <meta property="og:title" content="Co.35" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${display.variable} ${text.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
