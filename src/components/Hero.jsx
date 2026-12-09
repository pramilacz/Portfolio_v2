import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Camera } from "lucide-react";
import { HERO_NAV, SITE_META } from "../data/portfolioData";
import "./Hero.css";

export default function Hero({ onNavigate }) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        setParallaxY(y * 0.08);
        rafId = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="home" className="cover-hero" aria-label="Introduction cover">
      {/* SINGLE UNIFIED 97% WIDE SPLIT HERO SHELL (72% Cyan Left + 28% White Right) */}
      <div className="hero-shell">
        {/* LEFT 72% — DOMINANT CYAN POSTER PANEL */}
        <div className="hero-left">
          <button
            type="button"
            className="hero-brand hero-animate"
            style={{ animationDelay: "40ms" }}
            onClick={() => onNavigate("home")}
            aria-label="Pramila Chamuditha home"
          >
            <span className="hero-brand__avatar">
              {SITE_META.heroPortrait ? (
                <img src={SITE_META.heroPortrait} alt="" aria-hidden="true" />
              ) : (
                <span style={{ fontSize: 12, fontWeight: 700, color: "#22D3EE" }}>P</span>
              )}
            </span>
            <span className="hero-brand__name">{SITE_META.firstName}</span>
          </button>

          {/* OVERSIZED "PRAMILA" WHITE TYPOGRAPHY BEHIND PORTRAIT */}
          <div className="hero-poster" aria-hidden="true">
            <div
              className="hero-poster__wrap"
              style={{ transform: `translateY(calc(-4% + ${parallaxY * 0.5}px))` }}
            >
              <span className="hero-poster__tag hero-poster__tag--open">&lt;h1&gt;</span>
              <span className="hero-poster__word">{SITE_META.posterWord}</span>
              <span className="hero-poster__tag hero-poster__tag--close">&lt;/h1&gt;</span>
            </div>
          </div>

          {/* PROMINENT FOREGROUND PORTRAIT OVERLAPPING TYPOGRAPHY */}
          <div className="hero-portrait-layer">
            {SITE_META.heroPortrait ? (
              <img
                src={SITE_META.heroPortrait}
                alt={`Portrait of ${SITE_META.name}`}
                className="hero-portrait-img hero-portrait-enter"
                style={{ transform: `translateY(${parallaxY * 0.22}px)` }}
              />
            ) : (
              <div
                className="hero-portrait-placeholder"
                role="img"
                aria-label="Replaceable portrait placeholder for Pramila Chamuditha"
              >
                <Camera size={24} aria-hidden="true" />
                <span>Portrait Slot</span>
              </div>
            )}
          </div>

          {/* BOTTOM-LEFT IDENTITY, CTA BUTTONS & WORKPLACE */}
          <div className="hero-left__footer hero-animate" style={{ animationDelay: "180ms" }}>
            <div className="hero-left__eyebrow">
              <span className="hero-left__eyebrow-line" aria-hidden="true" />
              <span>{SITE_META.heroSubtitleTag}</span>
            </div>

            <h1
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
              }}
            >
              {SITE_META.name} — {SITE_META.titlePrimary} and {SITE_META.titleSecondary}
            </h1>

            <div className="hero-left__actions">
              <button
                type="button"
                className="pill-btn pill-btn--white"
                onClick={() => onNavigate("work")}
              >
                <span>View my work</span>
                <span className="pill-btn__circle" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              </button>

              <button
                type="button"
                className="hero-left__ghost-link"
                onClick={() => onNavigate("contact")}
              >
                Get in touch
              </button>
            </div>

            <div className="hero-left__org-pill">
              <span className="live-dot" aria-hidden="true" />
              <span>
                {SITE_META.currentRole.organization} – {SITE_META.currentRole.division}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT 28% — NESTED WHITE CONTENT PANEL */}
        <aside className="hero-right">
          <nav
            className="hero-right__nav hero-animate"
            style={{ animationDelay: "80ms" }}
            aria-label="Hero navigation"
          >
            {HERO_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className="hero-right__nav-link"
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <p className="hero-right__intro hero-animate" style={{ animationDelay: "160ms" }}>
            Hi, I&apos;m <span className="hero-right__highlight">Pramila</span>. I build{" "}
            <span className="hero-right__highlight">modern, reliable</span> web applications for
            real-world impact.
          </p>

          <div className="hero-resume hero-animate" style={{ animationDelay: "240ms" }}>
            <span className="hero-resume__label">Résumé</span>

            <div className="hero-resume__card">
              <div>
                <div className="hero-resume__name">{SITE_META.name}</div>
                <div className="hero-resume__role">
                  {SITE_META.currentRole.title} · Prime Minister&apos;s Office –{" "}
                  {SITE_META.currentRole.division}
                </div>
              </div>

              {SITE_META.cvUrl && (
                <a
                  href={SITE_META.cvUrl}
                  download={SITE_META.cvFileName}
                  className="hero-resume__download"
                >
                  <span>Download CV</span>
                  <span className="hero-resume__download-circle" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </a>
              )}
            </div>

            <div className="hero-resume__meta">
              {SITE_META.cvUrl && (
                <a
                  href={SITE_META.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-resume__pdf-link"
                >
                  <span>View PDF · 2 Pages</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
              <div className="hero-resume__status">
                <span className="live-dot" aria-hidden="true" />
                <span>{SITE_META.currentRole.status}</span>
              </div>
              <div className="hero-resume__sub-status">
                ICT Division · {SITE_META.location}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
