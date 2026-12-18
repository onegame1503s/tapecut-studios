// src/app/technologies/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Server } from "lucide-react";
import { TECH_CATEGORIES, TECHNOLOGIES } from "@/data/technologies";

export const metadata: Metadata = {
  title: "Technology Stack & Engineering Ecosystem",
  description:
    "Explore the production technologies behind Tapecut Studios builds—Next.js 16, React 19, TypeScript, Tailwind v4, Supabase PostgreSQL, Python, Shopify Plus, and Gemini AI.",
};

export default function TechnologiesHubPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER                                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Code2 className="w-3.5 h-3.5" />
              <span>Tech Stack // Production Architecture</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Modern tools chosen for{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                longevity & speed.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              We don't chase short-lived hype frameworks or trap clients in
              proprietary page builders. Every layer below is open, strictly
              typed, and effortless for any senior engineer to maintain.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <Link
              href="/partners"
              className="px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Server className="w-3.5 h-3.5" />
              <span>Cloud & Platform Stack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
              {TECHNOLOGIES.length} Documented Core Ecosystems
            </div>
          </div>
        </div>

        {/* Category Jump Pills */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1">
          {TECH_CATEGORIES.map((category, idx) => {
            const anchorId = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            return (
              <a
                key={category}
                href={`#${anchorId}`}
                className="px-4 py-2 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-xs font-semibold text-[#141312] hover:text-white whitespace-nowrap inline-flex items-center gap-2 transition-colors"
              >
                <span className="font-mono text-[10px] text-[#c81e1e]">
                  0{idx + 1}
                </span>
                <span>{category}</span>
              </a>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. CATEGORY SECTIONS                                              */}
      {/* ================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#d6d0c4]">
        {TECH_CATEGORIES.map((category, idx) => {
          const anchorId = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          const items = TECHNOLOGIES.filter((t) => t.category === category);

          return (
            <section
              key={category}
              id={anchorId}
              className="py-14 sm:py-20 scroll-mt-24 space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs font-bold text-[#c81e1e]">
                    LAYER 0{idx + 1}
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
                    {category}
                  </h2>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
                  {items.length} {items.length === 1 ? "Ecosystem" : "Ecosystems"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((tech) => (
                  <Link
                    key={tech.slug}
                    href={`/technologies/${tech.slug}`}
                    className="group p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] hover:border-[#141312] flex flex-col justify-between space-y-6 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="px-2.5 py-1 rounded-md bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-[0.18em] text-[#c81e1e] font-semibold">
                          {tech.tier}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#c81e1e] group-hover:translate-x-1 transition-all" />
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                        {tech.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                        {tech.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#ebe7df] space-y-2">
                      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#78746d]">
                        Primary Use Cases
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {tech.useCases.slice(0, 2).map((uc) => (
                          <span
                            key={uc}
                            className="px-2.5 py-1 rounded bg-[#f5f3ee] text-[11px] font-medium text-[#141312]"
                          >
                            {uc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* 3. ZERO LOCK-IN ARCHITECTURAL COMMITMENT                          */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
              <Cpu className="w-3.5 h-3.5" />
              <span>Zero Vendor Lock-In</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              Your repository, your database, your cloud billing.
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Every project is provisioned cleanly under your own GitHub,
              Vercel, Supabase, or AWS accounts so you retain 100% operational
              independence long after launch.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/partners"
              className="px-6 py-4 rounded-full bg-white hover:bg-[#ebe7df] text-[#121110] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              View Cloud Stack
            </Link>
            <Link
              href="/contact"
              className="px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Discuss Your Stack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}