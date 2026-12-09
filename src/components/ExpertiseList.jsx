import { CAPABILITIES } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./ExpertiseList.css";

export default function ExpertiseList() {
  return (
    <section id="expertise" className="capabilities-section">
      <div className="container">
        <Reveal className="ref-heading-row">
          <h2 className="ref-section-title">
            Technical expertise<span className="accent-dot">.</span>
          </h2>
          <p className="ref-section-note">
            Five core engineering areas I practice across full-stack web apps, APIs, and relational databases.
          </p>
        </Reveal>

        <div className="capabilities-list">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.number} delay={idx * 50} as="article" className="capability-row">
              <div className="capability-row__title-wrap">
                <span className="capability-row__num">
                  {cap.number} / {cap.total}
                </span>
                <h3 className="capability-row__title">{cap.title}</h3>
              </div>

              <div className="capability-row__copy">
                <p className="capability-row__desc">{cap.description}</p>
                <div className="capability-row__tools">
                  {cap.tools.map((tool) => (
                    <span key={tool} className="tech-pill">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="capability-row__card" style={{ background: cap.tone }} aria-hidden="true">
                <div className="capability-row__card-grid" />
                <span className="capability-row__card-top">{cap.tools.slice(0, 2).join(" · ")}</span>
                <span className="capability-row__card-pill">
                  {cap.number} / {cap.total}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
