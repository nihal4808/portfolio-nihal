import React from "react";
import type { GitHubRepo } from "@/components/projects";
import type { GalleryImage } from "@/lib/gallery";
import { Navbar } from "@/components/portfolio/navbar";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { GitHubStatsSection } from "@/components/portfolio/github-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { GallerySection } from "@/components/portfolio/gallery-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Footer } from "@/components/portfolio/footer";

export function ResponsiveLayout({
  projects,
  galleryImages,
}: {
  projects: GitHubRepo[];
  galleryImages: GalleryImage[];
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#E5E8CE] text-[#263329]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection projects={projects} />
        <GitHubStatsSection repos={projects} />
        <ExperienceSection />
        <GallerySection images={galleryImages} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
