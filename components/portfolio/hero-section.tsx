"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BrainCircuit, Code2, ScanEye } from "lucide-react";

const FOCUS_PILLARS = [
  {
    line1: "Artificial",
    line2: "Intelligence",
    icon: BrainCircuit,
  },
  {
    line1: "Computer",
    line2: "Vision",
    icon: ScanEye,
  },
  {
    line1: "Software",
    line2: "Engineering",
    icon: Code2,
  },
];

const HEADLINE_LINES = [
  {
    text: "BUILDING",
    sizeClass:
      "text-[clamp(3.75rem,17.5vw,6.25rem)] lg:text-[clamp(4.75rem,10.2vw,10rem)]",
  },
  {
    text: "INTELLIGENT",
    sizeClass:
      "text-[clamp(3.05rem,14.2vw,5.15rem)] lg:text-[clamp(3.9rem,8.45vw,8.25rem)]",
  },
  {
    text: "SYSTEMS.",
    sizeClass:
      "text-[clamp(3.75rem,17.5vw,6.25rem)] lg:text-[clamp(4.75rem,10.2vw,10rem)]",
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] w-full items-center bg-[#E5E8CE] px-6 sm:px-10 lg:px-14 py-10 lg:py-8 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-[23%_54%_23%] items-center gap-12 lg:gap-0">
          {/* Left Column (23%): Understated Personal Introduction */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 lg:order-1 flex flex-col items-start space-y-5 lg:pr-6"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#263329]/70">
              HELLO, I&apos;M
            </p>

            <div className="space-y-2">
              <p className="text-2xl sm:text-[1.7rem] font-normal leading-[1.15] tracking-tight text-[#263329]">
                Muhammed
                <br />
                Nihal KP.
              </p>
              <p className="text-sm font-normal leading-relaxed text-[#263329]/80">
                AI &amp; Data Science Developer.
              </p>
            </div>

            <div className="pt-1">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-full border border-[#263329]/35 px-5 py-2.5 text-xs font-medium tracking-wide text-[#263329] transition-colors duration-200 hover:border-[#263329] hover:bg-[#263329] hover:text-[#E5E8CE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E5E8CE]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Centre Column (54%): Dominant Condensed Display Typography */}
          <div className="order-1 lg:order-2 flex items-center justify-center px-0 lg:px-2">
            <h1 className="font-display text-center uppercase text-[#789575] leading-[0.87] tracking-[-0.01em] select-none w-full">
              {HEADLINE_LINES.map((line, index) => (
                <motion.span
                  key={line.text}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${line.sizeClass}`}
                >
                  {line.text}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* Right Column (23%): Three Minimal Vertically Stacked Technical Pillars */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-3 flex flex-col lg:pl-8"
          >
            {FOCUS_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.line1 + item.line2}>
                  <div className="flex items-center gap-4 py-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#263329]/30 text-[#263329]">
                      <Icon className="h-4 w-4 stroke-[1.75]" />
                    </span>
                    <div className="text-sm font-normal leading-snug text-[#263329]">
                      <span className="block">{item.line1}</span>
                      <span className="block">{item.line2}</span>
                    </div>
                  </div>
                  {idx < FOCUS_PILLARS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="h-px w-full bg-[#263329]/15"
                    />
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
