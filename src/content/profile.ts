// Single source of truth for everything shown on the site.
// To update the portfolio, edit this file — the components only render it.

export type Link = { label: string; href: string };

export type Highlight = {
  value: string; // the big number, e.g. "95%"
  label: string; // what it means, e.g. "sprint completion rate"
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export type Project = {
  title: string;
  context: string; // where / in what capacity it was built
  summary: string;
  points: string[];
  tags: string[];
  featured?: boolean;
  links?: Link[];
};

export type SkillGroup = {
  title: string;
  icon: "brain" | "server" | "scan" | "database" | "cloud" | "kanban";
  items: string[];
};

export const profile = {
  name: "Gogila Naveen K",
  shortName: "Naveen",
  initials: "GN",
  role: "AI/ML Engineer",
  location: "Bengaluru, India",
  currently: "Building document AI at Digitus",
  tagline:
    "I build production AI systems — from LLM and OCR pipelines to the APIs, databases and servers that run them.",
  email: "gogilanaveenk@gmail.com",
  socials: {
    github: "https://github.com/Naveen-gk",
    linkedin: "https://www.linkedin.com/in/gogilanaveenk/",
  },
  about: [
    "I'm an AI/ML engineer at Digitus Business Solutions, where I build generative-AI systems that read messy, real-world documents and turn them into structured, production-ready output.",
    "My work covers the whole path to production — OCR and LLM pipelines, FastAPI services, PostgreSQL data models, automated tests, and the Linux servers they run on. Before moving into engineering full-time I ran Agile delivery as an Associate Delivery Manager, so I care as much about shipping predictably as about the model itself.",
    "I hold an M.Tech in Information Technology from Madras Institute of Technology and I'm working towards my PMP certification.",
  ],
};

// The numbers shown under "About". Pick the few that best represent you.
// TODO(human): add 4 highlights (value + label) from your experience.
export const highlights: Highlight[] = [];

export const experience: Experience[] = [
  {
    company: "Digitus Business Solutions",
    role: "Trainee Consultant — AI/ML Developer",
    period: "Oct 2025 — Present",
    location: "Bengaluru, India",
    current: true,
    points: [
      "Building a generative-AI platform that turns customer specification documents (PDF, Word, Excel, PowerPoint, images) into printer-ready industrial labels.",
      "Designed the versioned FastAPI service with Pydantic v2 validation, bearer-token auth and protected API docs, backed by PostgreSQL 16 through SQLAlchemy.",
      "Built the document-AI pipeline: OpenCV preprocessing, OCR with PaddleOCR and Tesseract, and structured extraction with OpenAI and Gemini 2.5 Pro.",
      "Generate ZPL label code with barcode and Data Matrix encoding, verified by decoding with zxing-cpp; previews render through Labelary with a local fallback.",
      "Deployed on a Linux server behind Nginx and covered the API with 118 automated pytest tests.",
    ],
    tags: ["Python", "FastAPI", "LLMs", "OCR", "PostgreSQL", "Docker", "Nginx"],
  },
  {
    company: "Cyces Innovation Labs LLP",
    role: "Associate Delivery Manager (Intern)",
    period: "Jul 2025 — Sep 2025",
    location: "Chennai, India",
    points: [
      "Orchestrated 3+ Agile sprints (15+ user stories each), reaching a 95% sprint completion rate and cutting backlog spillover by 20%.",
      "Implemented Jira dashboards for delivery governance, reducing weekly reporting time.",
      "Ran stakeholder sessions to clarify requirements, lowering change requests, and led risk identification to minimise sprint interruptions.",
    ],
    tags: ["Agile", "Scrum", "Jira", "Stakeholder management"],
  },
  {
    company: "Oracuz InfoTech Pvt. Ltd",
    role: "Web UI Developer (Intern)",
    period: "Dec 2022 — Feb 2023",
    location: "Trivandrum, India",
    points: [
      "Delivered 3 UI enhancements that improved task completion speed.",
      "Contributed to sprint planning and retrospectives, helping ship 2 major updates on time.",
      "Integrated feedback-driven design changes, improving usability scores in internal testing.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
  },
];

export const projects: Project[] = [
  {
    title: "AI Label Generation Platform",
    context: "Digitus · Current · Private codebase",
    summary:
      "An end-to-end system that reads customer specification documents and generates printer-ready industrial labels — replacing hours of manual label design.",
    points: [
      "Multi-format ingestion (PDF, Word, Excel, PowerPoint, images) with OCR and OpenCV clean-up",
      "LLM extraction with two providers (OpenAI, Gemini 2.5 Pro) validated by Pydantic schemas",
      "ZPL output with barcode / Data Matrix generation and decode-back verification",
      "FastAPI + PostgreSQL backend, 118 pytest tests, deployed behind Nginx",
    ],
    tags: ["FastAPI", "OpenAI", "Gemini", "PaddleOCR", "OpenCV", "PostgreSQL", "ZPL"],
    featured: true,
  },
  {
    title: "Integrated e-Governance System",
    context: "M.Tech Capstone · Project Lead",
    summary:
      "A citizen-services platform with an NLP chatbot, hardened authentication and an optimised database layer, taken all the way to production go-live.",
    points: [
      "Led delivery of the NLP chatbot and backend optimisations",
      "Secure authentication and DB tuning cut response time by 40%",
      "Documented system runbooks and security controls for go-live",
    ],
    tags: ["NLP", "Python", "Auth", "SQL"],
    links: [{ label: "Code", href: "https://github.com/Naveen-gk/e-gov" }],
  },
  {
    title: "Object Recognition in UAV Imagery",
    context: "Deep Learning Research",
    summary:
      "A deep-learning model that recognises objects in drone footage, scaled to process 10k+ images in real time.",
    points: [
      "92% recognition accuracy on UAV imagery",
      "Pipeline scaled to 10k+ images in real time",
    ],
    tags: ["Deep Learning", "Computer Vision", "Python"],
  },
  {
    title: "Sign-Language Video Chat",
    context: "Accessibility · Deep Learning",
    summary:
      "A video-chat tool that captures American Sign Language gestures from the camera and converts them to real-time text, so deaf and hearing users can talk naturally.",
    points: [
      "Real-time gesture recognition from webcam input",
      "Live gesture-to-text translation inside the call",
    ],
    tags: ["Python", "Deep Learning", "Computer Vision"],
    links: [{ label: "Code", href: "https://github.com/Naveen-gk/video-chat-application-" }],
  },
  {
    title: "Containment Zone Alert System",
    context: "IBM Skills Initiative",
    summary:
      "An Android client and Python API that alert users with GPS-based warnings when they enter pandemic containment zones.",
    points: [
      "Location-aware alerts from device GPS and real-time zone data",
      "Mobile app integrated with Python backend APIs",
    ],
    tags: ["Android", "Python", "Geolocation", "REST APIs"],
    links: [{ label: "Code", href: "https://github.com/Naveen-gk/IBM-project" }],
  },
];

export const skills: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    icon: "brain",
    items: ["OpenAI API", "Gemini 2.5 Pro", "LLM pipelines", "Prompt engineering", "scikit-learn", "Deep learning", "HDBSCAN"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    items: ["Python 3.12", "FastAPI", "Pydantic v2", "SQLAlchemy", "REST APIs", "Streamlit", "pytest"],
  },
  {
    title: "Document AI & Vision",
    icon: "scan",
    items: ["PaddleOCR", "Tesseract", "OpenCV", "Pillow", "PDF / Office parsing", "Barcodes & Data Matrix", "ZPL"],
  },
  {
    title: "Data & Databases",
    icon: "database",
    items: ["PostgreSQL 16", "Alembic", "pandas", "NumPy", "SciPy", "Tableau"],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    items: ["Docker", "Linux (Ubuntu)", "Nginx", "Microsoft Azure", "Git & GitHub"],
  },
  {
    title: "Delivery & Leadership",
    icon: "kanban",
    items: ["Agile / Scrum", "Jira", "Sprint planning", "Risk management", "Stakeholder management"],
  },
];

export const education = [
  {
    degree: "M.Tech, Information Technology",
    school: "Madras Institute of Technology, Chennai",
    period: "2025",
    note: "CGPA 7.5",
  },
  {
    degree: "B.E., Computer Science & Engineering",
    school: "University College of Engineering, Nagercoil",
    period: "2023",
    note: "CGPA 7.7",
  },
];

export const certifications = [
  "PMP — in progress",
  "IBM Developer Skills — Cloud",
  "Python — HackerRank",
  "Problem Solving — HackerRank",
  "Project-Based Learning — NASSCOM",
];

export const achievements = [
  "Placement Representative at MIT — coordinated placements for 200+ students with 15+ recruiters.",
  "Recognised at a National Seminar for an outstanding poster on IT sustainability and business impact.",
];

export const languages = ["English (Professional)", "Tamil (Native)", "Malayalam (Bilingual)"];
