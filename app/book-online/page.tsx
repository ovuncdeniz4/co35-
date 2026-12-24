import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a consultation",
  description: "Book a complimentary 15-minute conversation with Co.35.",
};

export default function BookOnlinePage() {
  return (
    <main id="main" className="book-card panel">
      <h1>complimentary 15-minute consultation</h1>
      <div className="prose">
        <p>A brief conversation to explore your project and how we can help.</p>
        <p>
          Every project begins with a conversation. Book a complimentary 15-minute introductory call to share your ideas,
          discuss your requirements and explore how Co.35 can support your project. Available by phone or video call, with
          no obligation.
        </p>
        <p>
          {site.phone}
          <br />
          {site.email}
          <br />
          {site.address}
        </p>
      </div>
      <p style={{ marginTop: 28 }}>
        <a className="pill" href={site.bookingUrl} target="_blank" rel="noreferrer">
          book a call
        </a>
      </p>
    </main>
  );
}
