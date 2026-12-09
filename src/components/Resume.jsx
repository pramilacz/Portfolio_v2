import { ArrowUpRight, Download, FileText } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  LEADERSHIP_ENTRIES,
  SITE_META,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from "../data/portfolioData";
import Reveal from "./Reveal";
import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume-section">
      <div className="container">
        <Reveal className="ref-heading-row">
          <h2 className="ref-section-title">
            Résumé<span className="accent-dot">.</span>
          </h2>

          {SITE_META.cvUrl && (
            <div className="resume__actions">
              <a
                href={SITE_META.cvUrl}
                download={SITE_META.cvFileName}
                className="pill-btn pill-btn--dark"
              >
                <span>Download CV</span>
                <span className="pill-btn__circle" aria-hidden="true">
                  <Download size={13} />
                </span>
              </a>

              <a
                href={SITE_META.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--simple pill-btn--outline"
              >
                <FileText size={14} />
                <span>View PDF</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          )}
        </Reveal>

        <div className="resume__groups">
          <Reveal className="resume__group">
            <h3 className="resume__group-label">Experience</h3>
            <div className="resume__entries">
              {EXPERIENCE_ENTRIES.map((exp) => (
                <div key={exp.id} className="resume__entry">
                  <div>
                    <div className="resume__entry-title">{exp.role}</div>
                    <div className="resume__entry-sub">
                      {exp.organization} · {exp.division}
                    </div>
                    <p className="resume__entry-note">{exp.summary}</p>
                  </div>
                  <span className="resume__period resume__period--active">{exp.period}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="resume__group">
            <h3 className="resume__group-label">Education</h3>
            <div className="resume__entries">
              {EDUCATION_ENTRIES.map((edu) => (
                <div key={edu.school} className="resume__entry">
                  <div>
                    <div className="resume__entry-title">{edu.school}</div>
                    <div className="resume__entry-sub">{edu.degree}</div>
                    {edu.note && <div className="resume__entry-note">{edu.note}</div>}
                  </div>
                  <span className="resume__period">{edu.period}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="resume__group">
            <h3 className="resume__group-label">Technologies &amp; Tools</h3>
            <div className="resume__skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="resume__skill-group">
                  <span className="resume__skill-cat">{group.category}</span>
                  <div className="resume__skill-tags">
                    {group.items.map((item) => (
                      <span key={item} className="tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="resume__group">
            <h3 className="resume__group-label">Certifications</h3>
            <div className="resume__entries">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="resume__entry">
                  <div>
                    <div className="resume__entry-title">{cert.title}</div>
                    <div className="resume__entry-sub">{cert.issuer}</div>
                  </div>
                  <span className="resume__period">{cert.year}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="resume__group">
            <h3 className="resume__group-label">Leadership</h3>
            <div className="resume__entries">
              {LEADERSHIP_ENTRIES.map((item) => (
                <div key={item.role} className="resume__entry">
                  <div>
                    <div className="resume__entry-title">{item.role}</div>
                    <div className="resume__entry-sub">{item.organization}</div>
                  </div>
                  <span className="resume__period">{item.period}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="resume__group">
            <h3 className="resume__group-label">Languages</h3>
            <div className="resume__langs">
              {SPOKEN_LANGUAGES.map((lang) => (
                <span key={lang.name}>
                  {lang.name}{" "}
                  <span className="resume__lang-level">— {lang.level}</span>
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
