// src/app/about/impact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Gauge,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { ESG_IMPACT_PILLARS } from "@/data/company";

export const metadata: Metadata = {
  title: "Green Web Performance & Accessibility Impact",
  description:
    "How Tapecut Studios reduces unnecessary digital bandwidth waste and builds toward WCAG 2.2 accessibility standards.",
};

const ACCESSIBILITY_CHECKLIST = [
  "High-contrast editorial typography designed to exceed WCAG AA ratios (beating the 83.9% web contrast failure rate).",
  "Explicit semantic HTML landmarks (<header>, <main>, <nav>, <footer>) and single-H1 document hierarchy.",
  "Keyboard-first navigation including global Cmd/Ctrl+K command directory and visible focus states.",
  "Automatic respect for prefers-reduced-motion and zero desktop cursor hijacking on touch devices.",
  "Explicit descriptive alt attributes and properly labeled form controls on every interactive input.",
] as const;

export default function AboutImpactPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce] space-y-6">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to About</span>
        </Link>

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <Leaf className="w-3.5 h-3.5" />
            <span>Impact // Lean Web & Accessibility</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Cleaner code is faster{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              & more inclusive.
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Every megabyte of unused JavaScript and every low-contrast template
            costs battery life, cellular data, server electricity, and real
            human usability. We treat lean engineering and WCAG accessibility as
            everyday technical hygiene.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. THREE IMPACT PILLARS                                           */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ESG_IMPACT_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.title}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#c81e1e]">
                    0{idx + 1}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-wider text-[#52504c] font-semibold">
                    {pillar.metric}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#141312] leading-snug">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#52504c] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. ACCESSIBILITY ENGINEERING CHECKLIST                            */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>WCAG 2.2 Baseline</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141312]">
            Closing the 95.9% homepage failure rate.
          </h2>
          <p className="text-sm text-[#52504c] leading-relaxed">
            According to the March 2026 WebAIM Million study, 95.9% of the top
            million home pages still contain automated WCAG 2 errors—mostly low
            contrast, missing alt attributes, and unlabeled inputs. Fixing them
            starts at the design-system layer.
          </p>
          <div className="pt-2">
            <Link
              href="/audit-tool"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <Gauge className="w-4 h-4" />
              <span>Check Your Site's Baseline</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {ACCESSIBILITY_CHECKLIST.map((item) => (
            <div
              key={item}
              className="p-5 rounded-2xl bg-white border border-[#dfd9ce] flex items-start gap-3.5 text-sm text-[#141312] leading-relaxed"
            >
              <Check className="w-4 h-4 text-[#c81e1e] shrink-0 mt-1" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444]">
              Lightweight Digital Products
            </div>
            <h3 className="font-display text-2xl font-bold">
              Ready to cut page bloat and ship an accessible flagship?
            </h3>
          </div>
          <Link
            href="/contact"
            className="self-start sm:self-auto px-6 py-3.5 rounded-full bg-[#c81e1e] hover:bg-white text-white hover:text-[#121110] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Start A Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}