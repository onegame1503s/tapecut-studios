// src/app/work/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { PROJECTS, ProjectClassification } from "@/data/projects";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

const CLASSIFICATIONS: ("All" | ProjectClassification)[] = [
  "All",
  "Production Deployment",
  "Interactive Architecture",
  "R&D Prototype",
];

export default function WorkArchivePage() {
  const [selectedClass, setSelectedClass] = useState<
    "All" | ProjectClassification
  >("All");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [selectedStack, setSelectedStack] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const industries = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.industry)))],
    []
  );

  const topStacks = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PROJECTS) {
      for (const t of p.techStack) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return [
      "All",
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 7)
        .map(([name]) => name),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (selectedClass !== "All" && p.classification !== selectedClass) {
        return false;
      }
      if (selectedIndustry !== "All" && p.industry !== selectedIndustry) {
        return false;
      }
      if (selectedStack !== "All" && !p.techStack.includes(selectedStack)) {
        return false;
      }
      if (q) {
        const hay = [
          p.title,
          p.tagline,
          p.industry,
          p.clientLabel,
          ...p.techStack,
          ...p.services,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedClass, selectedIndustry, selectedStack, searchQuery]);

  const hasActiveFilters =
    selectedClass !== "All" ||
    selectedIndustry !== "All" ||
    selectedStack !== "All" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedClass("All");
    setSelectedIndustry("All");
    setSelectedStack("All");
    setSearchQuery("");
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER                                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <span className="w-6 h-[1.5px] bg-[#c81e1e]" />
              <span>Master Work Archive</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Shipped work &{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                live systems.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Production deployments, clickable industry architectures, and R&D
              prototypes—documented with real technical breakdowns you can
              inspect and test firsthand.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <a
              href={AGENCY_CONTACT.salesDemosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-full bg-[#121110] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Open Live Demo Hub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d] text-center lg:text-right">
              Showing {filteredProjects.length} of {PROJECTS.length} Builds
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FILTER & SEARCH CONTROL BAR                                    */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-b border-[#dfd9ce] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Primary Classification Pills */}
          <div className="flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1 md:pb-0">
            {CLASSIFICATIONS.map((cls) => {
              const active = selectedClass === cls;
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedClass(cls)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141312] text-white"
                      : "bg-white border border-[#dfd9ce] text-[#52504c] hover:text-[#141312] hover:border-[#141312]"
                  }`}
                >
                  {cls}
                </button>
              );
            })}
          </div>

          {/* Search + Mobile Filter Drawer Trigger */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-[#78746d] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by name, stack, sector..."
                className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] placeholder:text-[#78746d] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78746d] hover:text-[#141312]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowFiltersMobile((v) => !v)}
              className="md:hidden px-3.5 py-2 rounded-full bg-white border border-[#dfd9ce] text-xs font-semibold text-[#141312] inline-flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#c81e1e]" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Secondary Industry + Tech Stack Row */}
        <div
          className={`${
            showFiltersMobile ? "grid" : "hidden md:grid"
          } grid-cols-1 md:grid-cols-12 gap-4 pt-3 border-t border-[#e6e1d6]`}
        >
          <div className="md:col-span-6 space-y-2">
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78746d]">
              Industry Vertical
            </div>
            <div className="flex flex-wrap gap-1.5">
              {industries.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    selectedIndustry === ind
                      ? "bg-[#c81e1e] text-white"
                      : "bg-[#ebe7df] text-[#52504c] hover:text-[#141312]"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78746d]">
                Technology Stack
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-mono text-[10px] uppercase tracking-wider text-[#c81e1e] hover:underline cursor-pointer"
                >
                  Reset All
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topStacks.map((stack) => (
                <button
                  key={stack}
                  type="button"
                  onClick={() => setSelectedStack(stack)}
                  className={`px-3 py-1 rounded-md font-mono text-[10px] transition-colors cursor-pointer ${
                    selectedStack === stack
                      ? "bg-[#141312] text-white"
                      : "bg-white border border-[#dfd9ce] text-[#52504c] hover:text-[#141312]"
                  }`}
                >
                  {stack}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. ASYMMETRIC EDITORIAL CASE STUDY FEED                           */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center space-y-4 border border-dashed border-[#d6d0c4] rounded-3xl bg-white/50">
            <div className="font-display text-2xl font-bold text-[#141312]">
              No builds match those exact filters.
            </div>
            <p className="text-sm text-[#52504c]">
              Try clearing a stack or industry filter to view all{" "}
              {PROJECTS.length} documented builds.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 rounded-full bg-[#141312] text-white text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
            >
              Show All Builds
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#dfd9ce]">
            {filteredProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.slug}
                  className="py-12 sm:py-16 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  {/* Visual Spread */}
                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      className="group block relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121110]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#121110]/90 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                          {project.classification}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/95 font-mono text-[10px] uppercase tracking-[0.16em] text-[#141312] font-semibold">
                          {project.year}
                        </span>
                      </div>
                    </Link>
                  </div>

                  {/* Editorial Monograph Metadata */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#78746d]">
                      <span>
                        0{idx + 1} // {project.industry}
                      </span>
                      <span className="text-[#c81e1e] font-semibold">
                        {project.timeline}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141312] leading-tight">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:text-[#c81e1e] transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#52504c] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    {/* Key Verifiable Architecture Highlights */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {project.metrics.slice(0, 2).map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-xl bg-white border border-[#dfd9ce]"
                        >
                          <div className="font-display text-lg font-bold text-[#141312]">
                            {m.value}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#78746d] mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-[#ebe7df] font-mono text-[10px] text-[#52504c]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${project.slug}`}
                        className="px-5 py-3 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target={
                            project.liveUrl.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            project.liveUrl.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="px-5 py-3 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>Launch Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 4. CROSS-LINK TO TAPECUT LABS                                     */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ef4444]">
              Experimental R&D
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              Want to see what we prototype behind the scenes?
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Explore Tapecut Labs—live HTML5 Canvas engines, voice & OCR
              agents, Playwright automation actors, and zero-bloat physics.
            </p>
          </div>
          <Link
            href="/labs"
            className="self-start md:self-auto px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-white text-white hover:text-[#121110] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Enter Tapecut Labs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}