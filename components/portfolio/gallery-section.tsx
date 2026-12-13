"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import GalleryDemo from "@/components/gallery-demo";
import type { GalleryImage } from "@/lib/gallery";

export function GallerySection({ images }: { images: GalleryImage[] }) {
  if (images.length === 0) return null;

  return (
    <section
      id="gallery"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                05 / Visual Archive
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                PHOTOGRAPHY{" "}
                <span className="font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                  &amp; spatial
                </span>{" "}
                GALLERY.
              </h2>
            </div>
            <p className="text-sm text-[#657264] max-w-sm leading-relaxed">
              Interactive Three.js gallery showcasing personal photography
              frames.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <GalleryDemo images={images} />
        </ScrollReveal>
      </div>
    </section>
  );
}
