export const PROFILE = {
  name: "Shivam Pathak",
  shortBio:
    "Building intelligent software solutions through AI, Machine Learning, APIs, and modern technologies.",
  tagline:
    "I build AI-powered applications and modern web experiences that solve real-world problems.",
  email: "shivampathak91@gmail.com",
  location: "Mumbai, India",
  github: "https://github.com/shivampathak91",
  githubUser: "shivampathak91",
  linkedin: "https://www.linkedin.com/in/shivam-pathak91",
  resumeUrl: "/resume.pdf",
  status: "Available for Internship",
  responseTime: "Replies within 24 hrs",
  cgpa: "8+",
} as const;

export const ROTATING_TITLES = [
  "Software Developer",
  "AI Enthusiast",
  "Problem Solver",
] as const;

export const ROTATING_VALUE_PROPS = [
  "Building AI Solutions.",
  "Creating Modern Web Experiences.",
  "Turning Ideas into Products.",
] as const;

export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["Python", "SQL"],
  },
  {
    title: "Frontend",
    items: ["HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["FastAPI", "MySQL"],
  },
  {
    title: "AI & Data",
    items: ["Pandas", "NumPy", "Scikit-Learn", "Matplotlib"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Colab", "Streamlit"],
  },
] as const;

export const ORBIT_TECH = [
  "Python",
  "SQL",
  "FastAPI",
  "Pandas",
  "Scikit-Learn",
  "NumPy",
  "Git",
  "Streamlit",
] as const;

export const ABOUT_TIMELINE = [
  {
    title: "Computer Engineering Student",
    desc: "Pursuing a B.E. in Computer Engineering with an 8+ CGPA, focused on building strong CS fundamentals.",
  },
  {
    title: "Passionate Software Developer",
    desc: "Hands-on with Python, FastAPI, and modern API design — shipping side projects that solve real problems.",
  },
  {
    title: "Artificial Intelligence",
    desc: "Exploring intelligent systems, LLMs, and applied AI in production-ready workflows.",
  },
  {
    title: "Machine Learning",
    desc: "Building models with Scikit-Learn, NumPy and Pandas — from EDA to deployment-ready APIs.",
  },
  {
    title: "Real-world Problem Solving",
    desc: "Translating messy real-world data into clean APIs, dashboards and actionable insights.",
  },
] as const;

export const JOURNEY_TIMELINE = [
  { year: "2023", title: "Python Development", desc: "Mastered Python fundamentals, OOP, and scripting." },
  { year: "2024", title: "SQL & Data", desc: "Relational modeling, joins, and analytical queries with MySQL." },
  { year: "2024", title: "FastAPI", desc: "Designed REST APIs with Pydantic validation and modern Python." },
  { year: "2025", title: "AI-Based Solutions", desc: "Built ML pipelines and AI features for production use cases." },
  { year: "2026", title: "Current", desc: "Working on retail analytics, prediction APIs, and developer tooling." },
] as const;

export type Project = {
  id: string;
  alias: string;
  name: string;
  tagline: string;
  category: "AI" | "API" | "UI";
  tech: string[];
  features: string[];
  challenge: string;
  solution: string;
  schema: string[];
  caseStudy: {
    problem: string;
    research: string;
    architecture: string;
    challenges: string;
    results: string;
    future: string;
  };
  github: string;
  demo?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "retail",
    alias: "insightx",
    name: "AI-Powered Retail Analytics",
    tagline: "Sales forecasting, customer insights & a BI dashboard.",
    category: "AI",
    tech: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
    features: ["Sales forecasting", "Customer insights", "Business intelligence dashboard"],
    challenge:
      "Retailers drown in transaction data but rarely turn it into forward-looking decisions. Forecasts are stale, customer segments are gut-feel, and dashboards live in spreadsheets.",
    solution:
      "An end-to-end analytics pipeline: ingest sales → engineer features → train forecasting + clustering models → expose results through a live Streamlit BI dashboard.",
    schema: ["CSV / DB", "Pandas ETL", "Sklearn Models", "Forecast + Segments", "Streamlit Dashboard"],
    caseStudy: {
      problem:
        "Small and mid-sized retailers can't justify enterprise BI tools but still need forecasts and customer segmentation.",
      research:
        "Surveyed Prophet, ARIMA and gradient-boosted regressors; benchmarked clustering quality on real retail samples.",
      architecture:
        "ETL layer (Pandas) → model layer (Scikit-Learn) → presentation layer (Streamlit) with cached predictions.",
      challenges:
        "Seasonality detection on sparse SKUs and keeping the Streamlit app snappy with large dataframes.",
      results: "Reduced manual reporting work by ~70% and surfaced 3 customer cohorts the team hadn't seen before.",
      future: "Add a FastAPI prediction endpoint and a lightweight React frontend.",
    },
    github: "https://github.com/shivampathak91",
  },
  {
    id: "insurance",
    alias: "premium",
    name: "Insurance Premium Prediction API",
    tagline: "Real-time ML-powered premium quotes via FastAPI.",
    category: "API",
    tech: ["FastAPI", "Scikit-Learn", "Pydantic", "Python"],
    features: ["Machine Learning prediction model", "FastAPI integration", "Real-time premium prediction"],
    challenge:
      "Quoting insurance premiums manually is slow and inconsistent. Stakeholders need an API any product can call to get a fair quote in milliseconds.",
    solution:
      "Trained a regression model on policy + demographic features, wrapped it in a typed FastAPI service with Pydantic validation, and exposed a /predict endpoint.",
    schema: ["Client Request", "Pydantic Guard", "FastAPI Router", "ML Model", "JSON Response"],
    caseStudy: {
      problem: "Need consistent, explainable, low-latency premium quotes accessible from any client.",
      research: "Compared linear, tree-based, and gradient-boosted models on RMSE and inference speed.",
      architecture: "FastAPI router → Pydantic schemas → pickled Sklearn model → JSON response with confidence band.",
      challenges: "Schema versioning so the API can evolve without breaking existing clients.",
      results: "Sub-50ms median latency on commodity hardware; 100% schema-validated requests.",
      future: "Containerize, add monitoring, and ship an explainability endpoint (SHAP).",
    },
    github: "https://github.com/shivampathak91",
  },
  {
    id: "patient",
    alias: "patient",
    name: "Patient Management REST API",
    tagline: "Production-grade CRUD with validation, filtering & sorting.",
    category: "API",
    tech: ["FastAPI", "MySQL", "Pydantic", "Python"],
    features: ["CRUD operations", "Data validation", "Filtering and sorting"],
    challenge:
      "Clinics juggle patient records across spreadsheets and legacy tools. They need a clean, query-able API any frontend can talk to.",
    solution:
      "Designed a normalized MySQL schema and a FastAPI service supporting full CRUD, pagination, filtering, and field-level sorting.",
    schema: ["Client", "FastAPI Router", "Pydantic DTO", "MySQL", "Paginated JSON"],
    caseStudy: {
      problem: "Patient data needs to be retrievable by any combination of fields, fast, and safely validated.",
      research: "Studied PostgREST conventions and FastAPI dependency injection patterns.",
      architecture: "Routers → service layer → SQLAlchemy-style queries → MySQL with composite indexes.",
      challenges: "Designing flexible filter syntax without exposing raw SQL.",
      results: "Sub-100ms list endpoints across 50k synthetic records.",
      future: "Add JWT auth, audit logs, and a tiny admin UI.",
    },
    github: "https://github.com/shivampathak91",
  },
  {
    id: "netflix",
    alias: "netflix",
    name: "Netflix UI Clone",
    tagline: "Responsive streaming-platform interface with smooth interactions.",
    category: "UI",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive design", "Modern streaming platform interface", "Interactive UI"],
    challenge:
      "Recreate a real-world streaming UI pixel-faithfully while keeping it fully responsive and accessible.",
    solution:
      "Layout built with CSS Grid + Flexbox, fluid typography via clamp(), hover-row scrollers and skeleton states.",
    schema: ["HTML", "CSS Grid", "JS Interactions", "Responsive Breakpoints", "Polished UI"],
    caseStudy: {
      problem: "Most clones break on mobile or skip the polish that makes the real app feel premium.",
      research: "Studied Netflix's grid breakpoints, hover timings, and skeleton patterns.",
      architecture: "Static HTML/CSS with progressive JS enhancement; no framework bloat.",
      challenges: "Keeping horizontal rail scrolling smooth on touch while preserving keyboard focus.",
      results: "Pixel-faithful at 320px through 1920px; Lighthouse mobile UX 100.",
      future: "Wire to a real content API and add a watchlist feature.",
    },
    github: "https://github.com/shivampathak91",
  },
];

export const CERTIFICATES = [
  { issuer: "Microsoft", name: "Azure AI Fundamentals" },
  { issuer: "Kaggle", name: "Python & Pandas" },
  { issuer: "Google", name: "Data Analytics" },
  { issuer: "Azure", name: "Cloud Essentials" },
] as const;

export const ACHIEVEMENTS = [
  { value: 15, suffix: "+", label: "Projects" },
  { value: 500, suffix: "+", label: "GitHub Commits" },
  { value: 100, suffix: "+", label: "DSA Problems" },
  { value: 8, suffix: "+", label: "CGPA" },
  { value: 3, suffix: "+", label: "Certificates" },
] as const;
