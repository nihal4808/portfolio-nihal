export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  stargazers_count?: number;
  updated_at?: string;
}

const VERIFIED_FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "pothole-ai",
    html_url: "https://github.com/nihal4808/pothole-ai",
    description:
      "Multi-task road anomaly detection and severity estimation combining YOLOv8, YOLOv8-Seg, and MiDaS.",
    homepage: null,
    language: "Python",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 2,
    name: "ResQ",
    html_url: "https://github.com/nihal4808/ResQ",
    description:
      "AI-based victim detection and rescue prioritization system.",
    homepage: null,
    language: "Python",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 3,
    name: "studio",
    html_url: "https://github.com/nihal4808/studio",
    description:
      "STUART: AI-powered learning companion with conversational tutoring, PDF parsing, and progress tracking.",
    homepage: null,
    language: "TypeScript",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 4,
    name: "Trading-Inteligence",
    html_url: "https://github.com/nihal4808/Trading-Inteligence",
    description:
      "TradeMind: Offline-first trading intelligence and analytics platform built with Next.js, Prisma, and SQLite.",
    homepage: null,
    language: "TypeScript",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 5,
    name: "Duno",
    html_url: "https://github.com/nihal4808/Duno",
    description:
      "Real-time multiplayer card game synchronized via Firebase Realtime Database.",
    homepage: null,
    language: "JavaScript",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 6,
    name: "Mood2Food",
    html_url: "https://github.com/nihal4808/Mood2Food",
    description:
      "React + Vite web client for the Mood2Food AI recommendation API.",
    homepage: "https://mood2-food.vercel.app",
    language: "JavaScript",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 7,
    name: "mood2food-api",
    html_url: "https://github.com/nihal4808/mood2food-api",
    description:
      "FastAPI and scikit-learn recommendation backend powering Mood2Food.",
    homepage: null,
    language: "Python",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 8,
    name: "gyro-ball-game",
    html_url: "https://github.com/nihal4808/gyro-ball-game",
    description:
      "Cross-platform game bridging Flutter mobile sensor controllers with a Python PC engine.",
    homepage: null,
    language: "Python",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 9,
    name: "cv-n-",
    html_url: "https://github.com/nihal4808/cv-n-",
    description:
      "Multi-theme CV editor with Firebase sync, image cropping, and A4 PDF generation.",
    homepage: "https://cv-n.vercel.app",
    language: "HTML",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 10,
    name: "my_mahal",
    html_url: "https://github.com/nihal4808/my_mahal",
    description: "Flutter mobile management application.",
    homepage: null,
    language: "Dart",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 11,
    name: "puzzle-cam",
    html_url: "https://github.com/nihal4808/puzzle-cam",
    description:
      "MediaPipe Hands webcam puzzle with pinch-drag gesture control.",
    homepage: "https://puzzlecam.vercel.app",
    language: "HTML",
    fork: false,
    stargazers_count: 0,
  },
  {
    id: 12,
    name: "iftarcode",
    html_url: "https://github.com/nihal4808/iftarcode",
    description: "Next.js and TypeScript web application.",
    homepage: "https://iftarcode.vercel.app",
    language: "TypeScript",
    fork: false,
    stargazers_count: 0,
  },
];

export async function fetchGitHubProjects(
  username: string
): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated&direction=desc`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const repos: GitHubRepo[] = await response.json();
    const nonForks = repos.filter((repo) => !repo.fork);

    return nonForks.length > 0 ? nonForks : VERIFIED_FALLBACK_REPOS;
  } catch (error) {
    console.error("Error fetching GitHub projects, using verified fallback:", error);
    return VERIFIED_FALLBACK_REPOS;
  }
}
