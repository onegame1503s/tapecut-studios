// src/app/about/awards/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  AWARDS_AND_BENCHMARKS,
  INDUSTRY_REALITY_2026,
  REAL_SHIPPED_DEPLOYMENTS,
} from "@/data/company";

export const metadata: Metadata = {
  title: "Benchmarks, Standards & Shipped Production Proof",
  description:
    "Verifiable production domains and public 2026 engineering standards—zero fabricated trophy cabinets.",
};

export default function AboutAwardsPage() {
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
            <Award className="w-3.5 h-3.5" />
            <span>Proof & Benchmarks // Zero Paid Badges</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Measured by live{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              engineering proof.
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Anyone can buy a directory badge. We prefer verifiable proof you can
            click and audit yourself: live production domains, clickable
            vertical prototypes, and strict adherence to 2026 web security and
            accessibility benchmarks.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. VERIFIED BENCHMARK CARDS                                       */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] space-y-8">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            01 // Shipped Proof & Craft Standards
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Directly verifiable milestones.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AWARDS_AND_BENCHMARKS.map((item) => (
            <Link
              key={item.id}
              href={`/work/${item.projectSlug}`}
              className="group p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] hover:border-[#141312] flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[9px] uppercase tracking-[0.18em]">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#c81e1e]">
                    {item.metric}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                  {item.title}
                </h3>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78746d]">
                  {item.issuer} • {item.year}
                </div>
                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#ebe7df] inline-flex items-center gap-1.5 text-xs font-semibold text-[#141312] group-hover:text-[#c81e1e]">
                <span>Inspect Architecture Case</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. LIVE PRODUCTION DOMAINS + PUBLIC BENCHMARK TABLE               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="space-y-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            02 // Live Production Deployments
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {REAL_SHIPPED_DEPLOYMENTS.map((dep) => (
              <div
                key={dep.domain}
                className="p-6 rounded-2xl bg-white border border-[#dfd9ce] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{dep.type}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#141312]">
                    {dep.title}
                  </h3>
                  <p className="text-xs text-[#52504c] leading-relaxed">
                    {dep.summary}
                  </p>
                </div>
                <a
                  href={dep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#c81e1e] hover:text-[#141312]"
                >
                  <span>Visit {dep.domain}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Public Industry Standards Comparison */}
        <div className="rounded-3xl bg-[#121110] text-white p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>03 // Public 2026 Industry Baselines We Build Against</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Independent security & web telemetry.
              </h2>
            </div>
            <Link
              href="/audit-tool"
              className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#c81e1e] hover:bg-white text-white hover:text-[#121110] text-xs font-semibold transition-colors"
            >
              Audit Your Site Live →
            </Link>
          </div>

          <div className="divide-y divide-white/10">
            {INDUSTRY_REALITY_2026.map((stat) => (
              <div
                key={stat.id}
                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
              >
                <div className="lg:col-span-3">
                  <div className="font-display text-2xl font-bold text-[#ef4444]">
                    {stat.metric}
                  </div>
                  <div className="font-mono text-[10px] text-white/50 mt-0.5">
                    {stat.topic}
                  </div>
                </div>
                <div className="lg:col-span-5 text-xs text-white/75 leading-relaxed">
                  {stat.legacyProblem}
                </div>
                <div className="lg:col-span-4 text-xs text-emerald-300 leading-relaxed">
                  {stat.tapecutStandard}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}