"use client";

import React, { useState } from "react";
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ACTIVITIES_AND_EXPERIENCE, type ActivityItem } from "@/lib/portfolio-data";
import { type GalleryImage } from "@/lib/gallery";
import GalleryDemo from "@/components/gallery-demo";

const TYPE_ICONS: Record<ActivityItem["type"], React.ComponentType<{ className?: string }>> = {
  Education: GraduationCap,
  "Technical Focus": Cpu,
  "System Engineering": Layers,
  "Visual & Creative": Camera,
};

export function ExperienceSection({
  galleryImages,
}: {
  galleryImages: GalleryImage[];
}) {
  const [showGallery, setShowGallery] = useState(false);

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
                04 / Experience &amp; Activities
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#263329]">
                Education, technical focus, and creative engineering.
              </h2>
            </div>
            <p className="text-sm text-[#657264] max-w-sm leading-relaxed">
              Academic foundation in AI &amp; Data Engineering alongside hands-on
              computer vision and full-stack software development.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

        {/* Interactive Visual Archive / Photography Gallery */}
        {galleryImages.length > 0 && (
          <ScrollReveal delay={0.08}>
            <div className="rounded-3xl border border-[#CDD4B9] bg-[#263329] p-6 sm:p-8 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#CDD4B9]">
                    <Camera className="h-3.5 w-3.5 text-[#789575]" />
                    Visual Archive · {galleryImages.length} Frames
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    Photography &amp; Interactive 3D Gallery
                  </h3>
                  <p className="text-sm text-[#CDD4B9] max-w-xl">
                    Explore my personal photography collection rendered in a
                    Three.js spatial canvas.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGallery((prev) => !prev)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#789575] px-5 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#647F61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]"
                >
                  {showGallery ? "Hide 3D Gallery" : "Explore 3D Gallery"}
                  {showGallery ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              {showGallery && (
                <div className="mt-6">
                  <GalleryDemo images={galleryImages} />
                </div>
              )}
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
