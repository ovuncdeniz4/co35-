export type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const termsSections: LegalSection[] = [
  {
    title: "Introduction",
    paragraphs: [
      "These Terms & Conditions outline the rules and regulations for the use of Co.35 Limited’s website.",
      "By accessing this website, you agree to comply with these terms. If you do not agree, please do not use this site.",
    ],
  },
  {
    title: "Use of Website",
    paragraphs: ["This website is intended to provide general information about our services.", "You agree not to:"],
    bullets: [
      "Use the website in any way that may cause damage or disruption",
      "Attempt to gain unauthorized access to any part of the site",
      "Use the content for unlawful purposes",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "All content on this website, including text, graphics, and branding, is the property of Co.35 Limited unless otherwise stated.",
      "You may not reproduce, distribute, or use any content without prior written consent.",
    ],
  },
  {
    title: "Services Disclaimer",
    paragraphs: [
      "The information provided on this website is for general guidance only and does not constitute a binding offer or contract.",
      "All services are subject to separate agreements and project-specific terms.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "Co.35 Limited will not be held liable for any loss or damage arising from the use of this website or reliance on its content.",
    ],
  },
  {
    title: "External Links",
    paragraphs: [
      "This website may include links to third-party websites. We are not responsible for their content or practices.",
    ],
  },
  {
    title: "Changes to These Terms",
    paragraphs: ["We may update these Terms & Conditions from time to time. Changes will be posted on this page."],
  },
  {
    title: "Contact",
    paragraphs: ["For any questions, please contact:", "Co.35 Limited", "info@co35.co"],
  },
];

export const privacySections: LegalSection[] = [
  {
    title: "Introduction",
    paragraphs: [
      "At Co.35 Limited, we are committed to protecting your privacy and handling your personal data with care and transparency. This policy outlines how we collect, use, and safeguard information when you visit our website or contact us.",
    ],
  },
  {
    title: "Information & Use",
    paragraphs: [
      "We may collect personal details such as your name, email address, and any information you choose to share when contacting us.",
      "This information is used to respond to enquiries, manage our services, and improve the overall experience of our website. We may also collect basic technical data such as IP address and browser type for analytical purposes.",
    ],
  },
  {
    title: "Data & Privacy",
    paragraphs: [
      "We do not sell or rent your personal data. Information may be shared with trusted third parties only where necessary to deliver our services.",
      "We take appropriate measures to ensure your data is stored securely and retained only for as long as required.",
    ],
  },
  {
    title: "Your Rights",
    paragraphs: [
      "You have the right to access, correct, or request deletion of your personal data, as well as to object to or restrict its use.",
      "To exercise any of these rights, please contact us directly.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "For any questions regarding this policy or how your data is handled, please contact:",
      "Co.35 Limited",
      "info@co35.co",
    ],
  },
];

export const cookiesSections: LegalSection[] = [
  {
    title: "What Are Cookies",
    paragraphs: [
      "Cookies are small text files stored on your device when you visit a website. They help websites function properly and improve user experience.",
    ],
  },
  {
    title: "How We Use Cookies",
    paragraphs: ["We use cookies to:"],
    bullets: [
      "Ensure the website functions correctly",
      "Understand how visitors interact with the site",
      "Improve performance and usability",
    ],
  },
  {
    title: "Types of Cookies We Use",
    paragraphs: [],
    bullets: [
      "Essential cookies — required for basic functionality of the website",
      "Analytics cookies — help us understand how the site is used, where applicable",
    ],
  },
  {
    title: "Managing Cookies",
    paragraphs: [
      "You can control or disable cookies through your browser settings. Please note that disabling cookies may affect how the website functions.",
    ],
  },
  {
    title: "Updates",
    paragraphs: ["We may update this Cookies Policy from time to time. Any changes will be posted on this page."],
  },
];

export const accessibilitySections: LegalSection[] = [
  {
    title: "Accessibility",
    paragraphs: [
      "At Co.35 Limited, we are committed to making our website as accessible and user-friendly as possible.",
      "We aim to provide a clear, simple, and consistent experience across all pages, ensuring content is easy to navigate and read on different devices.",
      "While we strive to maintain accessibility standards, some areas of the site may still be in development. We are continuously working to improve usability and accessibility.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "If you experience any difficulty accessing content or have suggestions for improvement, please contact us at:",
      "Co.35 Limited",
      "info@co35.co",
    ],
  },
];
