"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { PROFILE } from "@/lib/portfolio-data";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: mailto link remains available
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="rounded-3xl bg-[#263329] p-8 sm:p-12 lg:p-16 text-white border border-[#CDD4B9]/20 shadow-[0_20px_50px_-20px_rgba(38,51,41,0.35)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Message */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#CDD4B9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                  05 / Contact
                </div>

                <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.95] tracking-[0.015em] text-white">
                  <span className="block">LET&apos;S BUILD</span>
                  <span className="block font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                    something
                  </span>
                  <span className="block">MEANINGFUL.</span>
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-[#CDD4B9]">
                  I&apos;m open to AI &amp; Data Science collaborations,
                  full-stack software engineering roles, and technical project
                  inquiries. Feel free to reach out directly by email or connect
                  on GitHub and LinkedIn.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={PROFILE.links.email}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#789575] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#647F61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]"
                  >
                    <Mail className="h-4 w-4" />
                    Send an Email
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-5 py-3.5 text-sm font-medium text-[#E5E8CE] transition-colors duration-200 hover:bg-white/14 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#789575]" />
                        Email Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#CDD4B9]" />
                        {PROFILE.email}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Social & Direct Channels */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-4 transition-colors duration-200 hover:border-[#789575] hover:bg-white/[0.09]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#789575]/20 text-[#E5E8CE]">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">GitHub</p>
                      <p className="font-mono text-xs text-[#CDD4B9]">
                        @{PROFILE.githubUsername}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#CDD4B9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-4 transition-colors duration-200 hover:border-[#789575] hover:bg-white/[0.09]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#789575]/20 text-[#E5E8CE]">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        LinkedIn
                      </p>
                      <p className="font-mono text-xs text-[#CDD4B9]">
                        Muhammed Nihal KP
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#CDD4B9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>

                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-4 transition-colors duration-200 hover:border-[#789575] hover:bg-white/[0.09] sm:col-span-2 lg:col-span-1"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#789575]/20 text-[#E5E8CE]">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Instagram
                      </p>
                      <p className="font-mono text-xs text-[#CDD4B9]">
                        @___niha.l___
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#CDD4B9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
