import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./FaqSection.css";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="faq__layout">
          <Reveal>
            <h2 className="ref-section-title" style={{ marginBottom: 14 }}>
              FAQ<span className="accent-dot">.</span>
            </h2>
            <p className="ref-section-note">
              Straight answers about my tech stack, projects, current learning, and how to connect.
            </p>
          </Reveal>

          <Reveal delay={80} className="faq__list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;
              return (
                <div key={item.question} className={`faq__item ${isOpen ? "is-open" : ""}`}>
                  <button
                    id={triggerId}
                    type="button"
                    className="faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
                  >
                    <span className="faq__question">{item.question}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Plus size={15} />
                    </span>
                  </button>

                  <div id={panelId} role="region" aria-labelledby={triggerId} className="faq__panel">
                    <div className="faq__panel-inner">
                      <p className="faq__answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
