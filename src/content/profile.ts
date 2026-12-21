// Single source of truth for everything shown on the site.
// To update the portfolio, edit this file — the components only render it.

import type { StaticImageData } from "next/image";
import annaUniversityLogo from "@/assets/logos/anna-university.png";
import cycesLogo from "@/assets/logos/cyces.png";
import digitusLogo from "@/assets/logos/digitus.png";
import oracuzLogo from "@/assets/logos/oracuz.png";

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
  // Square logo (src/assets/logos). Leave out to show the fallback tile.
  logo?: StaticImageData;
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
  icon: "brain" | "server" | "shield" | "database" | "cloud" | "kanban";
  items: string[];
};

export const profile = {
  name: "Gogila Naveen K",
  shortName: "Naveen",
  initials: "GN",
  role: "AI/ML Engineer",
  location: "Bengaluru, India",
  currently: "Building document AI systems",
  tagline:
    "I build production AI systems — from LLM and OCR pipelines to the APIs, databases and servers that run them.",
  email: "gogilanaveenk@gmail.com",
  socials: {
    github: "https://github.com/Naveen-gk",
    linkedin: "https://www.linkedin.com/in/gogilanaveenk/",
  },
  about: [
    "I'm an AI/ML engineer who builds generative-AI systems that read messy, real-world documents and turn them into structured, production-ready output.",
    "My work covers the whole path to production — OCR and LLM pipelines, FastAPI services, PostgreSQL data models, automated tests, and the Linux servers they run on. Before moving into engineering full-time I ran Agile delivery as an Associate Delivery Manager, so I care as much about shipping predictably as about the model itself.",
    "I hold an M.Tech in Information Technology from Anna University, MIT Campus, Chennai.",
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
    logo: digitusLogo,
    points: [
      "Building generative-AI solutions that turn unstructured documents into structured, production-ready output.",
      "Designing REST APIs with FastAPI and Pydantic validation, backed by PostgreSQL and SQLAlchemy.",
      "Developing document-AI pipelines that combine image preprocessing, OCR and LLM-based structured extraction.",
      "Writing automated test suites and deploying services on Linux.",
    ],
    tags: ["Python", "FastAPI", "LLMs", "OCR", "PostgreSQL", "Docker"],
  },
  {
    company: "Cyces Innovation Labs LLP",
    role: "Associate Delivery Manager (Intern)",
    period: "Jul 2025 — Sep 2025",
    location: "Chennai, India",
    logo: cycesLogo,
    points: [
      "Orchestrated Agile sprints, reaching a 95% sprint completion rate and cutting backlog spillover by 20%.",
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
    logo: oracuzLogo,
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
    title: "AI Based Label Generation",
    context: "Professional work · Private",
    summary:
      "An end-to-end pipeline that reads messy, multi-format documents and turns them into clean, structured data that downstream systems can use.",
    points: [
      "Multi-format ingestion with OCR and image clean-up",
      "LLM-based extraction validated against typed schemas",
      "API-first backend with a relational data model and automated tests",
    ],
    tags: ["FastAPI", "LLMs", "OCR", "OpenCV", "PostgreSQL", "ZPL"],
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
    items: ["LLM pipelines", "AI orchestration", "Workflow design", "MCP integrations", "LLM evaluation", "OCR & document parsing", "OpenCV"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    items: ["Python", "REST APIs", "Pydantic", "Swagger / OpenAPI", "pytest", "Streamlit"],
  },
  {
    title: "Security",
    icon: "shield",
    items: ["API authentication", "Bearer tokens", "Protected API docs", "Input validation", "Access control"],
  },
  {
    title: "Data & Databases",
    icon: "database",
    items: ["PostgreSQL", "SQL", "MongoDB", "NumPy", "Tableau"],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    items: ["Docker", "Linux (Ubuntu)", "Nginx", "Server hosting", "AceCloud", "Git & GitHub"],
  },
  {
    title: "Delivery & Leadership",
    icon: "kanban",
    items: ["Agile / Scrum", "Jira", "Sprint planning", "Risk management", "Team management"],
  },
];

export const education = [
  {
    degree: "M.Tech, Information Technology",
    school: "Anna University, MIT Campus - Chennai",
    period: "2023 — 2025",
    note: "CGPA 7.5",
    logo: annaUniversityLogo,
  },
  {
    degree: "B.E., Computer Science & Engineering",
    school: "Anna University, UCE Campus - Nagercoil",
    period: "2019 — 2023",
    note: "CGPA 7.7",
    logo: annaUniversityLogo,
  },
];

export const certifications = [
  "IBM Developer Skills — Cloud",
  "Python — HackerRank",
  "Problem Solving — HackerRank",
  "Project-Based Learning — NASSCOM",
];

export const achievements = [
  "Recognised at a National Seminar for an outstanding poster on IT sustainability and business impact.",
  "Placement Representative for the Department of IT at Anna University, MIT Campus — coordinated placement activities.",
];

export const languages = ["English (Professional)", "Tamil (Native)", "Malayalam (Conversational)"];
