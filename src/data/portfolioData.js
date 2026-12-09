/* ==========================================================================
   Verified Portfolio Content — Pramila Chamuditha
   ========================================================================== */

export const SITE_META = {
  name: "Pramila Chamuditha",
  firstName: "Pramila",
  posterWord: "PRAMILA",
  titlePrimary: "Software Engineer Undergraduate",
  titleSecondary: "Software Engineering Intern",
  heroSubtitleTag: "SOFTWARE ENGINEER / INTERN",
  heroIntroLead: "Hi, I'm Pramila. I build ",
  heroIntroAccent: "modern, reliable",
  heroIntroTail: " web applications for real-world impact.",
  location: "Sri Lanka",
  fullLocation: "Kuruwita, Sri Lanka",
  email: "pramilacz2003@gmail.com",
  phone: "+94 70 283 4071",
  phoneHref: "tel:+94702834071",
  cvUrl: "/files/Pramila_Chamuditha_CV.pdf",
  cvFileName: "Pramila_Chamuditha_CV.pdf",
  /* Styled portrait cutout — replace this path anytime with your own PNG/photo */
  heroPortrait: "/images/pramila-hero-cutout.png",
  aboutPortrait: "/images/pramila-illustrated.jpg",
  currentRole: {
    title: "Software Engineering Intern",
    organization: "Prime Minister's Office, Sri Lanka",
    division: "ICT Division",
    status: "Currently Working",
  },
};

export const HERO_NAV = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

export const STICKY_NAV = [
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "faq", label: "FAQ" },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "github.com/pramilacz",
    href: "https://github.com/pramilacz",
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/pramila-chamuditha",
    href: "https://linkedin.com/in/pramila-chamuditha",
  },
  {
    label: "Email",
    handle: "pramilacz2003@gmail.com",
    href: "mailto:pramilacz2003@gmail.com",
  },
];

/* Scroll-scrubbed statement section right below cover page */
export const SCROLL_STATEMENT = {
  lines: [
    "Good software starts with clear",
    "architecture and real usability.",
    "I engineer it to last.",
  ],
  techStrip: [
    { name: "React.js", group: "Frontend" },
    { name: "TypeScript", group: "Frontend" },
    { name: "Java", group: "Backend" },
    { name: "Spring Boot", group: "Backend" },
    { name: "Laravel", group: "Backend" },
    { name: "PHP", group: "Backend" },
    { name: "MySQL", group: "Database" },
    { name: "MariaDB", group: "Database" },
    { name: "Python", group: "Backend" },
    { name: "Git & GitHub", group: "Tools" },
  ],
  columns: [
    {
      title: "What I build",
      body: "Full-stack web applications, responsive user interfaces, RESTful backend APIs, and structured database-driven software using React, TypeScript, Java, Spring Boot, and Laravel.",
    },
    {
      title: "Where I contribute",
      body: "Currently gaining professional industry experience as a Software Engineering Intern at the Prime Minister's Office, Sri Lanka — ICT Division, alongside my BSc (Hons) Software Engineering studies.",
    },
    {
      title: "How I work",
      body: "Clean modular code, thoughtful UI hierarchy, dependable data models, and continuous learning across frontend, backend, and API engineering.",
      linkLabel: "About me",
      linkTarget: "about",
    },
  ],
};

/* Selected Work — Sticky Stacking Cards */
export const PROJECTS = [
  {
    id: "uniwork",
    number: "01",
    total: "05",
    category: "Full-Stack · Web & Mobile",
    title: "UniWork",
    subtitle: "Micro-gig marketplace for university students in Sri Lanka",
    description:
      "A scalable full-stack micro-gig marketplace connecting university students with corporate clients, powered by a multi-agent LLM backend for personalized task recommendations and a GPS-based geofencing engine for proof-of-presence verification.",
    tech: ["Next.js", "React Native", "Firebase", "Google OAuth"],
    highlightValue: "4-Person",
    highlightLabel: "Team geofencing & LLM marketplace",
    period: "July 2026 – Present",
    github: null,
    statusLabel: "In active development",
    demo: null,
    theme: "light",
    image: "/images/projects/uniwork.png",
    imageAlt: "UniWork application screenshot",
  },
  {
    id: "eduguard",
    category: "AI / Machine Learning / Full-Stack Development",
    title: "EduGuard",
    subtitle: "Explainable Academic Risk Detection and Learning Analytics System",
    description:
      "EduGuard is an academic decision-support system that identifies students who may be at risk of failing or withdrawing using their first eight weeks of academic data. It combines machine learning predictions with explainable AI to help understand factors influencing student risk.",
    features: [
      "Academic risk prediction",
      "Explainable AI using SHAP",
      "Student risk dashboard",
      "CSV cohort upload and scoring",
      "Student-level risk analysis",
      "Model performance information",
    ],
    tech: ["React", "TypeScript", "Python", "FastAPI", "XGBoost", "SHAP"],
    highlightValue: "XGBoost + SHAP",
    highlightLabel: "Explainable 8-week academic risk analytics",
    github: "https://github.com/pramilacz/EduGuard-Academic_Risk_Detection",
    statusLabel: null,
    demo: "https://edu-guard-academic-risk-detection.vercel.app/",
    image: "/images/projects/eduguard.png",
    imageAlt: "EduGuard application screenshot",
  },
  {
    id: "reserve-hub",
    category: "Full-Stack Web Development",
    title: "Reserve Hub",
    subtitle: "Resource Reservation Management System",
    description:
      "Reserve Hub is a resource reservation management application designed to manage shared rooms, equipment, and vehicles. It prevents overlapping reservations through PostgreSQL database-level exclusion constraints and provides a clear resource availability interface.",
    features: [
      "Resource reservation management",
      "Real-time availability interface",
      "Prevention of overlapping reservations",
      "Resource management",
      "Reservation editing and cancellation",
      "Usage statistics",
      "Administrator and member roles",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Tailwind CSS"],
    highlightValue: "PostgreSQL",
    highlightLabel: "Exclusion constraints preventing double-booking",
    github: "https://github.com/pramilacz/Reserve_Hub",
    statusLabel: null,
    demo: "https://reserve-hub-eight.vercel.app/",
    image: "/images/projects/reserve-hub.png",
    imageAlt: "Reserve Hub application screenshot",
  },
  {
    id: "applytrack",
    number: "02",
    total: "05",
    category: "Full-Stack Web",
    title: "ApplyTrack",
    subtitle: "Internship tracking & analytics web platform",
    description:
      "A full-stack internship tracking platform featuring Google OAuth 2.0 authentication, curated internship listings, a live analytics dashboard, and a deployed public landing page.",
    tech: ["Python", "Flask", "SQLite", "Google OAuth 2.0", "Railway"],
    highlightValue: "OAuth 2.0",
    highlightLabel: "Authenticated dashboard & REST backend",
    period: "May 2026",
    github: "https://github.com/pramilacz/applytrack",
    statusLabel: null,
    demo: null,
    theme: "dark",
    image: "/images/projects/applytrack.png",
    imageAlt: "ApplyTrack web platform screenshot",
  },
  {
    id: "lankasmartmart",
    number: "03",
    total: "05",
    category: "Android Mobile",
    title: "LankaSmartMart",
    subtitle: "Online supermarket shopping Android application",
    description:
      "An Android supermarket shopping application built as a team project, supporting structured product browsing, shopping cart management, a Firebase backend, and real-time order tracking.",
    tech: ["Java", "Android", "Firebase"],
    highlightValue: "Real-Time",
    highlightLabel: "Cart state & Firebase order tracking",
    period: "February 2026",
    github: "https://github.com/pramilacz/lankasmartmart",
    statusLabel: null,
    demo: null,
    theme: "light",
    image: "/images/projects/lankasmartmart.png",
    imageAlt: "LankaSmartMart Android application screenshot",
  },
  {
    id: "vaultx",
    number: "04",
    total: "05",
    category: "Frontend Web",
    title: "VaultX",
    subtitle: "Responsive React game storefront interface",
    description:
      "A responsive React game store featuring dynamic category filtering, clean product listings, and a focused storefront experience built with reusable components.",
    tech: ["React", "JavaScript", "CSS"],
    highlightValue: "React UI",
    highlightLabel: "Modular catalog & category filtering",
    period: "Web Project",
    github: "https://github.com/pramilacz/vaultx",
    statusLabel: null,
    demo: null,
    theme: "dark",
    image: "/images/projects/vaultx.png",
    imageAlt: "VaultX React game store screenshot",
  },
  {
    id: "mimo",
    number: "05",
    total: "05",
    category: "AI & Embedded",
    title: "Smart Mimo",
    subtitle: "AI-assisted embedded study robot",
    description:
      "An AI-assisted embedded study robot combining hardware control with intelligent, interactive learning support to assist students during study sessions.",
    tech: ["Python", "Embedded Systems"],
    highlightValue: "AI + HW",
    highlightLabel: "Python control & interactive study support",
    period: "July 2025",
    github: null,
    statusLabel: "Private repository",
    demo: null,
    theme: "light",
    image: "/images/projects/smart-mimo.png",
    imageAlt: "Smart Mimo study robot project image",
  },
];

/* Numbered Technical Capabilities (01–05) matching reference rows */
export const CAPABILITIES = [
  {
    number: "01",
    total: "05",
    title: "Frontend Development",
    description:
      "Responsive, accessible interfaces built with clean component architecture, modern CSS layout systems, and crisp typography.",
    tools: ["React.js", "TypeScript", "JavaScript", "HTML", "CSS", "Bootstrap"],
    tone: "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)",
  },
  {
    number: "02",
    total: "05",
    title: "Backend Development",
    description:
      "Structured server-side logic, authentication layers, and maintainable web backends across Java, PHP, and Python ecosystems.",
    tools: ["Java", "Spring Boot", "Laravel", "PHP", "Python", "Flask"],
    tone: "linear-gradient(135deg, #1F2937 0%, #111827 100%)",
  },
  {
    number: "03",
    total: "05",
    title: "API Development",
    description:
      "Clean RESTful endpoints, predictable JSON contracts, OAuth 2.0 integration, and dependable client-server communication.",
    tools: ["REST APIs", "Spring Boot", "Laravel", "Flask", "Google OAuth 2.0"],
    tone: "linear-gradient(135deg, #0F4C5C 0%, #0A303B 100%)",
  },
  {
    number: "04",
    total: "05",
    title: "Database Management",
    description:
      "Relational schema design, structured queries, ORM integration, and real-time persistence for web and mobile applications.",
    tools: ["MySQL", "MariaDB", "SQLite", "SQLAlchemy", "Firebase"],
    tone: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)",
  },
  {
    number: "05",
    total: "05",
    title: "Full-Stack Development",
    description:
      "Connecting frontend interfaces, backend services, relational databases, and Git workflows into complete software products.",
    tools: ["React.js", "Spring Boot", "Laravel", "MySQL", "Git", "GitHub"],
    tone: "linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)",
  },
];

/* Development Process (01–04) — Dark & Light editorial cards */
export const PROCESS_STEPS = [
  {
    number: "01",
    phase: "Phase 01 · Discovery",
    title: "Understand requirements",
    description:
      "Break down the problem space, user needs, functional requirements, and technical constraints clearly before writing code.",
    surface: "light",
  },
  {
    number: "02",
    phase: "Phase 02 · Architecture",
    title: "Plan architecture",
    description:
      "Map component structure, API endpoints, relational database schemas, and responsive screen flows for long-term maintainability.",
    surface: "dark",
  },
  {
    number: "03",
    phase: "Phase 03 · Build",
    title: "Develop features",
    description:
      "Implement modular frontend and backend features iteratively using clean engineering conventions and Git version control.",
    surface: "dark",
  },
  {
    number: "04",
    phase: "Phase 04 · Quality",
    title: "Test and improve",
    description:
      "Verify responsiveness, edge cases, performance, and usability, continuously refining the codebase for clarity and reliability.",
    surface: "light",
  },
];

/* About Me */
export const ABOUT_ME = {
  heading: "Building reliable software through curiosity, discipline, and hands-on engineering.",
  paragraphs: [
    "I'm Pramila Chamuditha, a BSc (Hons) Software Engineering undergraduate at SLTC Research University based in Sri Lanka. I enjoy working across the full stack — turning clear ideas into responsive web interfaces, well-structured APIs, and dependable database systems.",
    "I am currently gaining real-world professional experience as a Software Engineering Intern at the Prime Minister's Office, Sri Lanka, in the ICT Division. Working inside a structured institutional team continues to strengthen my engineering standards, collaboration, and problem-solving approach.",
    "Alongside my internship and university degree, I actively expand my skills in React.js, TypeScript, Java, Spring Boot, Laravel, PHP, MySQL, and MariaDB.",
  ],
  facts: [
    { label: "Current Position", value: "Software Engineering Intern" },
    { label: "Workplace", value: "Prime Minister's Office, Sri Lanka — ICT Division" },
    { label: "University", value: "SLTC Research University (BSc Hons SE)" },
    { label: "Location", value: "Sri Lanka" },
  ],
};

/* Detailed Résumé */
export const EXPERIENCE_ENTRIES = [
  {
    id: "pmo-ict",
    role: "Software Engineering Intern",
    organization: "Prime Minister's Office, Sri Lanka",
    division: "ICT Division",
    period: "Currently Working",
    summary:
      "Contributing within the ICT Division on internal software development tasks, web application features, backend and database workflows, and collaborative technical delivery.",
  },
];

export const EDUCATION_ENTRIES = [
  {
    school: "SLTC Research University",
    degree: "BSc (Hons) Software Engineering",
    period: "2023 – 2027",
    note: "Currently Reading · Padukka, Sri Lanka",
  },
  {
    school: "R/Sivali Central College",
    degree: "G.C.E. Ordinary & Advanced Level",
    period: "2014 – 2022",
    note: "G.C.E. A/L Commerce · G.C.E. O/L (A-8, B-1)",
  },
];

export const SKILL_GROUPS = [
  {
    category: "Frontend Development",
    items: ["React.js", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Bootstrap", "React Native"],
  },
  {
    category: "Backend Development",
    items: ["Java", "Spring Boot", "Laravel", "PHP", "Python", "Flask", "REST APIs", "Google OAuth 2.0"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MariaDB", "SQLite", "SQLAlchemy", "Firebase"],
  },
  {
    category: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "Android Studio", "Railway", "OOP & Agile"],
  },
];

export const CERTIFICATIONS = [
  { title: "Python Programming", issuer: "University of Moratuwa — CODL", year: "2025" },
  { title: "Web Designing", issuer: "University of Moratuwa — CODL", year: "2025" },
  { title: "Python for Beginners", issuer: "University of Moratuwa — CODL", year: "2025" },
  { title: "Introduction to Software Quality Assurance", issuer: "University of Moratuwa", year: "Verified" },
];

export const LEADERSHIP_ENTRIES = [
  {
    role: "Director — Membership Development Avenue",
    organization: "Rotaract Club of SLTC Research University",
    period: "2025 – 2026",
  },
  {
    role: "Member — Logistics Team",
    organization: "Master Designer V3 Program",
    period: "2026",
  },
  {
    role: "Member — People Management Avenue",
    organization: "AIESEC Club of SLTC Research University",
    period: "2023 – 2024",
  },
];

export const SPOKEN_LANGUAGES = [
  { name: "Sinhala", level: "Native" },
  { name: "English", level: "Professional" },
];

export const FAQ_ITEMS = [
  {
    question: "What technologies do I work with?",
    answer:
      "On the frontend, I build with React.js, TypeScript, JavaScript, HTML, CSS, and Bootstrap. On the backend, I work with Java, Spring Boot, Laravel, PHP, Python, and Flask, paired with MySQL, MariaDB, SQLite, and Firebase, and Git/GitHub for version control.",
  },
  {
    question: "What kind of projects do I build?",
    answer:
      "I build full-stack web applications, responsive storefronts, OAuth-authenticated tracking dashboards, Android mobile apps, and AI-assisted embedded projects — including UniWork Sri Lanka, ApplyTrack, LankaSmartMart, VaultX, and Smart Mimo.",
  },
  {
    question: "What am I currently learning?",
    answer:
      "Alongside my BSc (Hons) Software Engineering coursework and my internship at the Prime Minister's Office, Sri Lanka (ICT Division), I'm strengthening my skills in TypeScript, Spring Boot, Laravel, scalable API design, and software engineering best practices.",
  },
  {
    question: "How can someone contact me?",
    answer:
      "You can email me directly at pramilacz2003@gmail.com, connect on LinkedIn, or explore my code on GitHub using the direct links in the Contact section below.",
  },
];
