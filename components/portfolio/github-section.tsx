"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Github, Star } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { GitHubRepo } from "@/components/projects";
import { PROFILE } from "@/lib/portfolio-data";

export function GitHubStatsSection({ repos }: { repos: GitHubRepo[] }) {
  const recentRepos = repos.slice(0, 6);
  const languages = Array.from(
    new Set(
      repos
        .map((r) => r.language)
        .filter((lang): lang is string => Boolean(lang))
    )
  );

  return (
    <section
      id="github"
      className="scroll-mt-24 py-16 md:py-24 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                Open Source &amp; GitHub
              </div>
              <h2 className="font-display text-3xl sm:text-4xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                CODE &amp;{" "}
                <span className="font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                  repository
                </span>{" "}
                ACTIVITY.
              </h2>
            </div>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-[#CDD4B9] bg-[#F1F2E5] px-4 py-2 text-xs font-semibold text-[#263329] transition-colors hover:border-[#789575] hover:text-[#789575]"
            >
              <Github className="h-4 w-4" />
              @{PROFILE.githubUsername}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* GitHub Profile Summary Card */}
            <div className="lg:col-span-4 surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#CDD4B9] bg-[#263329]">
                  <Image
                    src={`https://github.com/${PROFILE.githubUsername}.png`}
                    alt={`${PROFILE.githubUsername} GitHub avatar`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#263329]">
                    @{PROFILE.githubUsername}
                  </h3>
                  <p className="text-xs text-[#657264] mt-0.5">
                    {PROFILE.role}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#CDD4B9] bg-[#E5E8CE]/70 p-4">
                  <p className="text-2xl font-semibold text-[#263329]">
                    {repos.length}
                  </p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#657264] mt-1">
                    Public Repos
                  </p>
                </div>
                <div className="rounded-2xl border border-[#CDD4B9] bg-[#E5E8CE]/70 p-4">
                  <p className="text-2xl font-semibold text-[#263329]">
                    {languages.length}
                  </p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#657264] mt-1">
                    Languages
                  </p>
                </div>
              </div>

              {languages.length > 0 && (
                <div className="space-y-2.5 border-t border-[#CDD4B9]/80 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#657264]">
                    Primary Languages
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {languages.slice(0, 6).map((lang) => (
                      <span
                        key={lang}
                        className="rounded-lg border border-[#CDD4B9] bg-[#E5E8CE]/60 px-2.5 py-1 font-mono text-[11px] font-medium text-[#263329]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Recent Repositories Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card surface-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[#263329] group-hover:text-[#789575] transition-colors truncate">
                        {repo.name}
                      </h4>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#CDD4B9] bg-[#E5E8CE]/70 px-2 py-0.5 font-mono text-[11px] text-[#657264]">
                        <Star className="h-3 w-3 text-[#789575]" />
                        {repo.stargazers_count ?? 0}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#657264] line-clamp-2">
                      {repo.description ||
                        "Public repository hosted under github.com/nihal4808."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#CDD4B9]/70 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#657264] group-hover:text-[#263329]">
                      <BookOpen className="h-3.5 w-3.5 text-[#789575]" />
                      View Repository
                    </span>
                    {repo.language && (
                      <span className="font-mono text-[11px] text-[#263329] bg-[#E5E8CE] border border-[#CDD4B9] px-2 py-0.5 rounded-md">
                        {repo.language}
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
