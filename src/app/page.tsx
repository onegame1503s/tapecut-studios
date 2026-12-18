// src/app/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  Gauge,
  Layers,
  Lock,
  MessageCircle,
  Palette,
  Play,
  Plus,
  X,
} from "lucide-react";
import { TapecutLogo3D } from "@/components/brand/TapecutLogo3D";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { PROJECTS } from "@/data/projects";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { FAQ_CATEGORIES } from "@/data/company";
import { buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

const STUDIO_INDEX_COLUMNS = [
  { num: "01", label: "Core Stack", value: "Next.js 16, TypeScript & Supabase" },
  { num: "02", label: "Primary Focus", value: "Mobile-First Flagships & Portals" },
  { num: "03", label: "Who Builds It", value: "Direct Principal Engineers Only" },
  { num: "04", label: "Ownership", value: "50/50 Milestones • 100% Code IP" },
] as const;

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Scope & Architecture",
    window: "Days 1–4",
    copy: "We map your goals, spot mobile friction points, and lock a clear written technical plan before development starts.",
  },
  {
    num: "02",
    title: "Editorial UI Design",
    window: "Days 5–12",
    copy: "Designed at 375px phone width first—custom typography, restrained motion, and zero off-the-shelf themes.",
  },
  {
    num: "03",
    title: "Full-Stack Build",
    window: "Weeks 2–5",
    copy: "We write clean Next.js, TypeScript, and backend integrations directly, sharing live staging preview URLs every week.",
  },
  {
    num: "04",
    title: "Launch & Handover",
    window: "Launch + 30d",
    copy: "Clean SEO metadata, deployment to your own cloud accounts, full GitHub code transfer, and 30-day stabilization.",
  },
] as const;

type BuildFilter = "All" | "Live Production" | "Interactive Demo";

export default function TapecutHomePage() {
  const [buildFilter, setBuildFilter] = useState<BuildFilter>("All");
  const [activeSlug, setActiveSlug] = useState<string>(PROJECTS[0].slug);
  const [expandedPillar, setExpandedPillar] = useState<string | null>(
    "engineering"
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showreelOpen, setShowreelOpen] = useState(false);

  const visibleProjects = useMemo(() => {
    if (buildFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.classification === buildFilter);
  }, [buildFilter]);

  const activeProject = useMemo(() => {
    return (
      visibleProjects.find((p) => p.slug === activeSlug) ||
      visibleProjects[0] ||
      PROJECTS[0]
    );
  }, [visibleProjects, activeSlug]);

  const liveCount = useMemo(
    () => PROJECTS.filter((p) => p.classification === "Live Production").length,
    []
  );
  const demoCount = PROJECTS.length - liveCount;

  const homeFaqs = useMemo(
    () =>
      FAQ_CATEGORIES.flatMap(
        (c) => c.items as readonly { q: string; a: string }[]
      ).slice(0, 5),
    []
  );

  const whatsappDirect = buildAgencyWhatsAppUrl(
    "Hi Tapecut Studios, I explored your website and want to discuss a project."
  );

  return (
    <div className="bg-[#f5f3ee] text-[#141312] overflow-x-clip">
      {/* ================================================================= */}
      {/* 1. HERO                                                           */}
      {/* ================================================================= */}
      <section className="relative lg:min-h-[92svh] flex flex-col justify-between pt-20 sm:pt-26 lg:pt-28 tc-editorial-wash">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-6 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="hidden lg:flex lg:col-span-5 lg:order-2 justify-center py-4"
            >
              <TapecutLogo3D size="lg" showHint={false} />
            </motion.div>

            <div className="lg:col-span-7 lg:order-1 space-y-5 sm:space-y-7 text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="flex items-center justify-between lg:justify-start gap-3"
              >
                <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#52504c]">
                  <span className="w-2 h-2 rounded-full bg-[#c81e1e]" />
                  <span>New Delhi HQ • Web Engineering</span>
                </div>

                <a
                  href="#live-builds"
                  className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-[0.16em] text-[#141312] font-semibold"
                >
                  <span>{PROJECTS.length} Builds</span>
                  <ArrowUpRight className="w-3 h-3 text-[#c81e1e]" />
                </a>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.05,
                  ease: EASE_EDITORIAL,
                }}
                className="font-display text-[40px] sm:text-6xl lg:text-[72px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]"
              >
                We craft{" "}
                <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal text-[46px] sm:text-[66px] lg:text-[82px]">
                  sharp, fast
                </span>
                <span className="block mt-1">digital flagships.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="text-sm sm:text-lg text-[#52504c] leading-relaxed max-w-xl"
              >
                Tapecut Studios pairs editorial design craft with custom
                full-stack Next.js engineering—building websites, booking
                engines, and client portals designed for mobile screens first
                and handed over with 100% code ownership.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.18,
                  ease: EASE_EDITORIAL,
                }}
                className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-3 pt-1"
              >
                <Link
                  href="/contact"
                  className="group relative overflow-hidden px-4 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#141312] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] inline-flex items-center justify-center gap-2 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="absolute inset-0 bg-[#c81e1e] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10">Start Project</span>
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/estimator"
                  className="px-4 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-colors duration-200"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#c81e1e]" />
                  <span>Estimator</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="col-span-2 sm:col-span-1 group px-4 py-2.5 sm:py-4 rounded-full text-[#141312] hover:text-[#c81e1e] text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-start sm:justify-center gap-2.5 cursor-pointer transition-colors"
                >
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#141312]/20 group-hover:border-[#c81e1e] group-hover:bg-[#c81e1e] group-hover:text-white flex items-center justify-center transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Explore Live Reel</span>
                </button>
              </motion.div>

              {/* Mobile Featured Build Strip */}
              <div className="lg:hidden pt-3">
                <div className="rounded-2xl bg-[#121110] text-white overflow-hidden border border-[#2a2826]">
                  <div className="relative aspect-[16/9] bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeProject.heroImage}
                      alt={activeProject.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-[#121110]/20 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/65">
                          {activeProject.industry}
                        </div>
                        <div className="font-display text-base font-bold text-white truncate">
                          {activeProject.title.split("—")[0].trim()}
                        </div>
                      </div>
                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 px-3 py-1.5 rounded-full bg-[#c81e1e] text-white font-mono text-[10px] uppercase tracking-wider font-semibold inline-flex items-center gap-1"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Architectural Index */}
        <div className="border-y border-[#dfd9ce] bg-white/75">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#e6e1d6]">
            {STUDIO_INDEX_COLUMNS.map((col) => (
              <div
                key={col.num}
                className="py-4 sm:py-5 px-3 sm:px-5 first:pl-0 last:pr-0 space-y-1"
              >
                <div className="flex items-center gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#78746d]">
                  <span className="text-[#c81e1e] font-semibold">{col.num}</span>
                  <span>{col.label}</span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#141312] leading-snug">
                  {col.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. EDITORIAL MANIFESTO                                            */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold pt-2">
            01 // Our Approach
          </div>
          <div className="lg:col-span-9 space-y-8">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.18] text-[#141312]">
              Most agencies sell a dressed-up template and hand the build off to
              someone else.{" "}
              <span className="font-editorial italic text-[#c81e1e] font-normal text-3xl sm:text-5xl lg:text-[54px]">
                We don't.
              </span>{" "}
              The people who scope your project are the exact engineers shipping
              the code.
            </h2>

            <div className="lg:hidden py-4 flex justify-center">
              <TapecutLogo3D size="md" showHint={false} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#dfd9ce]">
              {[
                { val: `${PROJECTS.length} Live`, label: "Production & Demo Apps" },
                { val: "375px", label: "Designed Mobile-First" },
                { val: "50 / 50", label: "Milestone Billing" },
                { val: "100%", label: "Full Source Code IP" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141312]">
                    {stat.val}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78746d]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. INTERACTIVE SPLIT CINEMA SHOWCASE (ALL 11 LIVE BUILDS)         */}
      {/* ================================================================= */}
      <section
        id="live-builds"
        className="py-20 sm:py-28 bg-[#121110] text-[#f5f3ee]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header + Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ef4444]">
                02 // Shipped Production & Interactive Demos
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.05]">
                Don't just look at screenshots.{" "}
                <span className="font-editorial italic font-normal text-white/75">
                  Test them live.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "All", label: `All (${PROJECTS.length})` },
                    { id: "Live Production", label: `Production (${liveCount})` },
                    { id: "Interactive Demo", label: `Demos (${demoCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setBuildFilter(tab.id);
                      const first =
                        tab.id === "All"
                          ? PROJECTS[0]
                          : PROJECTS.find((p) => p.classification === tab.id);
                      if (first) setActiveSlug(first.slug);
                    }}
                    className={`px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      buildFilter === tab.id
                        ? "bg-[#c81e1e] text-white font-semibold"
                        : "bg-white/[0.06] text-white/65 hover:text-white border border-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <Link
                href="/work"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/80 hover:text-white border-b border-white/30 hover:border-[#ef4444] pb-1 transition-colors ml-1"
              >
                <span>Archive</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Interactive Split View: Left Numbered List + Right Sticky Cinema Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Selector Column */}
            <div className="lg:col-span-5">
              {/* Mobile Quick Tap Strip */}
              <div className="flex lg:hidden gap-2 overflow-x-auto tc-no-scrollbar pb-2">
                {visibleProjects.map((proj, idx) => {
                  const active = proj.slug === activeProject.slug;
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => setActiveSlug(proj.slug)}
                      className={`px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? "bg-[#c81e1e] text-white font-semibold"
                          : "bg-white/[0.06] text-white/65 border border-white/10"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}.{" "}
                      {proj.title.split("—")[0].trim()}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Interactive Numbered Editorial Index */}
              <div className="hidden lg:block divide-y divide-white/10 border-b border-white/10">
                {visibleProjects.map((proj, idx) => {
                  const active = proj.slug === activeProject.slug;
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onMouseEnter={() => setActiveSlug(proj.slug)}
                      onClick={() => setActiveSlug(proj.slug)}
                      className="w-full py-4 text-left group flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`font-mono text-xs shrink-0 transition-colors ${
                            active ? "text-[#ef4444] font-semibold" : "text-white/30"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-display text-lg xl:text-[21px] font-semibold tracking-tight transition-all duration-200 truncate ${
                              active
                                ? "text-white translate-x-1"
                                : "text-white/50 group-hover:text-white/85"
                            }`}
                          >
                            {proj.title.split("—")[0].trim()}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 mt-0.5 truncate">
                            {proj.classification} • {proj.industry}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                          active
                            ? "text-[#ef4444] translate-x-0 opacity-100"
                            : "text-white/25 -translate-x-1 opacity-50 group-hover:opacity-90"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Sticky Cinema Stage */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="space-y-6"
                >
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black group border border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeProject.heroImage}
                      alt={activeProject.title}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span
                        className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.18em] border ${
                          activeProject.classification === "Live Production"
                            ? "bg-emerald-950/90 border-emerald-400/30 text-emerald-300"
                            : "bg-[#121110]/90 border-white/15 text-white"
                        }`}
                      >
                        {activeProject.classification}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#121110]/90 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ef4444]">
                        {activeProject.timeline}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
                          {activeProject.clientLabel}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                          {activeProject.title}
                        </h3>
                      </div>

                      <div className="flex gap-2">
                        {activeProject.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="px-3 py-2 rounded-xl bg-[#121110]/92 border border-white/15"
                          >
                            <div className="font-display text-sm sm:text-base font-bold text-white leading-none">
                              {m.value}
                            </div>
                            <div className="text-[9px] font-mono uppercase tracking-wider text-white/60 mt-1">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-3 max-w-xl">
                      <p className="text-sm text-white/75 leading-relaxed">
                        {activeProject.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.techStack.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[10px] text-white/60 px-2.5 py-1 rounded-full border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex sm:flex-col gap-2.5 shrink-0">
                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none px-5 py-3 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <span>Launch Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <Link
                        href={`/work/${activeProject.slug}`}
                        className="flex-1 sm:flex-none px-5 py-3 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#121110] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <span>Deep Dive</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. CAPABILITIES                                                   */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 bg-[#f5f3ee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#c81e1e] font-semibold">
                03 // What We Engineer
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141312] leading-[1.06]">
                Full-lifecycle{" "}
                <span className="font-editorial italic font-normal text-[#c81e1e]">
                  capabilities.
                </span>
              </h2>
            </div>

            <Link
              href="/services"
              className="self-start md:self-auto font-mono text-xs uppercase tracking-[0.2em] text-[#141312] hover:text-[#c81e1e] border-b border-[#141312] pb-1.5 inline-flex items-center gap-2"
            >
              <span>All Service Pages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border-t border-[#d6d0c4]">
            {SERVICE_PILLARS.map((pillar) => {
              const isOpen = expandedPillar === pillar.id;
              const tracks = SERVICES.filter((s) => s.pillarId === pillar.id);
              return (
                <div key={pillar.id} className="border-b border-[#d6d0c4]">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPillar(isOpen ? null : pillar.id)
                    }
                    className="w-full py-6 sm:py-8 text-left group flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-xs sm:text-sm text-[#c81e1e] font-semibold">
                        {pillar.number}
                      </span>
                      <span className="font-display text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                        {pillar.title}
                      </span>
                    </div>
                    <span
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-[#141312] border-[#141312] text-white rotate-45"
                          : "border-[#c9c2b5] text-[#141312]"
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 sm:pl-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
                          <p className="lg:col-span-5 text-sm sm:text-base text-[#52504c] leading-relaxed">
                            {pillar.summary}
                          </p>
                          <div className="lg:col-span-7 flex flex-wrap gap-2.5 items-start">
                            {tracks.map((srv) => (
                              <Link
                                key={srv.slug}
                                href={`/services/${srv.slug}`}
                                className="px-4 py-2.5 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] text-xs font-semibold text-[#141312] hover:text-white inline-flex items-center gap-2 transition-colors"
                              >
                                <span>{srv.shortTitle}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. BEFORE/AFTER SLIDER & 7 VERTICALS                              */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 bg-white border-y border-[#dfd9ce]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#c81e1e] font-semibold">
                04 // Template vs. Custom
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141312] leading-[1.06]">
                Slide to see{" "}
                <span className="font-editorial italic font-normal text-[#c81e1e]">
                  the difference.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#52504c] leading-relaxed">
                Compare cluttered templates against custom Tapecut engineering
                built for mobile thumb reach and clean code.
              </p>
              <Link
                href="/audit-tool"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <Gauge className="w-4 h-4" />
                <span>Audit Your Current Site</span>
              </Link>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfterSlider />
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-[#ece7dd]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#78746d]">
                Industries We Architect For
              </span>
              <Link
                href="/industries"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c81e1e]"
              >
                Explore All {INDUSTRIES.length} →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="px-5 py-3 rounded-full bg-[#f5f3ee] hover:bg-[#141312] text-[#141312] hover:text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>{ind.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. BENTO UTILITIES                                                */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 bg-[#f5f3ee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-5">
          <Link
            href="/estimator"
            className="md:col-span-7 p-7 sm:p-10 rounded-3xl bg-[#121110] text-white flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-[10px] uppercase tracking-[0.2em]">
                Interactive Calculator
              </span>
              <Calculator className="w-5 h-5 text-[#ef4444]" />
            </div>
            <div className="space-y-2 pt-8">
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Project Scope & Cost Estimator
              </h3>
              <p className="text-xs sm:text-sm text-white/65 max-w-md">
                Lock deliverables, integrations, and timeline for an instant
                budget range.
              </p>
            </div>
          </Link>

          <Link
            href="/audit-tool"
            className="md:col-span-5 p-7 sm:p-10 rounded-3xl bg-[#c81e1e] text-white flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-black/20 font-mono text-[10px] uppercase tracking-[0.2em]">
                Free Diagnostic
              </span>
              <Gauge className="w-5 h-5 text-white" />
            </div>
            <div className="space-y-2 pt-8">
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Website Speed & WCAG Grader
              </h3>
              <p className="text-xs sm:text-sm text-white/85">
                Audit TTFB, SEO, schema, and accessibility on any live URL.
              </p>
            </div>
          </Link>

          <Link
            href="/design-system"
            className="md:col-span-5 p-7 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between min-h-[190px]"
          >
            <Palette className="w-5 h-5 text-[#c81e1e]" />
            <div className="space-y-1 pt-6">
              <h3 className="font-display text-xl font-bold">
                Design System Playground
              </h3>
              <p className="text-xs text-[#52504c]">
                Inspect tokens, typography & live components.
              </p>
            </div>
          </Link>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link
              href="/portal"
              className="p-7 rounded-3xl bg-[#ebe7df] flex flex-col justify-between min-h-[190px]"
            >
              <Lock className="w-5 h-5 text-[#141312]" />
              <div className="space-y-1 pt-6">
                <h3 className="font-display text-xl font-bold">
                  Client Portal
                </h3>
                <p className="text-xs text-[#52504c]">
                  Sprints, staging links & milestones.
                </p>
              </div>
            </Link>

            <a
              href="#live-builds"
              className="p-7 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between min-h-[190px]"
            >
              <Layers className="w-5 h-5 text-[#c81e1e]" />
              <div className="space-y-1 pt-6">
                <h3 className="font-display text-xl font-bold">
                  All {PROJECTS.length} Live Builds
                </h3>
                <p className="text-xs text-[#52504c]">
                  Jump straight to production & demos.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. PROCESS & FAQ                                                  */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 bg-white border-t border-[#dfd9ce]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.num}
                className="border-t-2 border-[#141312] pt-5 space-y-2.5"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-[#c81e1e] font-bold">{s.num}</span>
                  <span className="text-[#78746d]">{s.window}</span>
                </div>
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {s.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-6">
            <div className="lg:col-span-4 space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#c81e1e] font-semibold">
                06 // Straight Answers
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Questions before we start.
              </h2>
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#f5f3ee] hover:bg-[#141312] text-[#141312] hover:text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Founders</span>
              </a>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#dfd9ce] border-y border-[#dfd9ce]">
              {homeFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#c81e1e]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-xs sm:text-sm text-[#52504c] leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Reel Modal */}
      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowreelOpen(false)}
            className="fixed inset-0 z-[95] bg-[#121110]/85 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-[#f5f3ee] border border-[#dfd9ce] overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-[#dfd9ce] bg-white flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold">
                  Tapecut // Live Production & Demo Reel
                </span>
                <button
                  type="button"
                  onClick={() => setShowreelOpen(false)}
                  aria-label="Close reel"
                  className="p-1.5 rounded-full hover:bg-[#f5f3ee] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROJECTS.slice(0, 4).map((p) => (
                  <a
                    key={p.slug}
                    href={p.liveUrl || `/work/${p.slug}`}
                    target={p.liveUrl?.startsWith("http") ? "_blank" : undefined}
                    rel={
                      p.liveUrl?.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="p-4 rounded-2xl bg-white border border-[#dfd9ce] hover:border-[#c81e1e] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[#c81e1e]">
                        {p.classification}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                    </div>
                    <div className="font-display text-base font-bold">
                      {p.title.split("—")[0].trim()}
                    </div>
                    <p className="text-xs text-[#52504c] line-clamp-2">
                      {p.tagline}
                    </p>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
