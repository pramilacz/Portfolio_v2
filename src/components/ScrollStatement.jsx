import { useEffect, useMemo, useRef, useState } from "react";
import { SCROLL_STATEMENT } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./ScrollStatement.css";

export default function ScrollStatement({ onNavigate }) {
  const headlineRef = useRef(null);
  const [progress, setProgress] = useState(() => {
    if (typeof window === "undefined") return 1;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.15;
  });

  const lineWords = useMemo(
    () => SCROLL_STATEMENT.lines.map((line) => line.split(" ")),
    []
  );

  const totalWords = useMemo(
    () => lineWords.reduce((sum, words) => sum + words.length, 0),
    [lineWords]
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      const node = headlineRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // Scrub from when element enters 88% viewport height to when it reaches 28%
      const start = vh * 0.88;
      const end = vh * 0.24;
      const ratio = (start - rect.top) / (start - end);
      setProgress(Math.min(Math.max(ratio, 0.12), 1));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const litCount = Math.round(progress * totalWords);
  let runningIdx = 0;

  return (
    <section className="scroll-statement" aria-label="Engineering philosophy and stack">
      <div className="container">
        <h2 ref={headlineRef} className="scroll-statement__headline">
          {lineWords.map((words, lIdx) => (
            <span key={lIdx} className="scroll-statement__line">
              {words.map((word, wIdx) => {
                const idx = runningIdx++;
                const isLit = idx < litCount;
                return (
                  <span
                    key={`${lIdx}-${wIdx}`}
                    className={`scroll-statement__word ${isLit ? "is-lit" : ""}`}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        <Reveal className="scroll-statement__strip">
          {SCROLL_STATEMENT.techStrip.map((tech) => (
            <span key={tech.name} className="strip-pill">
              <span className="strip-pill__dot" aria-hidden="true" />
              <span>{tech.name}</span>
              <span className="strip-pill__group">{tech.group}</span>
            </span>
          ))}
        </Reveal>

        <div className="scroll-statement__cols">
          {SCROLL_STATEMENT.columns.map((col, idx) => (
            <Reveal key={col.title} delay={idx * 70}>
              <h3 className="scroll-statement__col-title">{col.title}</h3>
              <p className="scroll-statement__col-body">{col.body}</p>
              {col.linkLabel && (
                <button
                  type="button"
                  className="scroll-statement__inline-link"
                  onClick={() => onNavigate(col.linkTarget)}
                >
                  {col.linkLabel}
                </button>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
