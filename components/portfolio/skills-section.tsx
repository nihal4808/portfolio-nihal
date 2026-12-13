"use client";

import React from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SKILL_CATEGORIES } from "@/lib/portfolio-data";

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  languages: Code2,
  "ai-ml": BrainCircuit,
  web: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                02 / Skills &amp; Technologies
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                TECHNICAL{" "}
                <span className="font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                  capability
                </span>{" "}
                STACK.
              </h2>
            </div>
            <p className="text-sm text-[#657264] max-w-sm leading-relaxed">
              Technologies applied across coursework, computer vision models,
              APIs, and production web applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
                <article
                  key={category.id}
                  className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] text-[#789575]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-semibold text-[#263329] tracking-tight">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#657264]">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-[#CDD4B9]/70">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-[#CDD4B9] bg-[#E5E8CE]/65 px-2.5 py-1 font-mono text-xs font-medium text-[#263329] transition-colors hover:border-[#789575] hover:bg-[#789575]/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
