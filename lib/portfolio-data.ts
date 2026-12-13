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
  diagramType: "vision" | "tutor" | "analytics" | "realtime" | "bridge" | "web";
}

export interface ActivityItem {
  period: string;
  role: string;
  organization: string;
  type: "Education" | "Technical Focus" | "System Engineering" | "Visual & Creative";
  description: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Muhammed Nihal KP",
  shortName: "Nihal",
  monogram: "N",
  role: "AI & Data Science Developer",
  headlineRole: "AI & Data Engineering",
  institution: "MES College of Engineering",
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
    description: "Core languages used across model pipelines, web apps, and mobile clients.",
    items: ["Python", "TypeScript", "JavaScript", "Dart", "HTML5", "CSS3"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Computer vision detection, segmentation, depth estimation, and applied ML.",
    items: ["YOLOv8", "YOLOv8-Seg", "MiDaS", "OpenCV", "Computer Vision", "Machine Learning"],
  },
  {
    id: "web",
    title: "Web Development",
    description: "Modern reactive interfaces, static/server rendering, and structured design systems.",
    items: ["Next.js", "React", "Tailwind CSS", "Vite", "Framer Motion"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "API endpoints, real-time multiplayer state, and interactive data dashboards.",
    items: ["Python APIs", "Streamlit", "Node.js", "REST APIs", "Web Audio API"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Cloud real-time synchronization and structured local persistence.",
    items: ["Firebase Realtime Database", "SQLite", "Prisma"],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Cross-platform frameworks, version control, 3D web rendering, and deployment.",
    items: ["Flutter", "Git", "GitHub", "Vercel", "Three.js", "Render"],
  },
];

/**
 * Verified metadata for repositories under github.com/nihal4808.
 * Only used to enrich live GitHub API entries with verified details from their READMEs
 * and existing portfolio descriptions; never fabricates URLs or live demos.
 */
export const VERIFIED_PROJECT_META: Record<string, ProjectMeta> = {
  "pothole-ai": {
    title: "Pothole AI",
    category: "AI & Computer Vision",
    summary:
      "Hybrid multi-task deep learning framework combining YOLOv8 detection, YOLOv8-Seg segmentation, and MiDaS depth estimation into a unified pipeline for severity classification with a Streamlit dashboard.",
    stack: ["Python", "YOLOv8", "YOLOv8-Seg", "MiDaS", "OpenCV", "Streamlit"],
    featured: true,
    diagramType: "vision",
  },
  studio: {
    title: "STUART — AI Learning Companion",
    category: "Full-Stack Web",
    summary:
      "AI-powered tutoring system featuring contextual dialogue, PDF/document parsing, text-to-speech audio explanations, automated assignment evaluation, and dynamic mastery tracking.",
    stack: ["TypeScript", "Next.js", "AI Tutoring", "Document Parsing", "TTS"],
    featured: true,
    diagramType: "tutor",
  },
  "Trading-Inteligence": {
    title: "TradeMind — Trading Intelligence",
    category: "Full-Stack Web",
    summary:
      "Offline-first trading intelligence and analytics platform combining performance journaling, roadmap-driven weekly planning, and psychology tracking.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "SQLite"],
    featured: true,
    diagramType: "analytics",
  },
  Duno: {
    title: "DUNO — Real-Time Card Game",
    category: "Full-Stack Web",
    summary:
      "Mobile-first 2–4 player multiplayer card game featuring 6-character room codes, session rejoin support, Web Audio API feedback, and live Firebase Realtime Database synchronization.",
    stack: ["JavaScript", "Firebase Realtime DB", "Web Audio API", "Responsive UI"],
    featured: true,
    diagramType: "realtime",
  },
  Mood2Food: {
    title: "Mood2Food Developer Portal",
    category: "Full-Stack Web",
    summary:
      "Interactive React and Vite web application powered by a Python recommendation backend that maps user mood states to tailored food suggestions.",
    stack: ["React", "Vite", "JavaScript", "REST API", "Python Backend"],
    featured: false,
    diagramType: "web",
  },
  "mood2food-api": {
    title: "Mood2Food API",
    category: "AI & Computer Vision",
    summary:
      "Python recommendation backend serving POST /recommend endpoints for the Mood2Food AI food recommendation platform.",
    stack: ["Python", "REST API", "Render"],
    featured: false,
    diagramType: "bridge",
  },
  "gyro-ball-game": {
    title: "Gyro-Ball Cross-Platform Engine",
    category: "Systems & Mobile",
    summary:
      "Cross-platform gaming architecture bridging Flutter mobile sensor controllers with a Python-based PC game engine.",
    stack: ["Python", "Flutter", "Cross-Platform"],
    featured: false,
    diagramType: "bridge",
  },
  "cv-n-": {
    title: "Multi-Theme CV Editor",
    category: "Full-Stack Web",
    summary:
      "Browser-based resume editor with 5 switchable layouts, Cropper.js profile photo cropping, live Firebase sync, and client-side A4 PDF export via html2canvas and jsPDF.",
    stack: ["HTML5", "CSS3", "JavaScript", "Firebase", "jsPDF", "Cropper.js"],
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
  iftarcode: {
    title: "IftarCode",
    category: "Full-Stack Web",
    summary:
      "Next.js and TypeScript web application deployed on Vercel.",
    stack: ["Next.js", "TypeScript", "Vercel"],
    featured: false,
    diagramType: "web",
  },
  "puzzle-cam": {
    title: "Puzzle Cam",
    category: "Full-Stack Web",
    summary:
      "Interactive browser-based camera puzzle web application.",
    stack: ["HTML5", "JavaScript", "Web Camera"],
    featured: false,
    diagramType: "web",
  },
  "realtime-detection": {
    title: "Realtime Detection",
    category: "AI & Computer Vision",
    summary:
      "Real-time computer vision detection experiment and inference workflow.",
    stack: ["Computer Vision", "Real-Time Inference"],
    featured: false,
    diagramType: "vision",
  },
};

/**
 * Repositories that are profile config or personal event templates rather than engineering showcases.
 * Kept accessible in the full GitHub count/profile, filtered from the main engineering project showcase.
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
]);

export const ACTIVITIES_AND_EXPERIENCE: ActivityItem[] = [
  {
    period: "Final Year · B.Tech",
    role: "AI & Data Engineering Undergraduate",
    organization: "MES College of Engineering, South India",
    type: "Education",
    description:
      "Pursuing undergraduate engineering studies in Artificial Intelligence and Data Engineering, focusing on applied deep learning, computer vision, and scalable software architecture.",
    highlights: [
      "Applied computer vision research in multi-task road anomaly detection and severity estimation",
      "Hands-on system design across Python ML pipelines, databases, and full-stack web delivery",
    ],
  },
  {
    period: "Core Focus",
    role: "Computer Vision & Multi-Task AI Systems",
    organization: "Independent Research & Engineering",
    type: "Technical Focus",
    description:
      "Designing end-to-end perception workflows that unite object detection, instance segmentation, and monocular depth estimation into interpretable dashboards.",
    highlights: [
      "Integrated YOLOv8, YOLOv8-Seg, and MiDaS into unified Streamlit inspection interfaces",
      "Built preprocessing pipelines utilizing resizing, denoising, CLAHE, and gamma calibration",
    ],
  },
  {
    period: "Product Engineering",
    role: "Full-Stack Web & Cross-Platform Systems",
    organization: "Open-Source & Product Prototypes",
    type: "System Engineering",
    description:
      "Developing responsive web applications, real-time multiplayer experiences, and mobile-to-PC interactive software architectures.",
    highlights: [
      "Built offline-first analytics platforms with Next.js, TypeScript, Prisma, and SQLite",
      "Connected Flutter mobile controllers with Python engines and synced web clients via Firebase",
    ],
  },
  {
    period: "Beyond Code",
    role: "Visual Documentation & Interactive 3D",
    organization: "Personal Photography Archive",
    type: "Visual & Creative",
    description:
      "Exploring photography and WebGL spatial rendering to present visual stories alongside engineering work.",
    highlights: [
      "Curated a 12-frame visual archive rendered inside a custom Three.js WebGL gallery",
    ],
  },
];
