// src/app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Globe,
  Layers,
  Leaf,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  CULTURE_PRINCIPLES,
  INDUSTRY_REALITY_2026,
  REAL_SHIPPED_DEPLOYMENTS,
} from "@/data/company";
import { AGENCY_CONTACT, SALES_DEMO_SHOWCASE } from "@/lib/siteNavigation";

export const metadata: Metadata = {
  title: "About Tapecut Studios — Story & Engineering Manifesto",
  description:
    "An independent New Delhi web engineering studio building fast, secure Next.js & TypeScript platforms without legacy PHP/plugin bloat.",
};

const ABOUT_SUBPAGES = [
  {
    href: "/about/leadership",
    title: "Leadership & Pods",
    detail: "How our specialized engineering & strategy pods operate directly with clients.",
    icon: Users,
  },
  {
    href: "/about/culture",
    title: "Culture & Sprints",
    detail: "Mobile-first standards, weekly previews & zero handoff friction.",
    icon: Sparkles,
  },
  {
    href: "/about/awards",
    title: "Benchmarks & Shipped Work",
    detail: "Live production deployments & verifiable engineering standards.",
    icon: Award,
  },
  {
    href: "/about/impact",
    title: "Sustainability & WCAG Impact",
    detail: "Cutting 2.3MB web bloat and closing the 95.9% accessibility gap.",
    icon: Leaf,
  },
  {
    href: "/about/locations",
    title: "New Delhi HQ & Global Hubs",
    detail: "Based in India's NCR with live delivery overlap for EMEA & Americas.",
    icon: MapPin,
  },
  {
    href: "/press",
    title: "Press & Brand Media Kit",
    detail: "Downloadable vector SVG marks, guidelines & studio boilerplate.",
    icon: Globe,
  },
] as const;

export default function AboutPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. EDITORIAL MANIFESTO HERO                                       */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 border-b border-[#dfd9ce] space-y-8">
        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <span className="w-6 h-[1.5px] bg-[#c81e1e]" />
            <span>About Tapecut Studios // New Delhi HQ</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Engineered by builders,{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              never bloated
            </span>{" "}
            by agency layers.
          </h1>
          <p className="text-base sm:text-xl text-[#52504c] leading-relaxed max-w-3xl">
            Tapecut Studios is an independent web engineering and digital
            architecture team based in New Delhi. We started with a simple
            observation: too many businesses pay premium retainers for fragile
            template websites stitched together with insecure plugins. We build
            clean, fast, mobile-first Next.js systems that clients actually own.
          </p>
        </div>

        {/* 4 Core Studio Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
          {CULTURE_PRINCIPLES.map((p) => (
            <div
              key={p.number}
              className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-2.5"
            >
              <div className="font-mono text-xs font-bold text-[#c81e1e]">
                {p.number}
              </div>
              <h2 className="font-display text-lg font-bold text-[#141312]">
                {p.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. REAL 2026 INDUSTRY DATA: WHY MODERN ARCHITECTURE MATTERS       */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-24 bg-[#121110] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-8">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#ef4444]">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>2026 Industry Reality // Verified Public Data</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                Why legacy web stacks are{" "}
                <span className="font-editorial italic font-normal text-white/75">
                  falling behind.
                </span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-xs sm:text-sm text-white/65 leading-relaxed">
              Every engineering decision we make is backed by documented public
              security advisories, accessibility studies, and page-weight
              telemetry—not agency buzzwords.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {INDUSTRY_REALITY_2026.map((item) => (
              <article
                key={item.id}
                className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-[#ef4444]">
                      {item.metric}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                      {item.topic}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/45 mb-1">
                        What Legacy Stacks Face
                      </div>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {item.legacyProblem}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-400 mb-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>How Tapecut Engineers Differently</span>
                      </div>
                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                        {item.tapecutStandard}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="font-mono text-[10px] text-white/40 pt-2">
                  Source: {item.source}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. TRANSPARENT TRACK RECORD: LIVE DEPLOYMENTS VS. PROTOTYPES      */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-[#dfd9ce] space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              Radical Transparency
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141312]">
              Real production domains—zero inflated client rosters.
            </h2>
            <p className="text-sm sm:text-base text-[#52504c] leading-relaxed max-w-2xl">
              We don't pad our site with borrowed Fortune 500 logos. Below
              are our live production deployments, complemented by interactive
              industry prototypes in our sandbox so you can test our craft
              directly.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/work"
              className="px-5 py-3 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Browse Full Work Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REAL_SHIPPED_DEPLOYMENTS.map((dep) => (
            <div
              key={dep.domain}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[9px] uppercase tracking-[0.18em]">
                    {dep.type}
                  </span>
                  <span className="font-mono text-[10px] text-[#78746d]">
                    {dep.year}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141312]">
                  {dep.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {dep.summary}
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#ebe7df]">
                <div className="flex flex-wrap gap-1.5">
                  {dep.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-[#f5f3ee] font-mono text-[10px] text-[#52504c]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={dep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#c81e1e] hover:text-[#141312] transition-colors"
                >
                  <span>{dep.domain}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. EXPLORE INSIDE TAPECUT (SUB-PAGE DIRECTORY)                    */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8 border-b border-[#dfd9ce]">
        <div className="space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            Company Directory
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
            Explore how our studio operates.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ABOUT_SUBPAGES.map((page) => {
            const Icon = page.icon;
            return (
              <Link
                key={page.href}
                href={page.href}
                className="group p-6 rounded-2xl bg-white border border-[#dfd9ce] hover:border-[#141312] transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#f5f3ee] group-hover:bg-[#c81e1e] text-[#141312] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#c81e1e] group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-[#141312]">
                    {page.title}
                  </h3>
                  <p className="text-xs text-[#52504c] leading-relaxed">
                    {page.detail}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. SALES TEAM INTERACTIVE DEMO ACCESS (BOTTOM OF ABOUT PAGE)      */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-[#c81e1e]" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                  Interactive Prototypes & Client Walkthroughs
                </div>
                <h2 className="font-display text-xl font-bold text-[#141312]">
                  Live Industry Demo Suite
                </h2>
              </div>
            </div>
            <a
              href={AGENCY_CONTACT.salesDemosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white font-mono text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors"
            >
              <span>Open Demo Hub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SALES_DEMO_SHOWCASE.map((demo) => (
              <a
                key={demo.url}
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-[#f5f3ee] hover:bg-[#ebe7df] border border-[#dfd9ce] transition-colors space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#78746d]">
                    {demo.category}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                </div>
                <div className="text-sm font-bold text-[#141312]">
                  {demo.title}
                </div>
                <p className="text-xs text-[#52504c] leading-relaxed">
                  {demo.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}