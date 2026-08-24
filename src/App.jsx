import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Download,
  ChevronUp,
  Code2,
  Terminal,
  Database,
  Globe2,
  Cpu,
  GitBranch,
  Menu,
  X,
  ArrowRight,
  GraduationCap,
  Award,
  Send,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Boxes,
  Wrench,
  Sun,
  Moon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/* -------------------------------------------------------------------------- */

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const ROLES = [
  "Software Engineering Undergraduate",
  "Full-Stack Developer",
  "Problem Solver",
  "AI Enthusiast",
];

const SOCIALS = [
  { icon: GitBranch, href: "https://github.com/pramilacz", label: "GitHub" },
  { icon: Globe2, href: "https://linkedin.com/in/pramila-chamuditha", label: "LinkedIn" },
  { icon: Mail, href: "mailto:pramilacz2003@gmail.com", label: "Email" },
];

const STATS = [
  { label: "Projects built", value: 4, suffix: "+" },
  { label: "Certifications", value: 4, suffix: "" },
  { label: "Leadership roles", value: 3, suffix: "" },
  { label: "Years learning to code", value: 3, suffix: "+" },
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: Code2,
    items: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "HTML", level: 88 },
      { name: "CSS", level: 82 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    title: "Frameworks",
    icon: Layers,
    items: [
      { name: "Flask", level: 80 },
      { name: "React", level: 75 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: [
      { name: "SQLite", level: 78 },
      { name: "SQLAlchemy", level: 72 },
      { name: "Firebase", level: 74 },
    ],
  },
  {
    title: "Authentication",
    icon: ShieldCheck,
    items: [{ name: "Google OAuth 2.0", level: 76 }],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: [
      { name: "Git", level: 82 },
      { name: "GitHub", level: 84 },
      { name: "VS Code", level: 90 },
      { name: "Android Studio", level: 70 },
    ],
  },
  {
    title: "Practices",
    icon: Boxes,
    items: [
      { name: "REST APIs", level: 80 },
      { name: "OOP", level: 83 },
      { name: "Agile", level: 74 },
    ],
  },
];

const PROJECTS = [
  {
    id: "uniwork",
    title: "UniWork Sri Lanka",
    category: "Web",
    description:
      "Engineered a scalable full-stack micro-gig marketplace connecting university students with corporate clients, powered by a multi-agent LLM backend for dynamic, personalized task recommendations.",
    tech: ["Next.js", "React Native", "Firebase", "Google OAuth"],
    github: "Undergoing development",
    demo: null,
  },
  {
    id: "lankasmartmart",
    title: "LankaSmartMart",
    category: "Mobile",
    description:
      "An Android supermarket shopping application with product browsing, a shopping cart, a Firebase backend, and real-time order tracking.",
    tech: ["Java", "Android", "Firebase"],
    github: "https://github.com/pramilacz/lankasmartmart",
    demo: null,
  },
  {
    id: "applytrack",
    title: "ApplyTrack",
    category: "Web",
    description:
      "A full-stack internship tracking platform with Google OAuth authentication, curated internship listings, a live analytics dashboard, and a public landing page.",
    tech: ["Python", "Flask", "SQLite", "Google OAuth", "Railway"],
    github: "https://github.com/pramilacz/applytrack",
    demo: null,
  },
  
  {
    id: "vaultx",
    title: "VaultX",
    category: "Web",
    description:
      "A responsive React game store featuring category filtering, product listings, and a polished, modern storefront UI.",
    tech: ["React", "JavaScript"],
    github: "https://github.com/pramilacz/vaultx",
    demo: null,
  },
  {
    id: "mimo",
    title: "Mimo Study Robot",
    category: "AI & Embedded",
    description:
      "An AI-assisted embedded study robot that pairs hardware control with intelligent, interactive learning support.",
    tech: ["Python", "Embedded Systems"],
    github: null,
    demo: null,
  },
];

const FILTERS = ["All", "Web", "Mobile", "AI & Embedded"];

const ACHIEVEMENTS = [
  {
    role: "Director — Membership Development Avenue",
    org: "Rotaract Club of SLTC Research University",
    period: "2025 – 2026",
  },
  {
    role: "Member — Logistics Team",
    org: "Master Designer V3 Program",
    period: "2026",
  },
  {
    role: "Member — People Management Avenue",
    org: "AIESEC Club of SLTC Research University",
    period: "2023 – 2024",
  },
];

const CERTIFICATIONS = [
  { title: "Python Programming", org: "University of Moratuwa" },
  { title: "Python for Beginners", org: "University of Moratuwa" },
  { title: "Web Designing", org: "University of Moratuwa" },
  { title: "Introduction to Software Quality Assurance", org: "University of Moratuwa" },
];

const SOFT_SKILLS = [
  "Communication",
  "Problem Solving",
  "Adaptability",
  "Teamwork",
  "Work Ethic",
  "Time Management",
];

const LANGUAGES = [
  { name: "Sinhala", level: "Native" },
  { name: "English", level: "Professional" },
];

const EDUCATION = [
  {
    school: "SLTC Research University",
    degree: "BSc (Hons) Software Engineering",
    period: "2023 – 2027",
    note: "Currently reading",
  },
  {
    school: "R/Sivali Central College",
    degree: "G.C.E. Ordinary & Advanced Level",
    period: "2014 – 2022",
    note: null,
  },
];

const FLOATING_ICONS = [Code2, Terminal, Database, Globe2, Cpu, GitBranch];

/* -------------------------------------------------------------------------- */
/*  SMALL UTILITIES                                                           */
/* -------------------------------------------------------------------------- */

function useInView(options = { threshold: 0.25 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
}

function Counter({ target, suffix = "", duration = 1400, start }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    let raf;
    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  ROOT COMPONENT                                                            */
/* -------------------------------------------------------------------------- */

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState("All");
  const [contactStatus, setContactStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const sectionRefs = useRef({});

  /* ---- loading screen ---- */
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300);
    return () => clearTimeout(t);
  }, []);

  /* ---- scroll progress + back to top ---- */
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height > 0 ? (scrollTop / height) * 100 : 0);
      setShowBackToTop(scrollTop > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- scroll spy ---- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [loading]);

  /* ---- typing animation (type full role, pause, erase, move to next role) ---- */
  const [typingPhase, setTypingPhase] = useState("typing"); // "typing" | "pausing" | "erasing"

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (typingPhase === "typing") {
      if (typedText.length < current.length) {
        timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setTypingPhase("erasing"), 1600);
      }
    } else if (typingPhase === "erasing") {
      if (typedText.length > 0) {
        timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length - 1)), 28);
      } else {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setTypingPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [typedText, typingPhase, roleIndex]);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  }, []);

  const [statsRef, statsInView] = useInView();

  const filteredProjects =
    projectFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setContactStatus("sending");
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    setTimeout(() => {
      window.location.href = `mailto:pramilacz2003@gmail.com?subject=${subject}&body=${body}`;
      setContactStatus("sent");
      setTimeout(() => setContactStatus("idle"), 4000);
    }, 700);
  };

  return (
    <div className="pf-root" data-theme={theme}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');

        .pf-root {
          --bg: #0F172A;
          --bg-rgb: 15,23,42;
          --bg-soft: #111C33;
          --card: rgba(var(--ink-rgb),0.045);
          --card-border: rgba(var(--ink-rgb),0.09);
          --card-border-hover: rgba(148,163,255,0.35);
          --blue: #3B82F6;
          --purple: #8B5CF6;
          --cyan: #22D3EE;
          --text-hi: #F1F5F9;
          --text-mid: #CBD5E1;
          --text-lo: #8797B2;
          --ink-rgb: 255,255,255;
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--text-mid);
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
          transition: background .35s ease, color .35s ease;
        }
        .pf-root[data-theme="light"] {
          --bg: #F4F6FB;
          --bg-rgb: 244,246,251;
          --bg-soft: #E9EDF5;
          --card: rgba(15,23,42,0.035);
          --card-border: rgba(15,23,42,0.10);
          --card-border-hover: rgba(59,130,246,0.35);
          --blue: #2563EB;
          --purple: #7C3AED;
          --cyan: #0E7490;
          --text-hi: #0F172A;
          --text-mid: #3B4A63;
          --text-lo: #64748B;
          --ink-rgb: 15,23,42;
        }
        .pf-root h1, .pf-root h2, .pf-root h3, .pf-root h4 {
          font-family: 'Poppins', sans-serif;
          color: var(--text-hi);
          margin: 0;
        }
        .pf-grad-text {
          background: linear-gradient(100deg, var(--blue), var(--purple) 60%, var(--cyan));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .pf-glass {
          background: var(--card);
          border: 1px solid var(--card-border);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-radius: 20px;
          transition: border-color .3s ease, transform .3s ease, box-shadow .3s ease;
        }
        .pf-glass:hover {
          border-color: var(--card-border-hover);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -20px rgba(59,130,246,0.25);
        }
        .pf-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 26px; border-radius: 999px; font-weight: 600; font-size: 14px;
          cursor: pointer; border: 1px solid transparent; transition: all .25s ease;
          font-family: 'Inter', sans-serif;
        }
        .pf-btn-primary {
          background: linear-gradient(100deg, var(--blue), var(--purple));
          color: #fff;
        }
        .pf-btn-primary:hover { filter: brightness(1.12); transform: translateY(-2px); box-shadow: 0 12px 30px -10px rgba(139,92,246,0.55); }
        .pf-btn-ghost {
          background: rgba(var(--ink-rgb),0.03);
          border-color: rgba(var(--ink-rgb),0.14);
          color: var(--text-hi);
        }
        .pf-btn-ghost:hover { border-color: var(--cyan); color: var(--cyan); transform: translateY(-2px); }

        .pf-section { padding: 110px 24px; max-width: 1180px; margin: 0 auto; position: relative; }
        @media (max-width: 768px) { .pf-section { padding: 80px 20px; } }

        .pf-eyebrow {
          font-size: 12px; letter-spacing: 3px; text-transform: uppercase;
          color: var(--cyan); font-weight: 600; margin-bottom: 10px; display: block;
        }

        @keyframes pf-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-22px) rotate(6deg); }
        }
        @keyframes pf-blink { 50% { opacity: 0; } }
        @keyframes pf-spin { to { transform: rotate(360deg); } }
        @keyframes pf-pulse-ring {
          0% { transform: scale(0.9); opacity: 0.7; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes pf-fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pf-fade-up { animation: pf-fade-up .8s ease both; }

        .pf-nav-link { position: relative; padding: 6px 2px; cursor: pointer; font-size: 14px; font-weight: 500; color: var(--text-lo); transition: color .2s; background: none; border: none; }
        .pf-nav-link:hover { color: var(--text-hi); }
        .pf-nav-link.active { color: var(--text-hi); }
        .pf-nav-link.active::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: -8px; height: 2px;
          background: linear-gradient(90deg, var(--blue), var(--purple));
          border-radius: 2px;
        }

        .pf-skillbar-track { width: 100%; height: 6px; border-radius: 999px; background: rgba(var(--ink-rgb),0.08); overflow: hidden; }
        .pf-skillbar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--blue), var(--purple)); transition: width 1.1s cubic-bezier(.22,.9,.3,1); }

        .pf-badge {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 500;
          background: rgba(var(--ink-rgb),0.04); border: 1px solid rgba(var(--ink-rgb),0.1); color: var(--text-mid);
          transition: all .25s ease;
        }
        .pf-badge:hover { border-color: var(--purple); color: var(--text-hi); transform: translateY(-2px); }

        .pf-filter-btn {
          padding: 9px 20px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
          border: 1px solid rgba(var(--ink-rgb),0.12); background: rgba(var(--ink-rgb),0.03); color: var(--text-lo);
          transition: all .2s ease;
        }
        .pf-filter-btn.active { background: linear-gradient(100deg, var(--blue), var(--purple)); color: #fff; border-color: transparent; }

        .pf-input {
          width: 100%; padding: 13px 16px; border-radius: 12px; font-size: 14px;
          background: rgba(var(--ink-rgb),0.03); border: 1px solid rgba(var(--ink-rgb),0.12); color: var(--text-hi);
          font-family: 'Inter', sans-serif; outline: none; transition: border-color .2s ease;
        }
        .pf-input:focus { border-color: var(--cyan); }
        .pf-input::placeholder { color: var(--text-lo); }

        .pf-timeline-line { position: absolute; left: 15px; top: 0; bottom: 0; width: 2px; background: linear-gradient(180deg, var(--blue), var(--purple)); opacity: 0.4; }
        .pf-timeline-dot { width: 32px; height: 32px; border-radius: 50%; background: var(--bg); border: 2px solid var(--purple); display: flex; align-items: center; justify-content: center; z-index: 1; flex-shrink: 0; }

        .pf-scrollbar::-webkit-scrollbar { width: 6px; }
        .pf-scrollbar::-webkit-scrollbar-thumb { background: rgba(var(--ink-rgb),0.15); border-radius: 999px; }

        @media (prefers-reduced-motion: reduce) {
          .pf-float, .pf-fade-up, .pf-glass { animation: none !important; transition: none !important; }
        }
      `}</style>

      {loading ? <LoadingScreen /> : null}

      {/* scroll progress bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, var(--blue), var(--purple), var(--cyan))",
          zIndex: 60,
          transition: "width .1s linear",
        }}
      />

      <Navbar
        activeSection={activeSection}
        scrollTo={scrollTo}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        theme={theme}
        setTheme={setTheme}
      />

      <Hero scrollTo={scrollTo} typedText={typedText} />

      <About />

      <Education />

      <Skills />

      <Stats statsRef={statsRef} statsInView={statsInView} />

      <Projects
        filteredProjects={filteredProjects}
        projectFilter={projectFilter}
        setProjectFilter={setProjectFilter}
      />

      <GithubContributions />

      <Achievements />

      <SoftSkillsAndLanguages />

      <Contact form={form} setForm={setForm} status={contactStatus} onSubmit={handleContactSubmit} />

      <Footer />

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          width: 46,
          height: 46,
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--blue), var(--purple))",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 10px 30px -8px rgba(139,92,246,0.6)",
          opacity: showBackToTop ? 1 : 0,
          pointerEvents: showBackToTop ? "auto" : "none",
          transform: showBackToTop ? "translateY(0)" : "translateY(16px)",
          transition: "all .3s ease",
          zIndex: 50,
        }}
      >
        <ChevronUp size={20} color="#fff" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  LOADING SCREEN                                                            */
/* -------------------------------------------------------------------------- */

function LoadingScreen() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--bg)",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          border: "3px solid rgba(var(--ink-rgb),0.08)",
          borderTopColor: "#8B5CF6",
          borderRightColor: "#3B82F6",
          animation: "pf-spin 0.9s linear infinite",
        }}
      />
      <p style={{ fontFamily: "Poppins, sans-serif", color: "var(--text-mid)", fontSize: 14, letterSpacing: 2 }}>
        LOADING PORTFOLIO
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  NAVBAR                                                                    */
/* -------------------------------------------------------------------------- */

function Navbar({ activeSection, scrollTo, menuOpen, setMenuOpen, theme, setTheme }) {
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: "rgba(var(--bg-rgb),0.72)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(var(--ink-rgb),0.06)",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={() => scrollTo("home")}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
        >
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 18, color: "var(--text-hi)" }}>
            P<span className="pf-grad-text">C</span>
          </span>
        </button>

        <nav style={{ display: "flex", gap: 28 }} className="pf-desktop-nav">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`pf-nav-link ${activeSection === link.id ? "active" : ""}`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle light and dark theme"
            className="pf-glass"
            style={{
              width: 38,
              height: 38,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "var(--text-hi)",
              padding: 0,
            }}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button onClick={() => scrollTo("contact")} className="pf-btn pf-btn-primary" style={{ padding: "9px 20px", fontSize: 13 }}>
            Let's talk
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ background: "none", border: "none", color: "var(--text-hi)", cursor: "pointer", display: "none" }}
            className="pf-mobile-toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="pf-mobile-menu"
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "8px 24px 20px",
            gap: 4,
            borderTop: "1px solid rgba(var(--ink-rgb),0.06)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                textAlign: "left",
                padding: "10px 4px",
                background: "none",
                border: "none",
                color: activeSection === link.id ? "var(--text-hi)" : "var(--text-lo)",
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .pf-desktop-nav { display: none !important; }
          .pf-mobile-toggle { display: flex !important; align-items:center; justify-content:center; }
        }
        @media (min-width: 861px) {
          .pf-mobile-menu { display: none !important; }
        }
      `}</style>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  HERO                                                                      */
/* -------------------------------------------------------------------------- */

function Hero({ scrollTo, typedText }) {
  return (
    <section
      id="home"
      style={{
        minHeight: "113vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        padding: "100px 24px 80px",
        maxWidth: 1180,
        margin: "0 auto",
        overflow: "hidden",
      }}
    >
      {/* floating background icons */}
      {FLOATING_ICONS.map((Icon, i) => (
        <div
          key={i}
          className="pf-float"
          style={{
            position: "absolute",
            top: `${12 + i * 14}%`,
            left: i % 2 === 0 ? `${4 + i * 3}%` : "auto",
            right: i % 2 !== 0 ? `${4 + i * 2}%` : "auto",
            opacity: 0.12,
            animation: `pf-float ${6 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.6}s`,
            zIndex: 0,
          }}
        >
          <Icon size={38 + (i % 3) * 10} color="#8B5CF6" />
        </div>
      ))}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 56,
          alignItems: "center",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
        className="pf-hero-grid"
      >
        <div className="pf-fade-up">
          <span className="pf-eyebrow">Hello, I'm</span>
          <h1 style={{ fontSize: "clamp(34px, 5vw, 56px)", fontWeight: 800, lineHeight: 1.08, marginBottom: 14 }}>
            Pramila <span style={{ color: "var(--text-hi)" }}>Chamuditha</span>
          </h1>
          <div style={{ height: 30, marginBottom: 18 }}>
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 19, fontWeight: 600, color: "var(--text-mid)" }}>
              {typedText}
              <span style={{ animation: "pf-blink 1s step-start infinite", color: "var(--cyan)" }}>|</span>
            </span>
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: "var(--text-lo)", maxWidth: 520, marginBottom: 30 }}>
            Passionate about software development, problem solving, artificial intelligence, and full-stack
            development. I'm a BSc (Hons) Software Engineering undergraduate at SLTC Research University who enjoys
            building practical software solutions and continuously learning new technologies — currently looking for
            internship opportunities where I can contribute, learn, and grow.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 34 }}>
            <button onClick={() => scrollTo("projects")} className="pf-btn pf-btn-primary">
              View projects <ArrowRight size={16} />
            </button>
            <a             
              href="/files/Pramila_Chamuditha_CV.pdf"
              download="Pramila_Chamuditha_CV.pdf"
              className="pf-btn pf-btn-ghost"
              style={{ textDecoration: "none" }}
            >
              Download CV <Download size={16} />
            </a>
            <button onClick={() => scrollTo("contact")} className="pf-btn pf-btn-ghost">
              Contact me
            </button>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="pf-glass"
                style={{
                  width: 44,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-mid)",
                  textDecoration: "none",
                }}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div
          className="pf-fade-up pf-hero-visual-wrap"
          style={{ animationDelay: "0.15s", display: "flex", justifyContent: "center", marginTop: 170, marginRight: -70 }}
        >
          <HeroVisual />
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .pf-hero-grid { grid-template-columns: 1fr !important; }
          .pf-hero-visual-wrap { margin-top: 32px !important; margin-right: 0 !important; }
          .pf-avatar { top: -46px !important; right: 4px !important; width: 90px !important; height: 90px !important; }
        }
      `}</style>
    </section>
  );
}

function HeroVisual() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 400 }}>
      {/* avatar */}
      <div
        className="pf-avatar"
        style={{
          position: "absolute",
          top: -220,
          right: 90,
          width: 200,
          height: 200,
          borderRadius: "30%",
          overflow: "hidden",
          border: "3px solid rgba(var(--ink-rgb),0.15)",
          boxShadow: "0 0 0 4px rgba(var(--bg-rgb),1), 0 0 0 6px rgba(139,92,246,0.35)",
          zIndex: 2,
        }}
      >
        <img
          src="/images/pramila.png"
          alt="Pramila Chamuditha"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <span
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            border: "2px solid rgba(139,92,246,0.5)",
            animation: "pf-pulse-ring 2.4s ease-out infinite",
          }}
        />
      </div>

      {/* code editor card */}
      <div
        className="pf-glass"
        style={{
          padding: 0,
          overflow: "hidden",
          boxShadow: "0 30px 60px -20px rgba(59,130,246,0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 16px",
            borderBottom: "1px solid rgba(var(--ink-rgb),0.08)",
            background: "rgba(var(--ink-rgb),0.02)",
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF4444" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22C55E" }} />
          <span style={{ marginLeft: 10, fontSize: 12, color: "var(--text-lo)", fontFamily: "monospace" }}>
            developer.js
          </span>
        </div>
        <pre
          style={{
            margin: 0,
            padding: "22px 20px",
            fontFamily: "'Courier New', monospace",
            fontSize: 13,
            lineHeight: 1.9,
            color: "var(--text-mid)",
            whiteSpace: "pre-wrap",
          }}
        >
{`const developer = {
  name: `}<span style={{ color: "var(--cyan)" }}>"Pramila Chamuditha"</span>{`,
  role: `}<span style={{ color: "var(--cyan)" }}>"Software Engineer"</span>{`,
  university: `}<span style={{ color: "var(--cyan)" }}>"SLTC"</span>{`,
  passions: [
    `}<span style={{ color: "var(--purple)" }}>"AI"</span>{`, `}<span style={{ color: "var(--purple)" }}>"Full-Stack"</span>{`,
    `}<span style={{ color: "var(--purple)" }}>"Problem Solving"</span>{`
  ],
  status: `}<span style={{ color: "#22C55E" }}>"open_to_internships"</span>{`
};`}
        </pre>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ABOUT                                                                     */
/* -------------------------------------------------------------------------- */

function About() {
  const strengths = ["Fast learner", "Team player", "Strong problem solver", "Passionate developer", "Real-world builder"];
  return (
    <section id="about" className="pf-section">
      <span className="pf-eyebrow">About me</span>
      <h2 style={{ fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 700, marginBottom: 36, maxWidth: 640 }}>
        Building software that solves <span className="pf-grad-text">real problems</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40 }} className="pf-about-grid">
        <div>
          <p style={{ fontSize: 15.5, lineHeight: 1.9, color: "var(--text-lo)", marginBottom: 18 }}>
            I'm a Software Engineering undergraduate at SLTC Research University with a growing focus on full-stack
            development, mobile applications, and artificial intelligence. I enjoy the entire arc of building
            software — from designing clean architecture to shipping something people can actually use.
          </p>
          <p style={{ fontSize: 15.5, lineHeight: 1.9, color: "var(--text-lo)", marginBottom: 28 }}>
            Outside of coursework, I like breaking down real-world problems and turning them into working
            prototypes — whether that's a Flask API with OAuth, an Android shopping app, or a small AI-assisted
            study robot. I care about writing code that's clean, follows good engineering practice, and is built to
            last beyond a single assignment.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {strengths.map((s) => (
              <span key={s} className="pf-badge">
                <CheckCircle2 size={14} color="#22D3EE" /> {s}
              </span>
            ))}
          </div>
        </div>

        <div className="pf-glass" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 17, marginBottom: 18 }}>Focus areas</h3>
          {[
            "Full Stack Development",
            "Web Applications",
            "Mobile Applications",
            "Artificial Intelligence",
            "Software Engineering Best Practices",
          ].map((f, idx) => (
            <div
              key={f}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 0",
                borderBottom: idx < 4 ? "1px solid rgba(var(--ink-rgb),0.06)" : "none",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 14.5, color: "var(--text-mid)" }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media (max-width: 860px) { .pf-about-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  EDUCATION (timeline)                                                      */
/* -------------------------------------------------------------------------- */

function Education() {
  return (
    <section id="education" className="pf-section">
      <span className="pf-eyebrow">Education</span>
      <h2 style={{ fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 700, marginBottom: 44 }}>
        Academic <span className="pf-grad-text">timeline</span>
      </h2>

      <div style={{ position: "relative", paddingLeft: 50 }}>
        <div className="pf-timeline-line" />
        {EDUCATION.map((item, idx) => (
          <div key={item.school} style={{ display: "flex", gap: 20, marginBottom: idx < EDUCATION.length - 1 ? 36 : 0, position: "relative" }}>
            <div className="pf-timeline-dot" style={{ position: "absolute", left: -50 }}>
              <GraduationCap size={15} color="#8B5CF6" />
            </div>
            <div className="pf-glass" style={{ padding: "22px 26px", width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                <h3 style={{ fontSize: 17 }}>{item.school}</h3>
                <span style={{ fontSize: 13, color: "var(--cyan)", fontWeight: 600 }}>{item.period}</span>
              </div>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--text-mid)" }}>{item.degree}</p>
              {item.note && (
                <span
                  style={{
                    display: "inline-block",
                    marginTop: 10,
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--purple)",
                    background: "rgba(139,92,246,0.12)",
                    padding: "4px 12px",
                    borderRadius: 999,
                  }}
                >
                  {item.note}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  SKILLS                                                                    */
/* -------------------------------------------------------------------------- */

function Skills() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  return (
    <section id="skills" className="pf-section" ref={ref}>
      <span className="pf-eyebrow">Technical skills</span>
      <h2 style={{ fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 700, marginBottom: 44 }}>
        Tools I <span className="pf-grad-text">build with</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22 }}>
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="pf-glass" style={{ padding: 26 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, rgba(59,130,246,0.18), rgba(139,92,246,0.18))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <group.icon size={17} color="#22D3EE" />
              </div>
              <h3 style={{ fontSize: 15.5 }}>{group.title}</h3>
            </div>

            {group.items.map((skill) => (
              <div key={skill.name} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13.5, color: "var(--text-mid)" }}>{skill.name}</span>
                  <span style={{ fontSize: 12.5, color: "var(--text-lo)" }}>{skill.level}%</span>
                </div>
                <div className="pf-skillbar-track">
                  <div className="pf-skillbar-fill" style={{ width: inView ? `${skill.level}%` : "0%" }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  STATS                                                                     */
/* -------------------------------------------------------------------------- */

function Stats({ statsRef, statsInView }) {
  return (
    <section ref={statsRef} style={{ padding: "40px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <div
        className="pf-glass"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 18,
          padding: "38px 30px",
        }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 34, fontWeight: 800, fontFamily: "Poppins, sans-serif" }} className="pf-grad-text">
              <Counter target={stat.value} suffix={stat.suffix} start={statsInView} />
            </div>
            <div style={{ fontSize: 13, color: "var(--text-lo)", marginTop: 6 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PROJECTS                                                                  */
/* -------------------------------------------------------------------------- */

function Projects({ filteredProjects, projectFilter, setProjectFilter }) {
  return (
    <section id="projects" className="pf-section">
      <span className="pf-eyebrow">Projects</span>
      <h2 style={{ fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 700, marginBottom: 26 }}>
        Things I've <span className="pf-grad-text">shipped</span>
      </h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 34 }}>
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setProjectFilter(f)}
            className={`pf-filter-btn ${projectFilter === f ? "active" : ""}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
        {filteredProjects.map((project) => (
          <div key={project.id} className="pf-glass" style={{ padding: 26, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <h3 style={{ fontSize: 18 }}>{project.title}</h3>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "var(--cyan)",
                  background: "rgba(34,211,238,0.1)",
                  padding: "4px 10px",
                  borderRadius: 999,
                  whiteSpace: "nowrap",
                }}
              >
                {project.category}
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--text-lo)", marginBottom: 18, flexGrow: 1 }}>
              {project.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11.5,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: "rgba(var(--ink-rgb),0.05)",
                    border: "1px solid rgba(var(--ink-rgb),0.08)",
                    color: "var(--text-mid)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-btn pf-btn-ghost"
                  style={{ fontSize: 13, padding: "9px 16px", textDecoration: "none" }}
                >
                  <GitBranch size={14} /> Code
                </a>
              ) : (
                <span style={{ fontSize: 12.5, color: "var(--text-lo)", fontStyle: "italic" }}>Private repository</span>
              )}
              {project.id === "applytrack" && (
                <a
                  href="#"
                  className="pf-btn pf-btn-primary"
                  style={{ fontSize: 13, padding: "9px 16px", textDecoration: "none" }}
                  title="Add your deployed Railway link here"
                >
                  <ExternalLink size={14} /> Live demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  GITHUB CONTRIBUTIONS PLACEHOLDER                                          */
/* -------------------------------------------------------------------------- */

function GithubContributions() {
  const weeks = 30;
  const days = 7;
  const cells = [];
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      const seed = Math.abs(Math.sin(w * 12.9898 + d * 78.233) * 43758.5453);
      const intensity = seed - Math.floor(seed);
      cells.push(intensity);
    }
  }
  const shade = (v) => {
    if (v < 0.35) return "rgba(var(--ink-rgb),0.05)";
    if (v < 0.6) return "rgba(59,130,246,0.35)";
    if (v < 0.82) return "rgba(99,102,246,0.6)";
    return "rgba(139,92,246,0.9)";
  };

  return (
    <section style={{ padding: "0 24px 40px", maxWidth: 1180, margin: "0 auto" }}>
      <div className="pf-glass" style={{ padding: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 8 }}>
          <h3 style={{ fontSize: 16 }}>GitHub activity</h3>
          <a
            href="https://github.com/pramilacz"
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 13, color: "var(--cyan)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}
          >
            @pramilacz <ExternalLink size={13} />
          </a>
        </div>
        <div
          className="pf-scrollbar"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${weeks}, 12px)`,
            gridTemplateRows: `repeat(${days}, 12px)`,
            gridAutoFlow: "column",
            gap: 4,
            overflowX: "auto",
            paddingBottom: 6,
          }}
        >
          {cells.map((v, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 3, background: shade(v) }} />
          ))}
        </div>
        <p style={{ fontSize: 12, color: "var(--text-lo)", marginTop: 14, marginBottom: 0 }}>
          Illustrative placeholder — connect the GitHub API to show live contribution data.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  ACHIEVEMENTS + CERTIFICATIONS                                             */
/* -------------------------------------------------------------------------- */

function Achievements() {
    return (
    <section id="achievements" className="pf-section">
      <span className="pf-eyebrow">Achievements & certifications</span>
      <h2 style={{ fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 700, marginBottom: 44 }}>
        Leadership <span className="pf-grad-text">&amp; growth</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="pf-achieve-grid">
        <div>
          <h3 style={{ fontSize: 16, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
            <Award size={17} color="#8B5CF6" /> Achievements
          </h3>
          {ACHIEVEMENTS.map((a) => (
            <div key={a.role} className="pf-glass" style={{ padding: "18px 22px", marginBottom: 14 }}>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--text-hi)", fontWeight: 500 }}>{a.role}</p>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-lo)" }}>{a.org}</p>
              <span style={{ fontSize: 12, color: "var(--cyan)", fontWeight: 600 }}>{a.period}</span>
            </div>
          ))}
        </div>

        <div>
          <h3 style={{ fontSize: 16, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
            <GraduationCap size={17} color="#22D3EE" /> Certifications
          </h3>
          <div style={{ display: "grid", gap: 14 }}>
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.title}
                className="pf-glass"
                style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 14 }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={16} color="#3B82F6" />
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 14, color: "var(--text-hi)", fontWeight: 500 }}>{c.title}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "var(--text-lo)" }}>{c.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 860px) { .pf-achieve-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  SOFT SKILLS + LANGUAGES                                                   */
/* -------------------------------------------------------------------------- */

function SoftSkillsAndLanguages() {
  return (
    <section className="pf-section" style={{ paddingTop: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: 40 }} className="pf-soft-grid">
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 18 }}>Soft skills</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {SOFT_SKILLS.map((s) => (
              <span key={s} className="pf-badge">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 18 }}>Languages</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {LANGUAGES.map((l) => (
              <div
                key={l.name}
                className="pf-glass"
                style={{ padding: "12px 18px", display: "flex", justifyContent: "space-between" }}
              >
                <span style={{ fontSize: 14, color: "var(--text-hi)" }}>{l.name}</span>
                <span style={{ fontSize: 13, color: "var(--cyan)" }}>{l.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .pf-soft-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  CONTACT                                                                   */
/* -------------------------------------------------------------------------- */

function Contact({ form, setForm, status, onSubmit }) {
  return (
    <section id="contact" className="pf-section">
      <span className="pf-eyebrow">Contact</span>
      <h2 style={{ fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 700, marginBottom: 44 }}>
        Let's build something <span className="pf-grad-text">together</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 40 }} className="pf-contact-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { icon: Mail, label: "Email", value: "pramilacz2003@gmail.com", href: "mailto:pramilacz2003@gmail.com" },
            { icon: Phone, label: "Phone", value: "+94 70 283 4071", href: "tel:+94702834071" },
            { icon: MapPin, label: "Location", value: "Kuruwita, Sri Lanka", href: null },
            { icon: Globe2, label: "LinkedIn", value: "pramila-chamuditha", href: "https://linkedin.com/in/pramila-chamuditha" },
            { icon: GitBranch, label: "GitHub", value: "pramilacz", href: "https://github.com/pramilacz" },
          ].map((item) => (
            <div key={item.label} className="pf-glass" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <item.icon size={16} color="#22D3EE" />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 12, color: "var(--text-lo)" }}>{item.label}</p>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "var(--text-hi)", textDecoration: "none" }}>
                    {item.value}
                  </a>
                ) : (
                  <p style={{ margin: 0, fontSize: 14, color: "var(--text-hi)" }}>{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="pf-glass" style={{ padding: 70, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50 }} className="pf-form-row">
            <input
              className="pf-input"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className="pf-input"
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <textarea
            className="pf-input"
            placeholder="Tell me about your opportunity or idea..."
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
            style={{ resize: "vertical", fontFamily: "Inter, sans-serif" }}
          />
          <button type="submit" className="pf-btn pf-btn-primary" style={{ alignSelf: "flex-start" }} disabled={status === "sending"}>
            {status === "sending" ? "Opening mail client..." : status === "sent" ? "Message ready to send ✓" : "Send message"}
            {status === "idle" && <Send size={15} />}
          </button>
          {status === "sent" && (
            <p style={{ fontSize: 13, color: "var(--cyan)", margin: 0 }}>
              Your default mail app should have opened with the message pre-filled.
            </p>
          )}
        </form>
      </div>

      <style>{`
        @media (max-width: 860px) { .pf-contact-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 520px) { .pf-form-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FOOTER                                                                    */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(var(--ink-rgb),0.06)", padding: "30px 24px", textAlign: "center" }}>
      <p style={{ margin: 0, fontSize: 13, color: "var(--text-lo)" }}>
        © 2026 Pramila Chamuditha · Built with React and{" "}
        <span style={{ color: "var(--purple)" }} aria-hidden="true">
          ♥
        </span>
      </p>
    </footer>
  );
}
