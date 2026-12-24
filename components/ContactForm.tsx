"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const services = [
  "Design studio",
  "Project delivery",
  "Property maintenance",
  "Not sure yet",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Interest: ${service}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${site.email}?subject=${encodeURIComponent(site.enquirySubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        I am interested in
        <select name="service" defaultValue="Design studio">
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label>
        Project notes
        <textarea name="message" required placeholder="Tell us about the space, timing and what you need." />
      </label>
      <button className="pill" type="submit">
        send enquiry
      </button>
      <p className="form-note">
        This opens your email app with the enquiry addressed to {site.email}. You can also write to us directly.
      </p>
      {sent ? <p className="form-success">Your email app should now be open with the enquiry ready to send.</p> : null}
    </form>
  );
}
