import Link from "next/link";
import { legalLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="socials">
          <a className="social-pill" href={site.social.facebook} target="_blank" rel="noreferrer">
            FB
          </a>
          <a className="social-pill" href={site.social.linkedin} target="_blank" rel="noreferrer">
            IN
          </a>
          <a className="social-pill" href={site.social.instagram} target="_blank" rel="noreferrer">
            IG
          </a>
        </div>
        <a className="top-btn" href="#top" aria-label="Back to top">
          ↑
        </a>
      </div>
      <div className="footer-bottom">
        <nav className="legal-nav" aria-label="Legal">
          {legalLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="copyright">© 2026 · {site.name}</p>
      </div>
    </footer>
  );
}
