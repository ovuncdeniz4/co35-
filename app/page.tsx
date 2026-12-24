import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

const ways = [
  {
    href: "/design-studio",
    label: (
      <>
        Design
        <br />
        Studio
      </>
    ),
    image: "/images/card-design.jpg",
    alt: "White plaster with flowing carved waves",
  },
  {
    href: "/project-delivery",
    label: (
      <>
        Project
        <br />
        Delivery
      </>
    ),
    image: "/images/card-delivery.jpg",
    alt: "Stacked pale stones on a quiet surface",
  },
  {
    href: "/property-maintenance",
    label: (
      <>
        Property
        <br />
        Maintenance
      </>
    ),
    image: "/images/card-maintenance.jpg",
    alt: "A vertical stroke of white paint on beige plaster",
  },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero hero-home">
        <Image
          src="/images/hero-home.jpg"
          alt="Sunlit arched corridor in warm plaster"
          width={1536}
          height={1024}
          priority
        />
        <div className="hero-copy">
          <h1>Co.35</h1>
          <p className="hero-kicker">{site.tagline}</p>
          <p className="hero-sub">Thoughtful spaces, carefully delivered.</p>
        </div>
        <div className="hero-cta">
          <Link className="pill" href="/#contact">
            start your project
          </Link>
        </div>
      </section>

      <section className="section" id="about">
        <div className="panel">
          <h2>about Co.35</h2>
          <div className="prose">
            <p>Co.35 is a London-based company working across interior design, project delivery and property maintenance.</p>
            <p>
              Our work moves between design, construction and long-term property care, supporting projects at different
              stages — from spatial planning and interior concepts to delivery, coordination and ongoing support.
            </p>
            <p>
              While these services often connect, they can also stand independently. We contribute where our expertise is
              most valuable, whether shaping a design, supporting a project during construction, or providing reliable
              care for a property over time.
            </p>
            <p>
              At its core, Co.35 brings together a design-led perspective with practical construction knowledge. This
              allows us to approach spaces not only as ideas, but as places that need to be delivered, used and
              maintained.
            </p>
            <p>
              Alongside design and project delivery, we also provide property maintenance services for homeowners,
              landlords and investors seeking reliable long-term support.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="panel">
          <h2 className="ways-title">three ways we work</h2>
        </div>
        <div className="cards">
          {ways.map((way) => (
            <Link className="work-card" href={way.href} key={way.href}>
              <Image src={way.image} alt={way.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="work-card-label">{way.label}</span>
              <span className="card-arrow" aria-hidden="true">
                ↘
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="panel">
          <h2 className="manifesto">
            we design.
            <br />
            we deliver.
            <br />
            we maintain.
          </h2>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="panel">
          <h2>contact</h2>
          <div className="contact-grid">
            <div className="contact-copy">
              <p>
                Have a project in mind?
                <br />
                We’d be happy to hear from you.
              </p>
              <p>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(site.enquirySubject)}`}>{site.email}</a>
              </p>
              <p>
                <a href={site.phoneHref}>{site.phone}</a>
              </p>
              <p>
                <a className="underline" href={site.bookingUrl} target="_blank" rel="noreferrer">
                  Book a complimentary 15-Minute call
                </a>
              </p>
              <p className="location">{site.address}</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
