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

export interface ActivityItem {
  period: string;
  role: string;
  organization: string;
  type: "Education" | "Technical Focus" | "System Engineering";
  description: string;
  highlights: string[];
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
    items: ["Flutter", "ONNX", "Git", "GitHub", "Vercel", "Render"],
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

export const ACTIVITIES_AND_EXPERIENCE: ActivityItem[] = [
  {
    period: "Final Year · B.Tech",
    role: "B.Tech Artificial Intelligence & Data Science",
    organization: "MES College of Engineering, Kuttippuram",
    type: "Education",
    description:
      "Pursuing undergraduate engineering studies in Artificial Intelligence & Data Science, focusing on applied machine learning, computer vision, and full-stack software development.",
    highlights: [
      "Applied computer vision development in multi-task road anomaly detection and severity estimation",
      "End-to-end engineering across Python ML pipelines, databases, and full-stack web delivery",
    ],
  },
  {
    period: "Core Focus",
    role: "Computer Vision & Intelligent Systems",
    organization: "Applied AI Development",
    type: "Technical Focus",
    description:
      "Building practical perception and AI workflows that unite object detection, segmentation, depth estimation, and interactive evaluation tools.",
    highlights: [
      "Integrated YOLOv8, YOLOv8-Seg, and MiDaS into unified FastAPI and Streamlit interfaces",
      "Designed AI-assisted workflows including victim detection prioritization and conversational tutoring",
    ],
  },
  {
    period: "Product Engineering",
    role: "Full-Stack Web & Cross-Platform Systems",
    organization: "Open-Source Software Builds",
    type: "System Engineering",
    description:
      "Engineering responsive web platforms, real-time multiplayer applications, and cross-platform mobile-to-PC software systems.",
    highlights: [
      "Built offline-first analytics platforms with Next.js, TypeScript, Prisma, and SQLite",
      "Connected Flutter mobile controllers with Python engines and synced web apps via Firebase",
    ],
  },
];
