import Image from "next/image";
import Link from "next/link";
import type { ServicePage } from "@/lib/services";

export function ServiceView({ service }: { service: ServicePage }) {
  return (
    <main id="main">
      <section className="hero service-hero">
        <Image
          src={service.hero}
          alt={service.heroAlt}
          width={1800}
          height={1200}
          priority
          className="hero-media"
        />
        <div className="hero-copy">
          <h1>
            {service.titleLines[0]}
            <br />
            {service.titleLines[1]}
          </h1>
        </div>
        <p className="service-tagline">{service.tagline}</p>
      </section>

      <section className="section service-stack">
        <article className="texture-card intro-card">
          <p className="intro-lead">{service.introLead}</p>
          <p className="prose" style={{ marginTop: 0 }}>
            {service.intro}
          </p>
        </article>

        <article className="texture-card">
          <h2>our approach</h2>
          <p className="prose" style={{ marginTop: 0 }}>
            {service.approach}
          </p>
        </article>

        <article className="texture-card">
          <h2>why it matters</h2>
          <p className="prose" style={{ marginTop: 0 }}>
            {service.why}
          </p>
        </article>

        <article className="texture-card">
          <h2>{service.scopeTitle}</h2>
          <ul className="scope-list">
            {service.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="texture-card closing-card">
          <p>{service.closing}</p>
          <Link className="pill" href="/#contact">
            get in touch
          </Link>
        </article>
      </section>
    </main>
  );
}
