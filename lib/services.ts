export type ServicePage = {
  slug: string;
  title: string;
  titleLines: [string, string];
  tagline: string;
  hero: string;
  heroAlt: string;
  introLead: string;
  intro: string;
  approach: string;
  why: string;
  scopeTitle: string;
  scope: string[];
  closing: string;
  description: string;
};

export const services: ServicePage[] = [
  {
    slug: "design-studio",
    title: "Design Studio",
    titleLines: ["Design", "Studio"],
    tagline: "Spaces shaped with clarity and intent.",
    hero: "/images/hero-design.jpg",
    heroAlt: "Stone plinths and rocks arranged in soft directional light",
    introLead: "Design",
    intro:
      "at Co.35 is approached as a considered and intentional process. We focus on clarity, functionality, and atmosphere, shaping spaces that feel balanced, purposeful, and quietly distinctive.",
    approach:
      "Each project begins with understanding — of the space, the context, and how it will be used. From there, we develop clear and refined design solutions that respond to both practical needs and spatial quality.",
    why: "Good design is not only about how a space looks, but how it works and feels over time. We aim to create environments that are clear, functional, and quietly impactful without excess.",
    scopeTitle: "scope of design",
    scope: [
      "Spatial planning & layout development",
      "Concept design & visual direction",
      "Material, colour & finish selection",
      "Lighting strategy",
      "Furniture and styling direction",
      "Design detailing & technical drawings",
      "Targeted design input for specific areas or interventions",
    ],
    closing: "For full design services or focused design input",
    description:
      "Interior design in London: spatial planning, concept design, materials, lighting and technical drawings.",
  },
  {
    slug: "project-delivery",
    title: "Project Delivery",
    titleLines: ["Project", "Delivery"],
    tagline: "We deliver projects — regardless of where they begin.",
    hero: "/images/hero-delivery.jpg",
    heroAlt: "White cylindrical forms on a stone plinth in warm daylight",
    introLead: "Project delivery",
    intro:
      "at Co.35 is a structured and carefully managed process, focused on clarity, coordination, and control. Whether we step into an existing project or deliver one from the ground up, our role is to ensure every stage is executed with precision and intent.",
    approach:
      "We operate as the central point between design, contractors, and suppliers — aligning all moving parts into a clear and controlled process. Decisions are made deliberately, and execution is continuously monitored on site.",
    why: "A project is only as strong as its execution. Without structure and control, even the best ideas lose their value. We ensure that what is planned is built — accurately, efficiently, and without compromise.",
    scopeTitle: "scope of delivery",
    scope: [
      "Targeted interventions and smaller scale works where needed",
      "Contractor coordination",
      "Site supervision (full or partial)",
      "Procurement & supplier management",
      "Technical detailing & on-site problem solving",
      "Budget and timeline control",
      "Quality assurance",
    ],
    closing: "For projects requiring full delivery or on-site coordination",
    description:
      "Project delivery in London: contractor coordination, site supervision, procurement and quality assurance.",
  },
  {
    slug: "property-maintenance",
    title: "Property Maintenance",
    titleLines: ["Property", "Maintenance"],
    tagline: "Maintained with care. Managed with precision.",
    hero: "/images/hero-maintenance.jpg",
    heroAlt: "Five white paint strokes on a warm beige ground",
    introLead: "Maintenance",
    intro:
      "at Co.35 is approached with the same level of care and attention as design and delivery. We provide ongoing support to ensure that spaces continue to function, perform, and age well over time.",
    approach:
      "We focus on reliability, responsiveness, and long-term thinking — addressing issues early and maintaining a consistent standard across every aspect of the space.",
    why: "Well-maintained spaces retain their quality, function more efficiently, and avoid unnecessary long-term costs. Our role is to ensure continuity — keeping everything running as it should, without disruption.",
    scopeTitle: "scope of maintenance",
    scope: [
      "General property maintenance and repair",
      "Preventative maintenance",
      "Coordination of trades and specialists",
      "Minor works and on-site interventions",
      "Ongoing property care and upkeep",
    ],
    closing: "For ongoing maintenance or one-off support",
    description:
      "Property maintenance in London for homeowners, landlords and investors.",
  },
];

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
