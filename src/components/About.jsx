import { ABOUT_ME, SITE_META } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <Reveal className="ref-heading-row">
          <h2 className="ref-section-title">
            About me<span className="accent-dot">.</span>
          </h2>
          <p className="ref-section-note">
            Software Engineering undergraduate and intern based in Sri Lanka.
          </p>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__portrait-card">
            <span className="about__portrait-tag">
              {SITE_META.location} · ICT Division
            </span>
            <img
              src={SITE_META.heroPortrait}
              alt={`Illustrated portrait of ${SITE_META.name}`}
              className="about__portrait-img"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={100} className="about__body">
            <h3 className="about__lead">{ABOUT_ME.heading}</h3>

            {ABOUT_ME.paragraphs.map((text, idx) => (
              <p key={idx} className="about__text">
                {text}
              </p>
            ))}

            <div className="about__facts">
              {ABOUT_ME.facts.map((fact) => (
                <div key={fact.label}>
                  <span className="about__fact-label">{fact.label}</span>
                  <span className="about__fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
