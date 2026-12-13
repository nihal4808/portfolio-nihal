"use client";

import React from "react";
import { Cpu, Eye, Globe, Layers, GraduationCap, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { PROFILE } from "@/lib/portfolio-data";

const FOCUS_AREAS = [
  {
    icon: Eye,
    title: "Computer Vision & AI",
    description:
      "Designing multi-task deep learning pipelines combining YOLOv8 detection, segmentation, and MiDaS depth estimation for real-world inspection.",
  },
  {
    icon: Globe,
    title: "Full-Stack Web Products",
    description:
      "Building responsive, type-safe applications with Next.js, React, TypeScript, Tailwind CSS, and SQLite/Prisma persistence.",
  },
  {
    icon: Layers,
    title: "Cross-Platform Systems",
    description:
      "Connecting Flutter mobile clients and sensor inputs with Python engines and real-time Firebase synchronization.",
  },
  {
    icon: Cpu,
    title: "Applied ML Workflows",
    description:
      "Wrapping ML models inside FastAPI endpoints, Streamlit dashboards, and automated evaluation interfaces.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Narrative Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                01 / About Me
              </div>

              <h2 className="font-display text-4xl sm:text-5xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                <span className="block">RESEARCH</span>
                <span className="block font-serif italic font-normal lowercase tracking-tight text-[#789575] text-4xl sm:text-[2.85rem] leading-[1.08]">
                  into dependable
                </span>
                <span className="block">SOFTWARE.</span>
              </h2>

              <div className="space-y-4 text-base leading-relaxed text-[#657264]">
                <p>
                  I am{" "}
                  <span className="font-semibold text-[#263329]">
                    {PROFILE.name}
                  </span>
                  , a final-year{" "}
                  <span className="font-semibold text-[#263329]">
                    {PROFILE.degree}
                  </span>{" "}
                  student at{" "}
                  <span className="font-semibold text-[#263329]">
                    {PROFILE.institution}
                  </span>
                  .
                </p>
                <p>
                  My work sits at the intersection of artificial intelligence,
                  data science, computer vision, and full-stack development.
                  Rather than keeping models isolated in notebooks, I focus on
                  complete systems—from preprocessing and inference pipelines to
                  clean web and cross-platform interfaces.
                </p>
              </div>

              {/* Grounded Profile Details */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-[#CDD4B9] bg-[#F1F2E5] px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#789575]/15 text-[#789575]">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#263329]">
                      {PROFILE.institution}
                    </p>
                    <p className="text-xs text-[#657264]">{PROFILE.degree}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#CDD4B9] bg-[#F1F2E5] px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#789575]/15 text-[#789575]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#263329]">
                      {PROFILE.location}
                    </p>
                    <p className="text-xs text-[#657264]">
                      {PROFILE.role} · Open to AI/ML &amp; Full-Stack roles
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Focus Pillars Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.title}
                    className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] text-[#789575]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-base font-semibold text-[#263329] tracking-tight">
                        {area.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#657264]">
                        {area.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
