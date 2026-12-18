// src/app/insights/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Download,
  FileText,
  Search,
  X,
} from "lucide-react";
import {
  INSIGHTS_ARTICLES,
  JournalArticle,
  WHITEPAPERS_AND_GUIDES,
  WhitepaperGuide,
} from "@/data/company";

const CATEGORIES: ("All" | JournalArticle["category"])[] = [
  "All",
  "Engineering",
  "Design Systems",
  "SEO & GEO",
  "AI Architecture",
];

function downloadPlaybookMarkdown(guide: WhitepaperGuide) {
  const lines = [
    `# ${guide.title}`,
    `**Category:** ${guide.tag} | **Format:** ${guide.pages}`,
    `**Published by:** Tapecut Studios (New Delhi — tapecut.info)`,
    "",
    "## Executive Summary",
    guide.summary,
    "",
    "## Key Architectural Takeaways & Checklist",
    ...guide.takeaways.map((t, i) => `${i + 1}. [ ] ${t}`),
    "",
    "---",
    "Need an architecture review or fixed-milestone scope? Visit https://tapecut.info/contact",
  ];

  const blob = new Blob([lines.join("\n")], {
    type: "text/markdown;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tapecut-${guide.id}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function InsightsJournalPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | JournalArticle["category"]
  >("All");
  const [query, setQuery] = useState("");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((art) => {
      if (selectedCategory !== "All" && art.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = [art.title, art.excerpt, art.category, art.author]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, query]);

  const handleDownload = (guide: WhitepaperGuide) => {
    downloadPlaybookMarkdown(guide);
    setDownloadedId(guide.id);
    window.setTimeout(() => setDownloadedId(null), 2200);
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER                                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Engineering Journal &amp; Field Notes</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Architecture notes{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                without the fluff.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Practical essays on edge Next.js security, mobile-first 375px
              ergonomics, database Row-Level Security, and technical SEO/GEO—written
              directly by our engineering and design pods.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/events"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Live Briefings &amp; Workshops</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FILTER BAR & JOURNAL ARTICLES                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 border-b border-[#dfd9ce]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1 md:pb-0">
            {CATEGORIES.map((cat) => {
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] placeholder:text-[#78746d] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78746d] hover:text-[#141312]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white border border-[#dfd9ce] text-center space-y-3">
            <div className="font-display text-xl font-bold">
              No matching articles found.
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="px-5 py-2.5 rounded-full bg-[#141312] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] hover:border-[#141312] flex flex-col justify-between space-y-6 transition-colors"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-[0.18em] text-[#c81e1e] font-semibold">
                      {article.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#78746d]">
                      0{idx + 1} • {article.date} • {article.readTime}
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141312] leading-snug group-hover:text-[#c81e1e] transition-colors">
                    <Link href={`/insights/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#ebe7df] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#141312]">
                      {article.author}
                    </div>
                    <div className="text-[11px] text-[#78746d]">
                      {article.authorRole}
                    </div>
                  </div>

                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#141312] group-hover:text-[#c81e1e] transition-colors shrink-0"
                  >
                    <span>Read Note</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 3. DOWNLOADABLE ARCHITECTURE PLAYBOOKS & CHECKLISTS               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>Open Technical Checklists</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
            Architecture playbooks for founders &amp; CTOs.
          </h2>
          <p className="text-sm text-[#52504c]">
            Download structured Markdown evaluation checklists directly—no
            email wall required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHITEPAPERS_AND_GUIDES.map((guide) => {
            const isDownloaded = downloadedId === guide.id;
            return (
              <div
                key={guide.id}
                className="p-7 sm:p-8 rounded-3xl bg-[#121110] text-white flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#c81e1e] font-mono text-[9px] uppercase tracking-[0.18em] font-semibold">
                      {guide.tag}
                    </span>
                    <span className="font-mono text-[10px] text-white/50">
                      {guide.pages}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {guide.summary}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {guide.takeaways.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-white/85"
                      >
                        <Check className="w-3.5 h-3.5 text-[#ef4444] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(guide)}
                  className="self-start px-5 py-3 rounded-full bg-white hover:bg-[#c81e1e] text-[#121110] hover:text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Checklist Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Checklist (.md)</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}