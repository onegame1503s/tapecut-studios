// src/app/partners/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Server, ShieldCheck } from "lucide-react";
import { ECOSYSTEM_PARTNERS } from "@/data/technologies";

export const metadata: Metadata = {
  title: "Cloud & Platform Ecosystem",
  description:
    "The production infrastructure platforms Tapecut Studios builds and deploys on—Vercel, Supabase, Shopify Headless, Google Cloud & Gemini AI, Brevo, AWS, and Cloudflare.",
};

const INFRASTRUCTURE_PRINCIPLES = [
  {
    num: "01",
    title: "Direct Client Billing Accounts",
    detail:
      "We provision hosting, databases, domains, and email APIs directly under your company's accounts—never reselling marked-up shared hosting.",
  },
  {
    num: "02",
    title: "Isolated Staging & Production",
    detail:
      "Every pull request generates a live preview URL so your team reviews real changes on their phones before anything touches production.",
  },
  {
    num: "03",
    title: "Portable Open Standards",
    detail:
      "Built on standard PostgreSQL, Next.js, and REST/GraphQL APIs so you are never locked into a single vendor or agency.",
  },
] as const;

export default function EcosystemPartnersPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER                                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Server className="w-3.5 h-3.5" />
              <span>Infrastructure & Platform Ecosystem</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Built on battle-tested{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                global cloud
              </span>{" "}
              platforms.
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              We specialize in six core cloud, database, commerce, and AI
              platforms—giving our clients sub-second global edge delivery,
              predictable infrastructure costs, and complete account ownership.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/technologies"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Explore Full Tech Stack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. SIX CORE INFRASTRUCTURE ECOSYSTEMS                             */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ECOSYSTEM_PARTNERS.map((partner, idx) => (
            <article
              key={partner.slug}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#c81e1e]">
                    0{idx + 1}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-[0.16em] text-[#52504c]">
                    {partner.tier}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d]">
                    {partner.category}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#141312]">
                    {partner.name}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {partner.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-[#ebe7df]">
                {partner.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 text-xs font-medium text-[#141312]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#c81e1e] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. INFRASTRUCTURE OWNERSHIP & HANDOVER MODEL                      */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>How We Provision Infrastructure</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                Enterprise-grade reliability with zero agency hostage-taking.
              </h2>
            </div>

            <Link
              href="/contact"
              className="self-start md:self-auto px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-white text-white hover:text-[#121110] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Plan Your Architecture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-white/10">
            {INFRASTRUCTURE_PRINCIPLES.map((item) => (
              <div key={item.num} className="pt-4 space-y-2">
                <div className="font-mono text-xs font-bold text-[#ef4444]">
                  {item.num}
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}