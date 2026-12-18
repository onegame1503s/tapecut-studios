// src/app/services/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Clock,
  Layers,
} from "lucide-react";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";
import { buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

export const metadata: Metadata = {
  title: "Services & Capabilities Matrix",
  description:
    "End-to-end web engineering, UI/UX design systems, headless commerce, applied AI integration, and SLA support built by principal engineers in New Delhi.",
};

const ENGAGEMENT_MODELS = [
  {
    code: "MODEL 01",
    title: "Fixed-Scope Milestone Build",
    bestFor: "Flagship sites, booking engines & custom portals",
    structure: "50% Kickoff / 50% Staging Sign-Off",
    points: [
      "Written technical specification & fixed timeline upfront",
      "Weekly live staging preview links on Vercel",
      "100% GitHub repository & IP handover on launch",
    ],
  },
  {
    code: "MODEL 02",
    title: "Discovery & Architecture Sprint",
    bestFor: "Complex migrations, RFPs & zero-to-one SaaS",
    structure: "1 – 2 Week Standalone Blueprint",
    points: [
      "Full technical audit & mobile conversion teardown",
      "Interactive Figma flows & PostgreSQL/API schemas",
      "Portable blueprint you own whether we build or your team does",
    ],
  },
  {
    code: "MODEL 03",
    title: "Dedicated Product Pod & SLA",
    bestFor: "Continuous feature velocity & post-launch scale",
    structure: "Monthly Retainer • Direct Async Access",
    points: [
      "Senior Next.js, TypeScript & design capacity on demand",
      "Core Web Vitals, SEO/GEO & security hardening",
      "Priority incident response without full-time hiring lag",
    ],
  },
] as const;

export default function ServicesMatrixPage() {
  const whatsappUrl = buildAgencyWhatsAppUrl(
    "Hi Tapecut Studios, I'm reviewing your Services Matrix and want to scope a project."
  );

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
              <span>Capabilities Matrix // 5 Pillars</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              End-to-end{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                digital product
              </span>{" "}
              engineering.
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              We break every engagement down into clear technical phases—from
              initial architecture audits and mobile-first design systems to
              production Next.js apps, AI workflows, and ongoing SLA support.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <Link
              href="/estimator"
              className="px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Scope & Cost Estimator</span>
            </Link>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d] text-center lg:text-right">
              {SERVICE_PILLARS.length} Pillars • {SERVICES.length} Dedicated Tracks
            </div>
          </div>
        </div>

        {/* Fast Pillar Anchor Navigation */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1">
          {SERVICE_PILLARS.map((pillar) => (
            <a
              key={pillar.id}
              href={`#${pillar.id}`}
              className="px-4 py-2 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-xs font-semibold text-[#141312] hover:text-white whitespace-nowrap inline-flex items-center gap-2 transition-colors"
            >
              <span className="font-mono text-[10px] text-[#c81e1e]">
                {pillar.number}
              </span>
              <span>{pillar.title}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FIVE ENTERPRISE PILLARS & SUB-PAGE TRACKS                      */}
      {/* ================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#d6d0c4]">
        {SERVICE_PILLARS.map((pillar) => {
          const tracks = SERVICES.filter((s) => s.pillarId === pillar.id);
          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className="py-14 sm:py-20 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Pillar Overview */}
              <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
                <div className="font-mono text-xs font-bold text-[#c81e1e] tracking-[0.2em]">
                  PILLAR {pillar.number}
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312] leading-[1.08]">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#52504c] leading-relaxed">
                  {pillar.summary}
                </p>
              </div>

              {/* Right Dedicated Sub-Page Cards */}
              <div className="lg:col-span-8 space-y-5">
                {tracks.map((service) => (
                  <article
                    key={service.slug}
                    className="group rounded-3xl bg-white border border-[#dfd9ce] hover:border-[#141312] p-6 sm:p-8 transition-colors space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2 max-w-xl">
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#78746d]">
                          {service.eyebrow}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                          <Link href={`/services/${service.slug}`}>
                            {service.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-[#52504c] leading-relaxed">
                          {service.summary}
                        </p>
                      </div>

                      <div className="shrink-0 flex sm:flex-col items-center sm:items-end gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[10px] text-[#141312] font-semibold">
                          <Clock className="w-3 h-3 text-[#c81e1e]" />
                          {service.startingTimeline}
                        </span>
                      </div>
                    </div>

                    {/* Capabilities Included */}
                    <div className="flex flex-wrap gap-2">
                      {service.capabilitiesList.map((cap) => (
                        <span
                          key={cap}
                          className="px-3 py-1 rounded-md bg-[#f5f3ee] text-xs font-medium text-[#52504c]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>

                    {/* Footer Action Row */}
                    <div className="pt-4 border-t border-[#ebe7df] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {service.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] text-[#78746d] px-2 py-0.5 rounded border border-[#ebe7df]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#141312] group-hover:text-[#c81e1e] transition-colors shrink-0"
                      >
                        <span>Explore Track</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* 3. ENGAGEMENT MODELS (OBSIDIAN CONTRAST BAND)                     */}
      {/* ================================================================= */}
      <section className="mt-8 bg-[#121110] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ef4444]">
                Commercial Clarity
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                Three ways to engage{" "}
                <span className="font-editorial italic font-normal text-white/75">
                  our team.
                </span>
              </h2>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Discuss Custom RFP</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.code}
                className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444]">
                    {model.code}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {model.title}
                  </h3>
                  <div className="text-xs font-mono text-white/70 bg-white/[0.06] inline-block px-3 py-1 rounded-full">
                    {model.structure}
                  </div>
                  <p className="text-xs text-white/55 pt-1">
                    Best for: {model.bestFor}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-white/10">
                  {model.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs text-white/80 leading-relaxed"
                    >
                      <Check className="w-3.5 h-3.5 text-[#ef4444] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Cross-Links */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <Layers className="w-4 h-4 text-[#ef4444]" />
              <span>
                Need domain-specific compliance? Browse our 6 Industry Verticals
                or full Tech Stack.
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/industries"
                className="px-5 py-2.5 rounded-full border border-white/20 hover:bg-white hover:text-[#121110] text-xs font-semibold transition-colors"
              >
                Industry Verticals →
              </Link>
              <Link
                href="/technologies"
                className="px-5 py-2.5 rounded-full border border-white/20 hover:bg-white hover:text-[#121110] text-xs font-semibold transition-colors"
              >
                Tech Stack →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}