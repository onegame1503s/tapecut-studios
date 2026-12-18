// src/components/work/CaseStudyView.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers,
  Palette,
} from "lucide-react";
import { ProjectCaseStudy } from "@/data/projects";

const TOC_SECTIONS = [
  { id: "overview", label: "01. Overview & Specs" },
  { id: "challenge", label: "02. The Challenge" },
  { id: "strategy", label: "03. Strategy & UX" },
  { id: "design-system", label: "04. Design System" },
  { id: "engineering", label: "05. Engineering" },
  { id: "transformation", label: "06. Before → After" },
] as const;

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export default function CaseStudyView({
  project,
  nextProject,
}: CaseStudyViewProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [viewMode, setViewMode] = useState<"after" | "before">("after");
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressPctRef = useRef<HTMLSpanElement | null>(null);

  // Zero-re-render reading progress bar via direct DOM ref + rAF
  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const updateProgress = () => {
      ticking = false;
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, window.scrollY / total));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (progressPctRef.current) {
        progressPctRef.current.textContent = `${Math.round(ratio * 100)}%`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lightweight IntersectionObserver for sticky TOC active state
  useEffect(() => {
    const elements = TOC_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-22% 0px -60% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.slug]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-20 sm:pt-28 pb-20">
      {/* Zero-Lag Hairline Reading Progress Bar tucked cleanly beneath Navbar */}
      <div className="fixed top-16 sm:top-[72px] inset-x-0 z-40 h-[2px] bg-[#dfd9ce]">
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
          className="h-full w-full bg-[#c81e1e] will-change-transform"
        />
      </div>

      {/* ================================================================= */}
      {/* 1. CASE STUDY MONOGRAPH HEADER                                    */}
      {/* ================================================================= */}
      <header
        id="overview"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pb-16 space-y-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Work Archive</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[10px] uppercase tracking-[0.18em]">
              {project.classification}
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#dfd9ce] font-mono text-[10px] uppercase tracking-[0.16em] text-[#52504c]">
              {project.year}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              {project.industry} // {project.clientLabel}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.03] text-[#141312]">
              {project.title}
            </h1>
            <p className="text-base sm:text-xl text-[#52504c] leading-relaxed max-w-3xl">
              {project.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                rel={
                  project.liveUrl.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-[#141312] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>{project.liveCtaLabel || "Launch Live Build"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Build Similar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Full-Bleed Architectural Hero Frame */}
        <div className="relative aspect-[16/10] sm:aspect-[21/10] rounded-3xl overflow-hidden bg-[#121110] border border-[#dfd9ce]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Key Verifiable Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-5 rounded-2xl bg-white border border-[#dfd9ce] space-y-1.5"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
                {metric.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c81e1e] font-semibold">
                {metric.label}
              </div>
              <p className="text-xs text-[#52504c] leading-relaxed pt-1">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </header>

      {/* Mobile Horizontal Quick-Jump Rail */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#f5f3ee] border-y border-[#dfd9ce] px-4 py-2.5 overflow-x-auto tc-no-scrollbar">
        <div className="flex items-center gap-2 w-max">
          {TOC_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToSection(s.id)}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider whitespace-nowrap transition-colors ${
                activeSection === s.id
                  ? "bg-[#141312] text-white font-semibold"
                  : "bg-white border border-[#dfd9ce] text-[#52504c]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. EDITORIAL BODY + STICKY SIDEBAR TABLE OF CONTENTS              */}
      {/* ================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Desktop Sidebar TOC */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-6">
          <div className="p-5 rounded-2xl bg-white border border-[#dfd9ce] space-y-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#78746d]">
              <span>Case Chapters</span>
              <span
                ref={progressPctRef}
                className="text-[#c81e1e] font-semibold tabular-nums"
              >
                0%
              </span>
            </div>

            <nav aria-label="Case study sections" className="space-y-1">
              {TOC_SECTIONS.map((sec) => {
                const active = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between ${
                      active
                        ? "bg-[#141312] text-white font-semibold"
                        : "text-[#52504c] hover:bg-[#f5f3ee] hover:text-[#141312]"
                    }`}
                  >
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Scope Metadata Card */}
          <div className="p-5 rounded-2xl bg-[#ebe7df] space-y-4">
            <div className="space-y-1.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78746d]">
                Deliverables
              </div>
              <ul className="space-y-1 text-xs font-medium text-[#141312]">
                {project.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-[#d6d0c4]">
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78746d]">
                Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-white font-mono text-[10px] text-[#52504c]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Editorial Narrative Column */}
        <div className="lg:col-span-9 space-y-16 sm:space-y-20">
          {/* Chapter 02: The Challenge */}
          <section id="challenge" className="space-y-5 scroll-mt-28">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              02 // The Challenge
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312] leading-[1.12]">
              {project.challenge.heading}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#52504c] leading-relaxed">
              {project.challenge.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* Chapter 03: Strategy & Architecture */}
          <section
            id="strategy"
            className="pt-12 border-t border-[#dfd9ce] space-y-6 scroll-mt-28"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              03 // Discovery & Product Strategy
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312] leading-[1.12]">
              {project.strategy.heading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.strategy.points.map((pt, i) => (
                <div
                  key={pt.title}
                  className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-2.5"
                >
                  <div className="font-mono text-xs font-bold text-[#c81e1e]">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141312]">
                    {pt.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Chapter 04: Design System & Token Swatches */}
          <section
            id="design-system"
            className="pt-12 border-t border-[#dfd9ce] space-y-6 scroll-mt-28"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Palette className="w-3.5 h-3.5" />
              <span>04 // Design System & Tokens</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
              {project.designSystem.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#52504c] leading-relaxed">
              {project.designSystem.summary}
            </p>

            {/* Live Swatch Palette */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {project.designSystem.tokens.map((tok) => (
                <div
                  key={tok.name}
                  className="rounded-2xl overflow-hidden bg-white border border-[#dfd9ce]"
                >
                  <div
                    style={{ backgroundColor: tok.hex }}
                    className="h-20 w-full border-b border-black/10"
                  />
                  <div className="p-3.5 space-y-0.5">
                    <div className="text-xs font-bold text-[#141312]">
                      {tok.name}
                    </div>
                    <div className="font-mono text-[10px] uppercase text-[#c81e1e]">
                      {tok.hex}
                    </div>
                    <div className="text-[11px] text-[#78746d]">{tok.role}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#ebe7df] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
                Typography Pairing
              </span>
              <span className="font-display text-sm sm:text-base font-semibold text-[#141312]">
                {project.designSystem.typography}
              </span>
            </div>
          </section>

          {/* Chapter 05: Engineering Architecture */}
          <section
            id="engineering"
            className="pt-12 border-t border-[#dfd9ce] space-y-6 scroll-mt-28"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Code2 className="w-3.5 h-3.5" />
              <span>05 // Engineering Architecture</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
              {project.engineering.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#52504c] leading-relaxed">
              {project.engineering.summary}
            </p>

            <div className="rounded-2xl bg-[#121110] text-white p-6 sm:p-8 space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                Technical Implementation Notes
              </div>
              <ul className="space-y-3">
                {project.engineering.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-xs sm:text-sm text-white/85 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Chapter 06: Before -> After Shift + Visual Gallery */}
          <section
            id="transformation"
            className="pt-12 border-t border-[#dfd9ce] space-y-6 scroll-mt-28"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
                  <Layers className="w-3.5 h-3.5" />
                  <span>06 // Architectural Shift</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
                  From legacy friction to engineered clarity.
                </h2>
              </div>

              <div className="inline-flex rounded-full bg-white border border-[#dfd9ce] p-1 self-start">
                <button
                  type="button"
                  onClick={() => setViewMode("before")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === "before"
                      ? "bg-[#141312] text-white"
                      : "text-[#52504c]"
                  }`}
                >
                  Legacy State
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("after")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === "after"
                      ? "bg-[#c81e1e] text-white"
                      : "text-[#52504c]"
                  }`}
                >
                  Tapecut Build
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-white border border-[#dfd9ce]">
              <div className="aspect-[16/9] bg-[#121110] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    viewMode === "before"
                      ? project.beforeImage
                      : project.afterImage
                  }
                  alt={
                    viewMode === "before"
                      ? project.beforeCaption
                      : project.afterCaption
                  }
                  className={`w-full h-full object-cover object-center transition-all duration-300 ${
                    viewMode === "before" ? "grayscale contrast-90" : ""
                  }`}
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#121110]/90 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  {viewMode === "before"
                    ? "Before // Legacy Pattern"
                    : "After // Tapecut Architecture"}
                </span>
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#141312]">
                  {viewMode === "before"
                    ? project.beforeCaption
                    : project.afterCaption}
                </p>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target={
                      project.liveUrl.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      project.liveUrl.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="font-mono text-[11px] uppercase tracking-wider text-[#c81e1e] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Inspect Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Additional Visual Frames */}
            {project.galleryImages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.galleryImages.map((img, i) => (
                  <div
                    key={img}
                    className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#121110] border border-[#dfd9ce]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={`${project.title} preview ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Grounded Architecture Note */}
            <blockquote className="p-7 sm:p-9 rounded-3xl bg-white border border-[#dfd9ce] space-y-4">
              <p className="font-editorial italic text-2xl sm:text-3xl text-[#141312] leading-snug">
                “{project.outcomeQuote.quote}”
              </p>
              <footer className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#78746d]">
                <span className="text-[#141312] font-semibold">
                  {project.outcomeQuote.author}
                </span>{" "}
                — {project.outcomeQuote.role}
              </footer>
            </blockquote>
          </section>

          {/* Next Project Handoff */}
          <section className="pt-8">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group block rounded-3xl bg-[#121110] text-white p-7 sm:p-10 hover:bg-[#1a1817] transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ef4444]">
                    Next Case Study
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold group-hover:text-[#ef4444] transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60">
                    {nextProject.classification} • {nextProject.industry}
                  </p>
                </div>

                <span className="w-12 h-12 rounded-full border border-white/20 group-hover:border-[#ef4444] group-hover:bg-[#c81e1e] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}