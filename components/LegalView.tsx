import type { LegalSection } from "@/lib/legal";

export function LegalView({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <main id="main" className="legal">
      <h1>{title}</h1>
      {sections.map((section) => (
        <section className="legal-row" key={section.title}>
          <h2>{section.title}</h2>
          <div>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}
    </main>
  );
}
