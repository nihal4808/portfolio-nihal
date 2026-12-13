"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Radio,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { GitHubRepo } from "@/components/projects";
import {
  HIDDEN_SHOWCASE_REPOS,
  PROFILE,
  VERIFIED_PROJECT_META,
  type ProjectMeta,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type FilterCategory =
  | "All"
  | "AI & Computer Vision"
  | "Full-Stack Web"
  | "Systems & Mobile";

interface EnrichedProject {
  repo: GitHubRepo;
  title: string;
  category: ProjectMeta["category"];
  summary: string;
  stack: string[];
  featured: boolean;
  diagramType: ProjectMeta["diagramType"];
}

function inferCategory(repo: GitHubRepo): ProjectMeta["category"] {
  const lang = (repo.language || "").toLowerCase();
  const name = repo.name.toLowerCase();
  if (
    lang === "python" ||
    name.includes("ai") ||
    name.includes("detection") ||
    name === "resq"
  ) {
    return "AI & Computer Vision";
  }
  if (lang === "dart" || name.includes("gyro")) {
    return "Systems & Mobile";
  }
  return "Full-Stack Web";
}

function enrichRepo(repo: GitHubRepo): EnrichedProject {
  const meta = VERIFIED_PROJECT_META[repo.name];
  if (meta) {
    return {
      repo,
      title: meta.title,
      category: meta.category,
      summary: meta.summary,
      stack: meta.stack,
      featured: Boolean(meta.featured),
      diagramType: meta.diagramType,
    };
  }

  return {
    repo,
    title: repo.name.replace(/[-_]/g, " "),
    category: inferCategory(repo),
    summary:
      repo.description ||
      "Software engineering repository hosted on GitHub.",
    stack: repo.language ? [repo.language] : ["Software"],
    featured: false,
    diagramType: "web",
  };
}

async function fetchRepoReadme(
  username: string,
  repoName: string
): Promise<string> {
  try {
    const mainRes = await fetch(
      `https://raw.githubusercontent.com/${username}/${repoName}/main/README.md`
    );
    if (mainRes.ok) return await mainRes.text();

    const masterRes = await fetch(
      `https://raw.githubusercontent.com/${username}/${repoName}/master/README.md`
    );
    if (masterRes.ok) return await masterRes.text();

    return "";
  } catch {
    return "";
  }
}

function ProjectVisualHeader({
  diagramType,
  category,
  title,
  className,
}: {
  diagramType: ProjectMeta["diagramType"];
  category: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#263329]/15 bg-[#263329] p-5 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.01]",
        className
      )}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, #CDD4B9 1px, transparent 1px), linear-gradient(to bottom, #CDD4B9 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#E5E8CE]">
          {diagramType === "vision" && (
            <Cpu className="h-3.5 w-3.5 text-[#789575]" />
          )}
          {diagramType === "rescue" && (
            <ShieldAlert className="h-3.5 w-3.5 text-[#789575]" />
          )}
          {diagramType === "tutor" && (
            <Sparkles className="h-3.5 w-3.5 text-[#789575]" />
          )}
          {diagramType === "analytics" && (
            <Layers className="h-3.5 w-3.5 text-[#789575]" />
          )}
          {diagramType === "realtime" && (
            <Radio className="h-3.5 w-3.5 text-[#789575]" />
          )}
          {(diagramType === "bridge" || diagramType === "web") && (
            <FolderGit2 className="h-3.5 w-3.5 text-[#789575]" />
          )}
          {category}
        </span>

        <span className="font-mono text-[11px] uppercase tracking-wider text-[#CDD4B9]/80">
          {title}
        </span>
      </div>

      {/* Domain-specific architectural schematic */}
      <div className="relative z-10 pt-3">
        {diagramType === "vision" && (
          <div className="grid grid-cols-3 gap-2.5 w-full">
            {["YOLOv8 Det", "YOLOv8-Seg", "MiDaS Depth"].map((stage) => (
              <div
                key={stage}
                className="rounded-xl border border-white/15 bg-white/8 px-3 py-3 text-center"
              >
                <div className="mx-auto mb-1.5 h-1.5 w-7 rounded-full bg-[#789575]" />
                <span className="font-mono text-[11px] text-[#E5E8CE] block truncate">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        )}

        {diagramType === "rescue" && (
          <div className="grid grid-cols-3 gap-2.5 w-full">
            {["Scene Input", "Victim Detect", "Rescue Triage"].map((stage) => (
              <div
                key={stage}
                className="rounded-xl border border-white/15 bg-white/8 px-3 py-3 text-center"
              >
                <div className="mx-auto mb-1.5 h-1.5 w-7 rounded-full bg-[#789575]" />
                <span className="font-mono text-[11px] text-[#E5E8CE] block truncate">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        )}

        {diagramType === "tutor" && (
          <div className="grid grid-cols-3 gap-2.5 w-full">
            {["PDF Context", "AI Dialogue", "Mastery Score"].map((stage) => (
              <div
                key={stage}
                className="rounded-xl border border-white/15 bg-white/8 px-3 py-3 text-center"
              >
                <div className="mx-auto mb-1.5 h-1.5 w-7 rounded-full bg-[#789575]" />
                <span className="font-mono text-[11px] text-[#E5E8CE] block truncate">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        )}

        {diagramType === "analytics" && (
          <div className="flex items-end gap-2 w-full h-16 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5">
            {[36, 58, 46, 80, 66, 92, 74].map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-sm bg-[#789575]"
                style={{ height: `${height}%`, opacity: 0.45 + idx * 0.08 }}
              />
            ))}
          </div>
        )}

        {diagramType === "realtime" && (
          <div className="flex items-center justify-between w-full rounded-xl border border-white/15 bg-white/8 px-4 py-3.5">
            {["Room Sync", "108 Cards", "Firebase RTDB"].map((node, i) => (
              <React.Fragment key={node}>
                <span className="font-mono text-[11px] text-[#E5E8CE]">
                  {node}
                </span>
                {i < 2 && (
                  <span className="h-px flex-1 mx-2.5 bg-[#789575]/75" />
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FeaturedProjectCard({
  project,
  isHeroFeature = false,
}: {
  project: EnrichedProject;
  isHeroFeature?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [readme, setReadme] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleToggleReadme = async () => {
    if (!expanded && !readme) {
      setLoading(true);
      const md = await fetchRepoReadme(
        PROFILE.githubUsername,
        project.repo.name
      );
      setReadme(md || "Detailed documentation is available in the repository.");
      setLoading(false);
    }
    setExpanded((prev) => !prev);
  };

  return (
    <article
      className={cn(
        "group surface-card surface-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 h-full",
        isHeroFeature && "lg:col-span-2"
      )}
    >
      <div
        className={cn(
          "gap-6",
          isHeroFeature
            ? "grid grid-cols-1 lg:grid-cols-12 items-center"
            : "flex flex-col flex-1"
        )}
      >
        <div className={cn(isHeroFeature && "lg:col-span-6")}>
          <ProjectVisualHeader
            diagramType={project.diagramType}
            category={project.category}
            title={project.title}
          />
        </div>

        <div
          className={cn(
            "flex flex-col justify-between gap-5",
            isHeroFeature ? "lg:col-span-6" : "flex-1"
          )}
        >
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#263329]">
                {project.title}
              </h3>
              <span className="shrink-0 rounded-full border border-[#789575]/40 bg-[#789575]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#263329]">
                Featured
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#657264]">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#CDD4B9] bg-[#E5E8CE]/70 px-2.5 py-1 font-mono text-[11px] font-medium text-[#263329]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t border-[#CDD4B9]/80 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#263329] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#789575]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub Repo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {project.repo.homepage && (
              <a
                href={project.repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] px-4 py-2 text-xs font-semibold text-[#263329] transition-colors hover:border-[#789575]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#789575]" />
                Live Demo
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleReadme}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#657264] hover:text-[#263329] transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#789575]" />
            {expanded ? "Hide README" : "README"}
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {expanded && (
          <div className="rounded-2xl border border-[#CDD4B9] bg-[#E5E8CE]/60 p-4 max-h-60 overflow-y-auto">
            {loading ? (
              <p className="font-mono text-xs text-[#657264]">
                Loading repository README...
              </p>
            ) : (
              <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#263329]">
                {readme.slice(0, 1400)}
                {readme.length > 1400
                  ? "\n\n... (view full README on GitHub)"
                  : ""}
              </pre>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function CompactProjectCard({ project }: { project: EnrichedProject }) {
  return (
    <article className="surface-card surface-card-hover rounded-2xl p-5 flex flex-col justify-between gap-5 h-full">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] text-[#789575]">
            <FolderGit2 className="h-4 w-4" />
          </div>
          <span className="rounded-md border border-[#CDD4B9]/80 bg-[#E5E8CE]/50 px-2 py-0.5 font-mono text-[11px] text-[#657264]">
            {project.category}
          </span>
        </div>

        <div>
          <h3 className="text-base font-semibold text-[#263329] tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#657264] line-clamp-3">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#CDD4B9] bg-[#E5E8CE]/65 px-2 py-0.5 font-mono text-[11px] text-[#263329]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[#CDD4B9]/70 pt-3">
          <a
            href={project.repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263329] hover:text-[#789575] transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            Source
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {project.repo.homepage && (
            <a
              href={project.repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#789575] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#647F61]"
            >
              Live Demo
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const FILTERS: FilterCategory[] = [
  "All",
  "AI & Computer Vision",
  "Full-Stack Web",
  "Systems & Mobile",
];

export function ProjectsSection({ projects }: { projects: GitHubRepo[] }) {
  const [filter, setFilter] = useState<FilterCategory>("All");

  const { featuredProjects, additionalProjects } = useMemo(() => {
    const visible = projects
      .filter((repo) => !HIDDEN_SHOWCASE_REPOS.has(repo.name))
      .map(enrichRepo);

    const priorityOrder = [
      "pothole-ai",
      "ResQ",
      "studio",
      "Trading-Inteligence",
      "Duno",
    ];

    const featured = visible
      .filter((p) => p.featured)
      .sort(
        (a, b) =>
          priorityOrder.indexOf(a.repo.name) -
          priorityOrder.indexOf(b.repo.name)
      );

    const others = visible.filter((p) => !p.featured);

    return {
      featuredProjects: featured,
      additionalProjects: others,
    };
  }, [projects]);

  const filteredFeatured = useMemo(
    () =>
      filter === "All"
        ? featuredProjects
        : featuredProjects.filter((p) => p.category === filter),
    [featuredProjects, filter]
  );

  const filteredAdditional = useMemo(
    () =>
      filter === "All"
        ? additionalProjects
        : additionalProjects.filter((p) => p.category === filter),
    [additionalProjects, filter]
  );

  return (
    <section
      id="projects"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                03 / Featured Projects
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                SELECTED{" "}
                <span className="font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                  engineering
                </span>{" "}
                WORK.
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[#CDD4B9] bg-[#F1F2E5] p-1.5"
            >
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors",
                    filter === cat
                      ? "bg-[#263329] text-white"
                      : "text-[#657264] hover:text-[#263329]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Flagship Projects Grid */}
        {filteredFeatured.length > 0 && (
          <ScrollReveal delay={0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFeatured.map((project, index) => (
                <FeaturedProjectCard
                  key={project.repo.id}
                  project={project}
                  isHeroFeature={
                    index === 0 && filteredFeatured.length % 2 === 1
                  }
                />
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Additional Engineering Repositories */}
        {filteredAdditional.length > 0 && (
          <ScrollReveal delay={0.08}>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#263329] tracking-tight">
                  Additional Repositories
                </h3>
                <span className="font-mono text-xs text-[#657264]">
                  {filteredAdditional.length} projects
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredAdditional.map((project) => (
                  <CompactProjectCard
                    key={project.repo.id}
                    project={project}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
