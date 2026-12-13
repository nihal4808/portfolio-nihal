"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  ScanEye,
  Workflow,
} from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type PipelineMode = "vision" | "fullstack";

const PIPELINES: Record<
  PipelineMode,
  {
    label: string;
    subtitle: string;
    nodes: { step: string; title: string; detail: string }[];
  }
> = {
  vision: {
    label: "AI & Vision",
    subtitle: "Multi-task detection, segmentation & depth estimation",
    nodes: [
      {
        step: "01",
        title: "Preprocessing",
        detail: "Frame normalization, CLAHE, denoising & gamma calibration",
      },
      {
        step: "02",
        title: "YOLOv8 + MiDaS",
        detail: "Parallel detection, segmentation masks & monocular depth",
      },
      {
        step: "03",
        title: "Severity Output",
        detail: "Fused classification surfaced via FastAPI & Streamlit UI",
      },
    ],
  },
  fullstack: {
    label: "Full-Stack",
    subtitle: "Client interface to real-time data & API layer",
    nodes: [
      {
        step: "01",
        title: "Client Interface",
        detail: "Next.js, React, Tailwind CSS & Flutter mobile clients",
      },
      {
        step: "02",
        title: "Logic & APIs",
        detail: "TypeScript services, FastAPI backends & AI integrations",
      },
      {
        step: "03",
        title: "State & Storage",
        detail: "Firebase Realtime DB, SQLite & Prisma persistence",
      },
    ],
  },
};

export function HeroSection() {
  const [mode, setMode] = useState<PipelineMode>("vision");
  const [activeNode, setActiveNode] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();

  const currentPipeline = PIPELINES[mode];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="hero"
      className="relative pt-10 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Education Badge */}
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl sm:rounded-full border border-[#CDD4B9] bg-[#F1F2E5] px-3.5 py-1.5 text-xs font-medium text-[#657264]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#789575]" />
              <span className="font-semibold text-[#263329]">
                {PROFILE.degree}
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-[#CDD4B9]"
              >
                /
              </span>
              <span>{PROFILE.institution}</span>
            </div>

            {/* Bold Editorial Display Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#789575] font-semibold">
                {PROFILE.role}
              </p>

              <h1 className="font-display text-[3.25rem] sm:text-[4.4rem] lg:text-[5.25rem] leading-[0.94] tracking-[0.015em] text-[#263329]">
                <span className="block">BUILDING</span>
                <span className="block font-serif italic font-normal lowercase tracking-tight text-[#789575] text-[3.1rem] sm:text-[4.1rem] lg:text-[4.85rem] leading-[1.02]">
                  intelligent
                </span>
                <span className="block">SYSTEMS.</span>
              </h1>
            </div>

            {/* Concise Introduction */}
            <p className="max-w-[33rem] text-base sm:text-[17px] leading-relaxed text-[#657264]">
              I&apos;m{" "}
              <span className="font-semibold text-[#263329]">
                {PROFILE.name}
              </span>
              , a final-year {PROFILE.degree} student at{" "}
              <span className="font-medium text-[#263329]">
                {PROFILE.institution}
              </span>
              . I engineer computer vision pipelines, applied machine learning
              tools, and full-stack software products.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("projects");
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#789575] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#647F61] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E5E8CE]"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CDD4B9] bg-[#F1F2E5] px-6 py-3.5 text-sm font-semibold text-[#263329] transition-all duration-200 hover:border-[#789575] hover:bg-white/75 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E5E8CE]"
              >
                <Mail className="h-4 w-4 text-[#789575]" />
                Contact Me
              </a>
            </div>

            {/* Socials & Location */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#CDD4B9]/80">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CDD4B9] bg-[#F1F2E5] px-3 py-1.5 text-xs font-medium text-[#263329] transition-colors hover:border-[#789575] hover:text-[#789575]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CDD4B9] bg-[#F1F2E5] px-3 py-1.5 text-xs font-medium text-[#263329] transition-colors hover:border-[#789575] hover:text-[#789575]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#657264]">
                <MapPin className="h-3.5 w-3.5 text-[#789575]" />
                {PROFILE.location}
              </span>
            </div>
          </motion.div>

          {/* Right Unified Composition: Profile Header + System Blueprint */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card rounded-3xl overflow-hidden">
              {/* Integrated Profile Band */}
              <div className="flex items-center gap-4 p-5 sm:p-6 border-b border-[#CDD4B9] bg-[#F1F2E5]">
                <div className="relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-2xl border border-[#CDD4B9] bg-[#263329]">
                  <Image
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    fill
                    sizes="74px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-semibold text-[#263329] truncate">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[#657264] mt-0.5 truncate">
                    {PROFILE.role}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-[#E5E8CE] border border-[#CDD4B9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#263329]">
                      Python · AI/ML
                    </span>
                    <span className="rounded-md bg-[#E5E8CE] border border-[#CDD4B9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#263329]">
                      Next.js · Flutter
                    </span>
                  </div>
                </div>
              </div>

              {/* Integrated System Blueprint Interface */}
              <div className="bg-[#263329] p-5 sm:p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/12">
                  <div className="flex items-center gap-2">
                    <Workflow className="h-4 w-4 text-[#789575]" />
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E5E8CE] font-medium">
                      System Blueprint
                    </span>
                  </div>

                  {/* Mode Switcher Tabs */}
                  <div
                    role="tablist"
                    aria-label="Architecture view switcher"
                    className="inline-flex rounded-lg bg-white/8 p-0.5 border border-white/12"
                  >
                    {(["vision", "fullstack"] as PipelineMode[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={mode === key}
                        onClick={() => {
                          setMode(key);
                          setActiveNode(1);
                        }}
                        className={cn(
                          "rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-200",
                          mode === key
                            ? "bg-[#789575] text-white"
                            : "text-[#CDD4B9] hover:text-white"
                        )}
                      >
                        {PIPELINES[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-3.5 text-xs text-[#CDD4B9] leading-relaxed">
                  {currentPipeline.subtitle}
                </p>

                {/* Aligned Pipeline Steps */}
                <div className="mt-4 space-y-2.5">
                  {currentPipeline.nodes.map((node, index) => {
                    const isSelected = activeNode === index;
                    const Icon =
                      index === 0 ? ScanEye : index === 1 ? Cpu : Layers;
                    return (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setActiveNode(index)}
                        onMouseEnter={() => setActiveNode(index)}
                        className={cn(
                          "w-full text-left rounded-xl border px-4 py-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]",
                          isSelected
                            ? "border-[#789575] bg-[#789575]/18"
                            : "border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                "font-mono text-xs font-semibold tabular-nums",
                                isSelected
                                  ? "text-[#E5E8CE]"
                                  : "text-[#789575]"
                              )}
                            >
                              {node.step}
                            </span>
                            <span className="text-[13px] font-semibold text-white">
                              {node.title}
                            </span>
                          </div>
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0 transition-colors",
                              isSelected ? "text-[#E5E8CE]" : "text-[#789575]"
                            )}
                          />
                        </div>
                        {isSelected && (
                          <p className="mt-2 text-xs leading-relaxed text-[#E5E8CE]/90 pl-7">
                            {node.detail}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
