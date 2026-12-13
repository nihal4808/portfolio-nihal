"use client";

import React, { useEffect, useState } from "react";
import InfiniteGallery from "@/components/ui/3d-gallery-photography";
import type { GalleryImage } from "@/lib/gallery";

export default function GalleryDemo({ images }: { images: GalleryImage[] }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[620px] overflow-hidden rounded-3xl border border-[#CDD4B9] bg-[#263329] group">
      <InfiniteGallery
        images={images}
        speed={isMobile ? 0.8 : 1.1}
        zSpacing={isMobile ? 1.5 : 3}
        visibleCount={isMobile ? 6 : 10}
        falloff={{ near: 0.8, far: isMobile ? 8 : 14 }}
        className="absolute inset-0 w-full h-full"
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center px-4">
        <div className="rounded-2xl bg-[#263329]/45 px-6 py-4 backdrop-blur-[2px] border border-white/10">
          <p className="font-display text-3xl sm:text-4xl md:text-5xl tracking-[0.02em] text-white">
            GALLERY
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5E8CE]">
            Photography &amp; Frames
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-5 left-0 right-0 text-center font-mono uppercase text-[11px] px-4 text-[#CDD4B9] opacity-80 group-hover:opacity-100 transition-opacity duration-300">
        <p>
          {isMobile
            ? "Swipe to explore"
            : "Scroll, use arrow keys, or drag to navigate"}
        </p>
      </div>
    </div>
  );
}
