import { PROCESS_STEPS } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./ProcessSection.css";

export default function ProcessSection() {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <Reveal className="ref-heading-row">
          <h2 className="ref-section-title">
            From idea to reliable code<span className="accent-dot">.</span>
          </h2>
          <p className="ref-section-note">
            My general software engineering workflow — structured from requirements to tested delivery.
          </p>
        </Reveal>

        <div className="process-grid">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal
              key={step.number}
              delay={idx * 70}
              as="article"
              className={`process-card ${step.surface === "dark" ? "process-card--dark" : ""}`}
            >
              <div className="process-card__top">
                <span className="process-card__num">{step.number}</span>
                <span>{step.phase}</span>
              </div>

              <div>
                <h3 className="process-card__title">{step.title}</h3>
                <p className="process-card__desc">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
