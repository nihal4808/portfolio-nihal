"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveSection(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 sm:px-6 py-3 transition-all duration-300",
          scrolled
            ? "bg-[#F1F2E5]/92 border-[#CDD4B9] shadow-[0_8px_28px_-10px_rgba(38,51,41,0.14)] backdrop-blur-md"
            : "bg-[#F1F2E5]/80 border-[#CDD4B9]/80 backdrop-blur-sm"
        )}
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#263329] text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-[#789575]">
            {PROFILE.monogram}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#263329] leading-none">
              {PROFILE.name}
            </span>
            <span className="text-[11px] text-[#657264] mt-0.5 hidden sm:block">
              AI &amp; Data Science
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    "relative md:px-2.5 lg:px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]",
                    isActive
                      ? "text-[#263329]"
                      : "text-[#657264] hover:text-[#263329]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                        duration: prefersReducedMotion ? 0 : undefined,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[#E5E8CE] border border-[#CDD4B9]"
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#789575]"
                      />
                    )}
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Socials + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE]/60 text-[#263329] transition-colors duration-200 hover:border-[#789575] hover:bg-[#789575] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE]/60 text-[#263329] transition-colors duration-200 hover:border-[#789575] hover:bg-[#789575] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="hidden lg:inline-flex items-center rounded-xl bg-[#789575] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#647F61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE]/70 text-[#263329] transition-colors hover:border-[#789575]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-[#CDD4B9] bg-[#F1F2E5]/98 p-4 shadow-lg backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[#E5E8CE] text-[#263329] border border-[#CDD4B9]"
                          : "text-[#657264] hover:bg-[#E5E8CE]/60 hover:text-[#263329]"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#789575]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-[#CDD4B9] pt-4">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] text-[#263329]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] text-[#263329]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center rounded-xl bg-[#789575] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Email Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
