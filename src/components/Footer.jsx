import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_META, SOCIAL_LINKS, STICKY_NAV } from "../data/portfolioData";
import "./Footer.css";

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <span className="site-footer__name">
              {SITE_META.name}
              <span className="accent-dot">.</span>
            </span>
            <span className="site-footer__role">
              {SITE_META.titlePrimary} · {SITE_META.location}
            </span>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {STICKY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className="site-footer__link"
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="site-footer__socials">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="site-footer__social-link"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            © {year} {SITE_META.name}. All rights reserved.
          </p>

          <button
            type="button"
            className="site-footer__top-btn"
            onClick={() => onNavigate("home")}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
