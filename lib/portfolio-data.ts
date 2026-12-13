export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectMeta {
  title: string;
  category: "AI & Computer Vision" | "Full-Stack Web" | "Systems & Mobile";
  summary: string;
  stack: string[];
  featured?: boolean;
  diagramType:
    | "vision"
    | "rescue"
    | "tutor"
    | "analytics"
    | "realtime"
    | "bridge"
    | "web";
}

export type CredentialCategory =
  | "Professional Experience"
  | "Technical Certifications"
  | "Workshops & Training"
  | "Leadership & Activities";

export interface CredentialItem {
  id: string;
  credentialNumber: string;
  title: string;
  organization: string;
  location?: string;
  recipient: string;
  dateLabel: string;
  category: CredentialCategory;
  shortDescription: string;
  fullDescription: string;
  skills: string[];
  signatory: string;
  tone: "dark" | "light";
}

export const PROFILE = {
  name: "Muhammed Nihal KP",
  shortName: "Nihal",
  monogram: "N",
  role: "AI & Data Science Developer",
  degree: "B.Tech Artificial Intelligence & Data Science",
  institution: "MES College of Engineering, Kuttippuram",
  location: "South India",
  email: "muhamednihal190@gmail.com",
  githubUsername: "nihal4808",
  avatar: "/nihal-avatar.png",
  links: {
    github: "https://github.com/nihal4808",
    linkedin: "https://www.linkedin.com/in/muhammed-nihal-k-p-864230291",
    instagram: "https://www.instagram.com/___niha.l___",
    email: "mailto:muhamednihal190@gmail.com",
  },
} as const;

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description:
      "Core languages used across ML pipelines, full-stack web apps, and mobile clients.",
    items: ["Python", "TypeScript", "JavaScript", "Dart", "HTML5", "CSS3"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Computer vision detection, segmentation, depth estimation, and applied ML.",
    items: [
      "Deep Learning",
      "YOLOv8",
      "YOLOv8-Seg",
      "MiDaS",
      "OpenCV",
      "MediaPipe",
      "scikit-learn",
    ],
  },
  {
    id: "web",
    title: "Web Development",
    description:
      "Modern reactive interfaces, server-rendered apps, and responsive design systems.",
    items: ["Next.js", "React", "Tailwind CSS", "Vite", "Framer Motion"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "API services, real-time multiplayer state, and interactive ML dashboards.",
    items: ["FastAPI", "Streamlit", "Node.js", "REST APIs", "Web Audio API"],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Cloud real-time synchronization and structured local persistence.",
    items: ["Firebase Realtime Database", "SQLite", "Prisma"],
  },
  {
    id: "tools",
    title: "Development Tools",
    description:
      "Cross-platform frameworks, model export, version control, and cloud deployment.",
    items: ["Power BI", "Flutter", "ONNX", "Git", "GitHub", "Vercel", "Render"],
  },
];

/**
 * Verified metadata for repositories under github.com/nihal4808.
 * Enriches live GitHub API entries with verified details from their repositories
 * without fabricating screenshots, URLs, or unverified features.
 */
export const VERIFIED_PROJECT_META: Record<string, ProjectMeta> = {
  "pothole-ai": {
    title: "Pothole AI",
    category: "AI & Computer Vision",
    summary:
      "Multi-task road anomaly detection and severity estimation pipeline uniting YOLOv8 detection, YOLOv8-Seg segmentation, and MiDaS depth estimation with FastAPI and Streamlit interfaces.",
    stack: ["Python", "YOLOv8", "YOLOv8-Seg", "MiDaS", "OpenCV", "FastAPI", "Streamlit"],
    featured: true,
    diagramType: "vision",
  },
  ResQ: {
    title: "ResQ",
    category: "AI & Computer Vision",
    summary:
      "AI-based victim detection and rescue prioritization system designed to assist rapid triage and response.",
    stack: ["AI & Computer Vision", "Victim Detection", "Rescue Prioritization"],
    featured: true,
    diagramType: "rescue",
  },
  studio: {
    title: "STUART",
    category: "Full-Stack Web",
    summary:
      "AI-powered learning companion featuring conversational tutoring, PDF/document parsing, text-to-speech audio explanations, automated assignment evaluation, and mastery progress tracking.",
    stack: ["Next.js", "TypeScript", "OpenAI", "Firebase", "Tailwind CSS"],
    featured: true,
    diagramType: "tutor",
  },
  "Trading-Inteligence": {
    title: "TradeMind",
    category: "Full-Stack Web",
    summary:
      "Offline-first trading intelligence and analytics platform combining a trading journal, performance charts, roadmap-driven weekly planning, and psychology tracking.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "SQLite", "Recharts"],
    featured: true,
    diagramType: "analytics",
  },
  Duno: {
    title: "DUNO",
    category: "Full-Stack Web",
    summary:
      "Real-time multiplayer card game supporting 2–4 players per room with 6-character room codes, rejoin recovery, Web Audio API sound effects, and Firebase Realtime Database sync.",
    stack: ["JavaScript", "Firebase Realtime DB", "Web Audio API", "CSS3"],
    featured: true,
    diagramType: "realtime",
  },
  Mood2Food: {
    title: "Mood2Food Portal",
    category: "Full-Stack Web",
    summary:
      "Interactive React and Vite web frontend connected to the Mood2Food AI recommendation API for mood-based food discovery.",
    stack: ["React", "Vite", "JavaScript", "REST API"],
    featured: false,
    diagramType: "web",
  },
  "mood2food-api": {
    title: "Mood2Food API",
    category: "AI & Computer Vision",
    summary:
      "FastAPI and scikit-learn recommendation backend serving POST /recommend endpoints for the Mood2Food platform.",
    stack: ["Python", "FastAPI", "scikit-learn", "pandas"],
    featured: false,
    diagramType: "bridge",
  },
  "gyro-ball-game": {
    title: "Gyro-Ball Game",
    category: "Systems & Mobile",
    summary:
      "Cross-platform game bridging a Flutter mobile sensor controller with a Python-based PC game engine.",
    stack: ["Python", "Flutter", "Cross-Platform"],
    featured: false,
    diagramType: "bridge",
  },
  "cv-n-": {
    title: "Multi-Theme CV Editor",
    category: "Full-Stack Web",
    summary:
      "Browser-based resume editor with 5 switchable themes, Cropper.js profile photo cropping, live Firebase sync, and client-side A4 PDF generation.",
    stack: ["HTML5", "JavaScript", "Firebase", "jsPDF", "Cropper.js"],
    featured: false,
    diagramType: "web",
  },
  my_mahal: {
    title: "Mahal Management",
    category: "Systems & Mobile",
    summary:
      "Cross-platform mobile management application built with Flutter and Dart.",
    stack: ["Dart", "Flutter"],
    featured: false,
    diagramType: "bridge",
  },
  "puzzle-cam": {
    title: "Puzzle Cam",
    category: "AI & Computer Vision",
    summary:
      "Browser-based camera puzzle using MediaPipe Hands for real-time hand tracking and pinch-drag interaction.",
    stack: ["JavaScript", "MediaPipe Hands", "Web Camera", "HTML5"],
    featured: false,
    diagramType: "vision",
  },
  iftarcode: {
    title: "IftarCode",
    category: "Full-Stack Web",
    summary:
      "Next.js and TypeScript web application built with Tailwind CSS and Framer Motion.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    featured: false,
    diagramType: "web",
  },
};

/**
 * Repositories that are profile config, empty placeholders, or personal event demos.
 * Kept in the overall GitHub profile count while keeping the project showcase focused.
 */
export const HIDDEN_SHOWCASE_REPOS = new Set([
  "nihal4808",
  "muhammed-nihal-kp",
  "Sahad-Faseeha",
  "Nahla-Riswan",
  "Riswan-Nahla",
  "lotte-demo",
  "farewell",
  "portfolio-nihal",
  "nesting-demo",
  "realtime-detection",
  "StudyWormhole",
  "GIGO",
]);

/**
 * Verified credentials extracted directly from documents in public/certificate.
 * Every title, organization, date, credential ID, and signatory is verified
 * against the original source document without fabricating missing fields.
 */
export const VERIFIED_CREDENTIALS: CredentialItem[] = [
  {
    id: "zoople-internship",
    credentialNumber: "CRED-01 · INTERNSHIP",
    title: "Deep Learning & Power BI Internship",
    organization: "Zoople Technologies Pvt Ltd",
    location: "Cochin, Kerala, India",
    recipient: "Muhammed Nihal K P",
    dateLabel: "June 2026 (Issued 27 Jul 2026)",
    category: "Professional Experience",
    shortDescription:
      "Completed an intensive industry internship focused on Deep Learning and Power BI analytics from 01 June to 30 June 2026.",
    fullDescription:
      "Successfully completed a one-month internship in Deep Learning & Power BI with Zoople Technologies Pvt Ltd from 01 June 2026 to 30 June 2026, recognized for dedication, enthusiasm to learn, and professional discipline.",
    skills: ["Deep Learning", "Power BI", "Data Analytics", "Applied ML"],
    signatory: "Drisya Vijay · HR Manager",
    tone: "dark",
  },
  {
    id: "kerala-police-cfr",
    credentialNumber: "CRED-02 · CYBER DIVISION",
    title: "Cyber First Responder Programme",
    organization: "Kerala Police · Cyber Operations",
    location: "Kerala, India",
    recipient: "Muhammed Nihal KP",
    dateLabel: "Verified Credential",
    category: "Technical Certifications",
    shortDescription:
      "Recognized by Kerala Police Cyber Division for completing the Cyber First Responder Awareness Programme and taking the Cyber Safety Pledge.",
    fullDescription:
      "Awarded by Kerala Police in recognition of completing the Cyber First Responder Awareness Programme under the Community Led Initiative for Cyber Resilient Keralam (CLiCK) and committing to the Cyber Safety Pledge.",
    skills: [
      "Cyber Safety",
      "Cyber First Response",
      "Digital Resilience",
      "Security Awareness",
    ],
    signatory: "ADGP Cyber Operations & DGP, State Police Chief",
    tone: "light",
  },
  {
    id: "neurobots-agentic-ai",
    credentialNumber: "ID · NEU896BOTS",
    title: "Agentic AI Workshop",
    organization: "Neurobots · Global Robotics Championship",
    location: "IIT Palakkad",
    recipient: "Muhammed Nihal KP",
    dateLabel: "17 January 2026",
    category: "Workshops & Training",
    shortDescription:
      "Completed the hands-on Agentic AI Workshop hosted during the Neurobots Global Robotics Championship 2026 at IIT Palakkad.",
    fullDescription:
      "Successfully completed and actively participated in the Agentic AI Workshop organized by Neurobots (Global Robotics Championship 2026) held on 17 January 2026 at IIT Palakkad.",
    skills: ["Agentic AI", "Autonomous Workflows", "Applied AI"],
    signatory: "Janvi Jyoti · CEO",
    tone: "light",
  },
  {
    id: "neurobots-hackathon-novaa",
    credentialNumber: "ID · NEU528BOTS",
    title: "Neurobots Hackathon — Team NOVAA",
    organization: "Neurobots · Global Robotics Championship",
    location: "IIT Palakkad",
    recipient: "Muhammed Nihal KP",
    dateLabel: "17 January 2026",
    category: "Leadership & Activities",
    shortDescription:
      "Competed as a member of Team NOVAA in the Neurobots Hackathon held on 17 January 2026 at IIT Palakkad.",
    fullDescription:
      "Successfully participated in the Neurobots Hackathon (Global Robotics Championship 2026) held on 17 January 2026 at IIT Palakkad as a valued member of Team NOVAA.",
    skills: ["Team NOVAA", "Hackathon Prototyping", "Collaborative Engineering"],
    signatory: "Janvi Jyoti · CEO",
    tone: "dark",
  },
];
