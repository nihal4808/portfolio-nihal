"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  VERIFIED_CREDENTIALS,
  type CredentialCategory,
  type CredentialItem,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<
  CredentialCategory,
  React.ComponentType<{ className?: string }>
> = {
  "Professional Experience": Briefcase,
  "Technical Certifications": ShieldCheck,
  "Workshops & Training": Sparkles,
  "Leadership & Activities": Users,
};

function CertificateCard({
  item,
  onSelect,
}: {
  item: CredentialItem;
  onSelect: (credential: CredentialItem) => void;
}) {
  const isDark = item.tone === "dark";
  const Icon = CATEGORY_ICONS[item.category] ?? Award;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`View credential details for ${item.title}`}
      className={cn(
        "group relative w-full h-full text-left rounded-3xl p-2.5 sm:p-3 border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E5E8CE]",
        isDark
          ? "bg-[#263329] border-[#263329] text-white shadow-[0_14px_34px_-16px_rgba(38,51,41,0.45)] hover:-translate-y-1 hover:border-[#789575]"
          : "bg-[#F1F2E5] border-[#CDD4B9] text-[#263329] shadow-[0_8px_24px_-14px_rgba(38,51,41,0.09)] hover:-translate-y-1 hover:border-[#789575]"
      )}
    >
      {/* Inner Certificate Frame */}
      <div
        className={cn(
          "relative flex h-full flex-col justify-between gap-7 rounded-2xl border p-5 sm:p-6 transition-colors duration-300",
          isDark
            ? "border-[#789575]/35 bg-[#263329] group-hover:border-[#789575]/75"
            : "border-[#CDD4B9] bg-[#F1F2E5] group-hover:border-[#789575]/70"
        )}
      >
        {/* Decorative Corner Filigree Accents */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 rounded-tl-[2px]",
            isDark ? "border-[#789575]/70" : "border-[#789575]/60"
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t-2 border-r-2 rounded-tr-[2px]",
            isDark ? "border-[#789575]/70" : "border-[#789575]/60"
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 rounded-bl-[2px]",
            isDark ? "border-[#789575]/70" : "border-[#789575]/60"
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 rounded-br-[2px]",
            isDark ? "border-[#789575]/70" : "border-[#789575]/60"
          )}
        />

        {/* TOP: Credential Number, Seal Icon, Category Label */}
        <div className="flex items-start justify-between gap-3 pt-1">
          <div className="space-y-1">
            <span
              className={cn(
                "block font-mono text-[11px] uppercase tracking-[0.16em]",
                isDark ? "text-[#CDD4B9]" : "text-[#657264]"
              )}
            >
              {item.credentialNumber}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold",
                isDark ? "text-[#789575]" : "text-[#789575]"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
              {item.category}
            </span>
          </div>

          {/* Minimal Seal-Inspired Emblem */}
          <div
            className={cn(
              "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2",
              isDark
                ? "border-[#789575]/60 bg-[#789575]/15 text-[#E5E8CE]"
                : "border-[#789575]/45 bg-[#E5E8CE] text-[#263329]"
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-1 rounded-full border border-dashed",
                isDark ? "border-[#CDD4B9]/35" : "border-[#789575]/45"
              )}
            />
            <Icon className="relative h-4 w-4 text-[#789575]" />
          </div>
        </div>

        {/* MIDDLE: Prominent Credential Title, Issuing Org, Short Description */}
        <div className="space-y-3">
          <h3
            className={cn(
              "font-display text-2xl sm:text-[1.85rem] leading-[1.04] tracking-[0.015em]",
              isDark ? "text-white" : "text-[#263329]"
            )}
          >
            {item.title}
          </h3>

          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.14em] font-mono",
              isDark ? "text-[#E5E8CE]" : "text-[#789575]"
            )}
          >
            {item.organization}
          </p>

          <p
            className={cn(
              "text-sm leading-relaxed",
              isDark ? "text-[#CDD4B9]" : "text-[#657264]"
            )}
          >
            {item.shortDescription}
          </p>
        </div>

        {/* BOTTOM: Issue Date/Year, Category Badge & VIEW DETAILS */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 border-t pt-4 pb-1",
            isDark ? "border-white/12" : "border-[#CDD4B9]"
          )}
        >
          <div className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 text-[#789575] shrink-0" />
            <span
              className={cn(
                "font-mono text-[11px]",
                isDark ? "text-[#CDD4B9]" : "text-[#657264]"
              )}
            >
              {item.dateLabel}
            </span>
          </div>

          <span
            className={cn(
              "inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
              isDark
                ? "text-white group-hover:text-[#789575]"
                : "text-[#263329] group-hover:text-[#789575]"
            )}
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
}

function CredentialDetailModal({
  credential,
  onClose,
}: {
  credential: CredentialItem | null;
  onClose: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!credential) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [credential, onClose]);

  return (
    <AnimatePresence>
      {credential && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#263329]/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-[#CDD4B9] bg-[#F1F2E5] p-3 shadow-2xl"
          >
            <div className="relative rounded-2xl border border-[#CDD4B9] bg-[#F1F2E5] p-6 sm:p-8 space-y-6">
              {/* Top Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#CDD4B9] pb-5">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#263329] px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                      {credential.credentialNumber}
                    </span>
                    <span className="rounded-md border border-[#789575]/40 bg-[#789575]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#263329]">
                      {credential.category}
                    </span>
                  </div>
                  <h3
                    id="credential-modal-title"
                    className="font-display text-3xl sm:text-4xl leading-[1.02] text-[#263329] pt-1"
                  >
                    {credential.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#789575]">
                    {credential.organization}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close credential details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CDD4B9] bg-[#E5E8CE] text-[#263329] transition-colors hover:border-[#789575] hover:bg-[#789575] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Verified Description */}
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#657264]">
                  Verified Achievement Details
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#263329]">
                  {credential.fullDescription}
                </p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-[#CDD4B9] bg-[#E5E8CE]/60 p-4">
                <div className="flex items-start gap-2.5">
                  <UserCheck className="h-4 w-4 text-[#789575] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#657264]">
                      Recipient
                    </p>
                    <p className="text-xs font-semibold text-[#263329]">
                      {credential.recipient}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 text-[#789575] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#657264]">
                      Date / Period
                    </p>
                    <p className="text-xs font-semibold text-[#263329]">
                      {credential.dateLabel}
                    </p>
                  </div>
                </div>

                {credential.location && (
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#789575] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#657264]">
                        Venue / Location
                      </p>
                      <p className="text-xs font-semibold text-[#263329]">
                        {credential.location}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2.5">
                  <Award className="h-4 w-4 text-[#789575] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#657264]">
                      Authorized By
                    </p>
                    <p className="text-xs font-semibold text-[#263329]">
                      {credential.signatory}
                    </p>
                  </div>
                </div>
              </div>

              {/* Relevant Skills & Activities */}
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#657264]">
                  Skills &amp; Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {credential.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#CDD4B9] bg-[#E5E8CE]/80 px-3 py-1 font-mono text-xs font-medium text-[#263329]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ExperienceSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CredentialCategory
  >("All");
  const [activeCredential, setActiveCredential] =
    useState<CredentialItem | null>(null);

  const categories = useMemo(() => {
    const present = Array.from(
      new Set(VERIFIED_CREDENTIALS.map((c) => c.category))
    );
    return ["All", ...present] as ("All" | CredentialCategory)[];
  }, []);

  const filteredCredentials = useMemo(
    () =>
      selectedCategory === "All"
        ? VERIFIED_CREDENTIALS
        : VERIFIED_CREDENTIALS.filter((c) => c.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <section
      id="experience"
      className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 border-t border-[#CDD4B9]/80"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#657264]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#789575]" />
                04 / Credentials &amp; Experience
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.96] tracking-[0.015em] text-[#263329]">
                CREDENTIALS{" "}
                <span className="font-serif italic font-normal lowercase tracking-tight text-[#789575]">
                  &amp;
                </span>{" "}
                EXPERIENCE.
              </h2>
              <p className="text-sm sm:text-base text-[#657264] max-w-xl leading-relaxed">
                Recognizing the experiences, knowledge, and milestones that
                shape my journey as a developer.
              </p>
            </div>

            {/* Category Filter Tabs (only populated categories rendered) */}
            <div
              role="tablist"
              aria-label="Filter credentials by category"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[#CDD4B9] bg-[#F1F2E5] p-1.5 self-start lg:self-end"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                    selectedCategory === cat
                      ? "bg-[#263329] text-white"
                      : "text-[#657264] hover:text-[#263329]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Two-Column Certificate Grid */}
        <ScrollReveal delay={0.05}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCredentials.map((credential) => (
              <CertificateCard
                key={credential.id}
                item={credential}
                onSelect={setActiveCredential}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Interactive Detailed Information Panel */}
      <CredentialDetailModal
        credential={activeCredential}
        onClose={() => setActiveCredential(null)}
      />
    </section>
  );
}
