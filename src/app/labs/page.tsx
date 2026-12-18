// src/app/labs/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, FlaskConical } from "lucide-react";
import { LABS_EXPERIMENTS, LabExperiment } from "@/data/company";
import PulseCanvasLab from "@/components/labs/PulseCanvasLab";
import { TapecutLogo3D } from "@/components/brand/TapecutLogo3D";

const LAB_CATEGORIES: ("All" | LabExperiment["category"])[] = [
  "All",
  "WebGL & Physics",
  "AI & Voice",
  "FinTech Canvas",
  "Automation",
];

export default function TapecutLabsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | LabExperiment["category"]
  >("All");

  const filteredLabs = useMemo(() => {
    if (selectedCategory === "All") return LABS_EXPERIMENTS;
    return LABS_EXPERIMENTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER                                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Tapecut Labs // Experimental R&D</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Where we test{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                what ships next.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Before we put an architecture into a client's production
              build, we stress-test it here—zero-dependency Canvas engines,
              GPU-cached 3D physics, local voice/OCR agents, and Playwright
              automation scripts.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Commission Custom R&D</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
              {LABS_EXPERIMENTS.length} Documented Experiments
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. INTERACTIVE WORKBENCH #1 — LIVE HTML5 CANVAS ENGINE            */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              Interactive Workbench 01
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141312]">
              Zero-Dependency Financial Canvas Engine
            </h2>
          </div>
          <Link
            href="/work/pulse-vault-analytics"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#52504c] hover:text-[#c81e1e] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Read Full Case Notes</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <PulseCanvasLab />
      </section>

      {/* ================================================================= */}
      {/* 3. INTERACTIVE WORKBENCH #2 — GPU-CACHED 3D VECTOR PHYSICS        */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              <Cpu className="w-3.5 h-3.5" />
              <span>LAB-01 // GPU-Cached 3D Sculpture</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312] leading-[1.08]">
              3D depth without heavy WebGL bundles.
            </h2>
            <p className="text-sm text-[#52504c] leading-relaxed">
              Instead of forcing mobile browsers to download a 600KB 3D runtime
              for a brand mark, we split our vector geometry into four
              GPU-cached compositing planes driven by an auto-sleeping{" "}
              <code className="font-mono text-xs bg-[#f5f3ee] px-1.5 py-0.5 rounded text-[#141312]">
                requestAnimationFrame
              </code>{" "}
              loop. Click or tap the emblem to trigger the diagonal recoil.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Zero WebGL Runtime",
                "Auto-Sleeps At 0% CPU",
                "GPU Transform Layers",
                "Touch & Mouse Ready",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[10px] text-[#52504c]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center py-4">
            <TapecutLogo3D size="md" showHint={false} />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. FILTERABLE R&D EXPERIMENT LOG                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              Experiment Index
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
              Active R&D Prototypes
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1 md:pb-0">
            {LAB_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141312] text-white"
                      : "bg-white border border-[#dfd9ce] text-[#52504c] hover:text-[#141312]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Architectural Rows */}
        <div className="border-t border-[#d6d0c4] divide-y divide-[#d6d0c4]">
          {filteredLabs.map((lab) => (
            <article
              key={lab.id}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#c81e1e]">
                    {lab.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-[0.16em] text-[#52504c]">
                    {lab.status}
                  </span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
                  {lab.category}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141312]">
                  {lab.title}
                </h3>
                <p className="text-sm text-[#52504c] leading-relaxed">
                  {lab.summary}
                </p>
                <p className="text-xs text-[#141312] font-medium pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#c81e1e] mr-2">
                    Takeaway:
                  </span>
                  {lab.insight}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4">
                <div className="flex flex-wrap lg:justify-end gap-1.5">
                  {lab.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-[#ebe7df] font-mono text-[10px] text-[#52504c]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {lab.demoHref && (
                  <Link
                    href={lab.demoHref}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141312] hover:text-[#c81e1e] font-semibold transition-colors"
                  >
                    <span>Inspect Build</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. R&D PARTNERSHIP CTA                                            */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-3xl bg-[#ebe7df] border border-[#dfd9ce] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              Need A Technical Proof-Of-Concept?
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              We build rapid AI, Canvas, and automation prototypes in 1–2 weeks.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/estimator"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Scope Estimator
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Pitch An Experiment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}