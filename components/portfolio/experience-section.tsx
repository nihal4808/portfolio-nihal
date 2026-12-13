"use client";

import React from "react";
import { Cpu, GraduationCap, Layers, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  ACTIVITIES_AND_EXPERIENCE,
  type ActivityItem,
} from "@/lib/portfolio-data";

const TYPE_ICONS: Record<
  ActivityItem["type"],
  React.ComponentType<{ className?: string }>
> = {
  Education: GraduationCap,
  "Technical Focus": Cpu,
  "System Engineering": Layers,
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                04 / Experience &amp; Education
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                ACADEMIC &amp;{" "}
                <span className="font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                  engineering
                </span>{" "}
                FOCUS.
              </h2>
            </div>
            <p className="text-sm text-[#657264] max-w-sm leading-relaxed">
              Academic foundation in AI &amp; Data Science alongside hands-on
              computer vision and full-stack software development.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ACTIVITIES_AND_EXPERIENCE.map((item) => {
              const Icon = TYPE_ICONS[item.type] ?? Sparkles;
              return (
                <article
                  key={item.role}
                  className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-[#CDD4B9] bg-[#E5E8CE] px-3 py-1 font-mono text-[11px] font-medium text-[#263329]">
                        <Icon className="h-3.5 w-3.5 text-[#789575]" />
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-[#657264]">
                        {item.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-[#263329] tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-xs font-medium text-[#789575] mt-1">
                        {item.organization}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#657264]">
                      {item.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[#CDD4B9]/70 pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#263329]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#789575]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
