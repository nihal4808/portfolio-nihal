import React from "react";
import { NAV_ITEMS, PROFILE } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-[#CDD4B9] bg-[#E5E8CE]/90 py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#263329] text-xs font-bold text-white">
            {PROFILE.monogram}
          </span>
          <div>
            <p className="text-sm font-semibold text-[#263329]">
              {PROFILE.name}
            </p>
            <p className="text-xs text-[#657264]">
              © 2026 · {PROFILE.location}
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-[#657264] transition-colors hover:text-[#263329]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs font-medium text-[#657264] transition-colors hover:text-[#263329]"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-5 text-xs font-medium text-[#657264]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#263329]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#263329]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.email}
            className="transition-colors hover:text-[#263329]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
