import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_META, STICKY_NAV } from "../data/portfolioData";
import "./Navbar.css";

export default function Navbar({ activeSection, onNavigate }) {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerWidth <= 1024 ? 220 : Math.min(window.innerHeight * 0.72, 620);
      setVisible(window.scrollY > threshold);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNav = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky-nav ${visible || menuOpen ? "sticky-nav--visible" : ""}`}
      aria-label="Sticky site navigation"
    >
      <div className="container sticky-nav__inner">
        <button
          type="button"
          className="sticky-nav__brand"
          onClick={() => handleNav("home")}
        >
          <span>{SITE_META.firstName}</span>
          <span className="accent-dot">.</span>
        </button>

        <div className="sticky-nav__right">
          <nav className="sticky-nav__links" aria-label="Primary navigation">
            {STICKY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`sticky-nav__link ${activeSection === item.id ? "is-active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="pill-btn pill-btn--cyan sticky-nav__cta"
            onClick={() => handleNav("contact")}
          >
            <span>Get in touch</span>
            <span className="pill-btn__circle" aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          </button>

          <button
            type="button"
            className="sticky-nav__mobile-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sticky-nav__drawer">
          <nav className="sticky-nav__drawer-list" aria-label="Mobile navigation">
            {STICKY_NAV.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`sticky-nav__drawer-link ${activeSection === item.id ? "is-active" : ""}`}
              >
                <span>{item.label}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-faint)" }}>
                  0{idx + 1}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("contact")}
              className="sticky-nav__drawer-link"
              style={{ borderBottom: "none", color: "var(--cyan-deep)" }}
            >
              <span>Get in touch</span>
              <ArrowRight size={16} />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
