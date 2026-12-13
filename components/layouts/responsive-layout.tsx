import React from "react";
import type { GitHubRepo } from "@/components/projects";
import { Navbar } from "@/components/portfolio/navbar";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { GitHubStatsSection } from "@/components/portfolio/github-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Footer } from "@/components/portfolio/footer";

export function ResponsiveLayout({ projects }: { projects: GitHubRepo[] }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#E5E8CE] text-[#263329]">
      {/* Consistent subtle architectural grid across the full page */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 subtle-grid-bg"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection projects={projects} />
          <GitHubStatsSection repos={projects} />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
