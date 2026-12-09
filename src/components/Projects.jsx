import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import ProjectScreenshot from "./ProjectScreenshot";
import Reveal from "./Reveal";
import "./Projects.css";

export default function Projects() {
  const totalFormatted = String(PROJECTS.length).padStart(2, "0");

  return (
    <section id="work" className="work-section">
      <div className="container">
        <Reveal className="work-section__head">
          <h2 className="ref-section-title">
            Selected work<span className="accent-dot">.</span>
          </h2>
          <p className="ref-section-note">
            Verified full-stack, mobile, and embedded software builds — scrolling smoothly as stacked editorial case sheets.
          </p>
        </Reveal>

        <div className="work-stack">
          {PROJECTS.map((project, index) => {
            const isDark = index % 2 === 1;
            const numberFormatted = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.id}
                className={`work-card ${isDark ? "work-card--dark" : ""}`}
                style={{ "--stack-index": index }}
              >
                <div className="work-card__left">
                  <div className="work-card__top-meta">
                    <span>
                      {numberFormatted} / {totalFormatted}
                    </span>
                    <span>{project.category}</span>
                  </div>

                  <div className="work-card__body">
                    <h3 className="work-card__title">{project.title}</h3>
                    <p className="work-card__subtitle">{project.subtitle}</p>
                    <p className="work-card__desc">{project.description}</p>

                    {project.features && project.features.length > 0 && (
                      <ul className="work-card__features" aria-label={`${project.title} main features`}>
                        {project.features.map((feature) => (
                          <li key={feature} className="work-card__feature">
                            <span className="work-card__feature-dot" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="work-card__tags" aria-label="Technologies used">
                      {project.tech.map((tech) => (
                        <span key={tech} className="work-card__tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="work-card__bottom">
                    <div>
                      <div className="work-card__highlight-val">{project.highlightValue}</div>
                      <div className="work-card__highlight-label">{project.highlightLabel}</div>
                    </div>

                    <div className="work-card__actions">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="pill-btn pill-btn--cyan"
                        >
                          <span>Live Demo</span>
                          <span className="pill-btn__circle" aria-hidden="true">
                            <ArrowUpRight size={14} />
                          </span>
                        </a>
                      )}

                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={`pill-btn ${isDark ? "pill-btn--white" : "pill-btn--dark"}`}
                        >
                          <span>View GitHub</span>
                          <span className="pill-btn__circle" aria-hidden="true">
                            <ArrowRight size={14} />
                          </span>
                        </a>
                      ) : (
                        <span className="work-card__status-pill">
                          <Lock size={12} aria-hidden="true" />
                          <span>{project.statusLabel}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <ProjectScreenshot
                  src={project.image}
                  alt={project.imageAlt}
                  isDark={isDark}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
