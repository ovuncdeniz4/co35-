export const site = {
  name: "Co.35",
  legalName: "Co.35 Limited",
  tagline: "Design • Deliver • Maintain",
  email: "info@co35.co",
  phone: "07846 804780",
  phoneHref: "tel:+447846804780",
  address: "14 Windermere Rd, London, UK",
  location: "London, UK",
  bookingUrl: "https://calendar.app.google/nUANMCcrZrU2a2FR9",
  enquirySubject: "Project Enquiry - Co.35",
  social: {
    facebook: "https://www.facebook.com/Co.35",
    linkedin: "https://www.linkedin.com/company/co-35-design-construction/",
    instagram: "https://www.instagram.com/co35.design",
  },
} as const;

export const navItems = [
  { href: "/#about", label: "about" },
  { href: "/design-studio", label: "design studio" },
  { href: "/project-delivery", label: "project delivery" },
  { href: "/property-maintenance", label: "property maintenance" },
  { href: "/#contact", label: "contact" },
  { href: "/journal", label: "journal" },
] as const;

export const legalLinks = [
  { href: "/cookies-policy", label: "Cookies Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/accessibility-statement", label: "Accessibility Statement" },
] as const;
