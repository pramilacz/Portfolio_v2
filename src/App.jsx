import { useCallback, useEffect, useMemo, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import ExpertiseList from "./components/ExpertiseList";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProcessSection from "./components/ProcessSection";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import ScrollStatement from "./components/ScrollStatement";
import { STICKY_NAV } from "./data/portfolioData";
import { useActiveSection } from "./hooks/useActiveSection";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionIds = useMemo(
    () => ["home", ...STICKY_NAV.map((item) => item.id), "contact"],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
        setScrollProgress(ratio);
        rafId = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Sticky header with orange CTA that slides in smoothly after scrolling past cover */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content">
        {/* Cover page: Burnt-orange poster + cutout portrait + right intro & Résumé sidebar */}
        <Hero onNavigate={handleNavigate} />

        {/* Scroll-scrubbed statement + tech pill strip + 3-col breakdown */}
        <ScrollStatement onNavigate={handleNavigate} />

        {/* Selected Work: Sticky stacking alternating light/dark cards */}
        <Projects />

        {/* Numbered Capabilities (01–05) with right visual cards */}
        <ExpertiseList />

        {/* Development Process (01–04) alternating dark/light editorial cards */}
        <ProcessSection />

        {/* About Me with illustrated portrait */}
        <About />

        {/* Detailed Résumé */}
        <Resume />

        {/* FAQ Accordion */}
        <FaqSection />

        {/* Final Dark Editorial Contact CTA */}
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </>
  );
}
