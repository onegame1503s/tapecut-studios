// src/app/faq/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { FAQ_CATEGORIES } from "@/data/company";
import { buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const COMPARISON_ROWS = [
  {
    dimension: "Core Deliverable",
    cheapStatic: "AI-generated static brochure pages with basic contact forms",
    tapecutSystem:
      "Full-stack application with custom mobile UX, database schemas, and business logic",
  },
  {
    dimension: "Editing After Launch",
    cheapStatic:
      "Hardcoded files—changing prices or inventory usually requires paying for developer edits",
    tapecutSystem:
      "Built-in Owner Console or CMS so your team updates tariffs, stock, or pages directly",
  },
  {
    dimension: "Backend & Operations",
    cheapStatic: "Form submissions routed to email or a basic spreadsheet",
    tapecutSystem:
      "PostgreSQL database, role-based access, OTP login, booking flows, or payment webhooks",
  },
  {
    dimension: "Hosting & Domain Keys",
    cheapStatic:
      "Often bundled under agency-controlled accounts ('Year 1 free'), creating renewal friction",
    tapecutSystem:
      "Provisioned directly in your own cloud & registrar accounts with full source-code transfer",
  },
  {
    dimension: "Security & Maintenance",
    cheapStatic:
      "Heavy reliance on third-party plugins or unmaintained static templates",
    tapecutSystem:
      "Strictly typed Next.js + TypeScript on isolated edge runtimes with 30-day stabilization",
  },
] as const;

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openKey, setOpenKey] = useState<string | null>("0-0");

  const categoryNames = useMemo(
    () => ["All", ...FAQ_CATEGORIES.map((c) => c.category)],
    []
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === "All" || cat.category === selectedCategory
    )
      .map((cat) => {
        const items = (
          cat.items as readonly { q: string; a: string }[]
        ).filter((item) => {
          if (!q) return true;
          return (
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q)
          );
        });
        return { category: cat.category, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, searchQuery]);

  const jsonLd = useMemo(() => {
    const allItems = FAQ_CATEGORIES.flatMap(
      (c) => c.items as readonly { q: string; a: string }[]
    );
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: allItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };
  }, []);

  const whatsappUrl = buildAgencyWhatsAppUrl(
    "Hi Tapecut Studios, I have a question about scoping and IP ownership."
  );

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions & Terms</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Straight answers{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                before you commit.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Clear answers on milestone billing, full source-code IP transfer,
              why we avoid legacy plugin stacks, and how mutual NDAs work.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Directly On WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FILTER & SEARCHABLE ACCORDION                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 border-b border-[#dfd9ce]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1 md:pb-0">
            {categoryNames.map((cat) => {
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

          <div className="relative md:w-72">
            <Search className="w-3.5 h-3.5 text-[#78746d] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] placeholder:text-[#78746d] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78746d] hover:text-[#141312]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white border border-[#dfd9ce] text-center space-y-3">
            <div className="font-display text-xl font-bold">
              No matching questions found.
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-full bg-[#141312] text-white text-xs font-semibold cursor-pointer"
            >
              Show All Questions
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredCategories.map((group, gIdx) => (
              <div
                key={group.category}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4 space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                    0{gIdx + 1} // Category
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#141312]">
                    {group.category}
                  </h2>
                </div>

                <div className="lg:col-span-8 rounded-3xl bg-white border border-[#dfd9ce] divide-y divide-[#ebe7df] px-6">
                  {group.items.map((item, iIdx) => {
                    const key = `${gIdx}-${iIdx}`;
                    const isOpen = openKey === key;
                    return (
                      <div key={item.q}>
                        <button
                          type="button"
                          onClick={() => setOpenKey(isOpen ? null : key)}
                          className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="text-sm sm:text-base font-bold text-[#141312]">
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#78746d] shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#c81e1e]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="pb-5 text-xs sm:text-sm text-[#52504c] leading-relaxed">
                            {item.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 3. ARCHITECTURAL COMPARISON: STATIC BROCHURES VS. TAPECUT SYSTEMS */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            Architectural Clarity
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
            Static brochure packages vs. engineered business systems.
          </h2>
          <p className="text-sm text-[#52504c]">
            Depending on your business stage, a simple static site may be all
            you need—or it may create expensive rework later. Compare typical
            differences below.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#dfd9ce] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#121110] text-white font-mono text-[10px] uppercase tracking-[0.2em]">
                  <th className="py-4 px-6 w-1/4">Dimension</th>
                  <th className="py-4 px-6 w-[37.5%] text-white/70">
                    Low-Cost Static Brochure Sites
                  </th>
                  <th className="py-4 px-6 w-[37.5%] text-[#ef4444]">
                    Tapecut Engineered Systems
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe7df] text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-4 px-6 font-bold text-[#141312] align-top">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-6 text-[#52504c] align-top leading-relaxed">
                      {row.cheapStatic}
                    </td>
                    <td className="py-4 px-6 text-[#141312] font-medium align-top leading-relaxed bg-[#f5f3ee]/50">
                      {row.tapecutSystem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#ef4444] shrink-0 mt-0.5" />
            <div>
              <div className="font-display text-xl font-bold">
                Want a realistic budget range for your exact scope?
              </div>
              <p className="text-xs text-white/65 mt-0.5">
                Use our interactive INR/USD estimator or send your brief for a
                written proposal.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/estimator"
              className="px-5 py-3.5 rounded-full bg-white hover:bg-[#ebe7df] text-[#121110] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Cost Estimator
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3.5 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Start Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}