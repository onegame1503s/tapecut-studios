// src/app/industries/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industry Verticals & Domain Solutions",
  description:
    "Domain-engineered web platforms for FinTech, Healthcare & Pharmacy, Enterprise SaaS, Luxury Hospitality, Media, and Education/Real Estate.",
};

export default function IndustriesHubPage() {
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
              <span>Industry Verticals // 6 Core Sectors</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Built for your sector's{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                exact reality.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              A hospital pharmacy portal, a boutique luxury hotel, and a B2B
              SaaS dashboard have completely different trust signals, compliance
              constraints, and buyer journeys. We architect specifically for
              each.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Discuss Your Vertical</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. EDITORIAL VERTICAL SHOWCASE LIST                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#d6d0c4]">
        {INDUSTRIES.map((vertical, idx) => (
          <article
            key={vertical.slug}
            className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Image Column */}
            <div className="lg:col-span-5">
              <Link
                href={`/industries/${vertical.slug}`}
                className="group block relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121110]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vertical.heroImage}
                  alt={vertical.title}
                  loading={idx < 2 ? "eager" : "lazy"}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#121110]/90 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  0{idx + 1} // {vertical.shortTitle}
                </span>
              </Link>
            </div>

            {/* Domain Details Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                  {vertical.eyebrow}
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
                  <Link
                    href={`/industries/${vertical.slug}`}
                    className="hover:text-[#c81e1e] transition-colors"
                  >
                    {vertical.title}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-[#52504c] leading-relaxed">
                  {vertical.summary}
                </p>
              </div>

              {/* Compliance & Architecture Guardrails */}
              <div className="flex flex-wrap gap-2">
                {vertical.complianceStandards.slice(0, 4).map((std) => (
                  <span
                    key={std}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-[#dfd9ce] text-xs font-medium text-[#141312]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c81e1e]" />
                    <span>{std}</span>
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={`/industries/${vertical.slug}`}
                  className="px-5 py-3 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {vertical.liveDemoUrl && (
                  <a
                    href={vertical.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Test Live Build</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}