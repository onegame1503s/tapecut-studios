// src/app/press/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Palette,
} from "lucide-react";
import { TapecutMark } from "@/components/brand/TapecutLogo3D";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

const SHORT_BOILERPLATE =
  "Tapecut Studios is an independent New Delhi-based web engineering and digital architecture studio specializing in mobile-first Next.js applications, editorial brand flagships, headless commerce, and custom operational portals.";

const LONG_BOILERPLATE =
  "Headquartered in New Delhi and serving clients worldwide, Tapecut Studios designs and engineers custom web platforms without relying on fragile legacy plugin stacks or recycled templates. Combining editorial UI/UX systems, TypeScript full-stack engineering, PostgreSQL databases, and applied AI workflows, Tapecut delivers milestone-backed digital products with 100% client source-code ownership.";

const STUDIO_UPDATES = [
  {
    date: "Dec 2026",
    tag: "Platform Launch",
    title: "Tapecut Studios Launches Interactive Utility Suite & Audit Grader",
    summary:
      "Introduced public self-serve engineering tools at tapecut.info—including a real-time Project Scope Estimator, a server-side Website Speed/SEO/WCAG Audit Grader, and an interactive Design System Playground.",
  },
  {
    date: "2026",
    tag: "Production Launch",
    title: "Full-Stack Resident & Fee Portal Shipped for Lakshya Living (Delhi NCR)",
    summary:
      "Deployed lakshyapgonlyforboys.co.in on Next.js, Supabase PostgreSQL, and Brevo transactional verification—unifying public discovery, resident onboarding, fee ledgers, and maintenance ticketing.",
  },
  {
    date: "2026",
    tag: "Internal Architecture",
    title: "Passwordless Role-Based Operations Console Launched on tapecut.online",
    summary:
      "Rolled out Tapecut's internal outreach and operations portal built around passwordless email OTP authentication and role-isolated database views.",
  },
] as const;

function buildCleanSvg(variant: "light" | "dark"): string {
  const fill = variant === "light" ? "#141312" : "#FFFFFF";
  const bg = variant === "light" ? "#F5F3EE" : "#121110";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="512" height="512" fill="none">
  <rect width="240" height="240" rx="28" fill="${bg}"/>
  <defs>
    <clipPath id="clipT"><polygon points="0,0 185,0 35,240 0,240"/></clipPath>
    <clipPath id="clipS"><polygon points="207,0 240,0 240,240 58,240"/></clipPath>
  </defs>
  <g transform="translate(5 3)" opacity="0.95">
    <g clip-path="url(#clipT)" fill="#C81E1E">
      <path d="M 26 44 H 158 V 68 H 26 Z"/>
      <path d="M 66 64 H 92 V 206 H 66 Z"/>
    </g>
    <g clip-path="url(#clipS)">
      <path d="M 196 86 C 180 62, 146 62, 136 86 C 128 106, 152 115, 174 126 C 204 142, 198 184, 152 192 C 122 197, 98 184, 88 166" stroke="#C81E1E" stroke-width="25" stroke-linecap="butt" fill="none"/>
    </g>
    <path d="M 54 224 Q 114 114 186 18 Q 130 128 54 224 Z" fill="#991B1B"/>
  </g>
  <g clip-path="url(#clipT)" fill="${fill}">
    <path d="M 26 44 H 158 V 68 H 26 Z"/>
    <path d="M 66 64 H 92 V 206 H 66 Z"/>
  </g>
  <g clip-path="url(#clipS)">
    <path d="M 196 86 C 180 62, 146 62, 136 86 C 128 106, 152 115, 174 126 C 204 142, 198 184, 152 192 C 122 197, 98 184, 88 166" stroke="${fill}" stroke-width="25" stroke-linecap="butt" fill="none"/>
  </g>
  <path d="M 54 224 Q 114 114 186 18 Q 130 128 54 224 Z" fill="${fill}"/>
</svg>`;
}

export default function PressMediaKitPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const downloadSvg = (variant: "light" | "dark") => {
    const svgString = buildCleanSvg(variant);
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tapecut-studios-mark-${variant}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <FileText className="w-3.5 h-3.5" />
              <span>Press & Brand Media Kit</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Official brand assets &{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                studio news.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Download vector brand marks, review color and typography usage
              rules, and copy verified studio descriptions for articles,
              partnerships, or event listings.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={`mailto:${AGENCY_CONTACT.email}?subject=Press%20%2F%20Media%20Inquiry%20%E2%80%94%20Tapecut%20Studios`}
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Media Inquiries</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. DOWNLOADABLE VECTOR LOGO KIT                                   */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] space-y-8">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            01 // Vector Marks (SVG)
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Download official TS blade monograms.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Light Daylight Mark */}
          <div className="rounded-3xl bg-white border border-[#dfd9ce] overflow-hidden flex flex-col justify-between">
            <div className="p-12 bg-[#f5f3ee] flex items-center justify-center border-b border-[#dfd9ce]">
              <TapecutMark size={108} variant="light" />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#141312]">
                  Editorial Daylight Mark
                </h3>
                <p className="text-xs text-[#52504c]">
                  For white, alabaster, and light print backgrounds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => downloadSvg("light")}
                className="px-5 py-2.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download SVG</span>
              </button>
            </div>
          </div>

          {/* Dark Obsidian Mark */}
          <div className="rounded-3xl bg-white border border-[#dfd9ce] overflow-hidden flex flex-col justify-between">
            <div className="p-12 bg-[#121110] flex items-center justify-center border-b border-[#dfd9ce]">
              <TapecutMark size={108} variant="dark" />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#141312]">
                  Obsidian Contrast Mark
                </h3>
                <p className="text-xs text-[#52504c]">
                  For dark digital banners, decks, and monochrome headers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => downloadSvg("dark")}
                className="px-5 py-2.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download SVG</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#dfd9ce] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#52504c]">
            <Palette className="w-4 h-4 text-[#c81e1e] shrink-0" />
            <span>
              Need exact HEX tokens, font pairings, or interactive UI specs?
            </span>
          </div>
          <Link
            href="/design-system"
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#c81e1e] hover:text-[#141312] font-semibold inline-flex items-center gap-1 shrink-0"
          >
            <span>Open Design System</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. COPYABLE OFFICIAL BOILERPLATE                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] space-y-8">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            02 // Approved Copy
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Studio boilerplate for journalists & partners.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              id: "short-bio",
              label: "Short Description (1 Sentence)",
              text: SHORT_BOILERPLATE,
            },
            {
              id: "long-bio",
              label: "Standard Press Boilerplate",
              text: LONG_BOILERPLATE,
            },
          ].map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-7 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
                  {item.label}
                </div>
                <p className="text-sm text-[#141312] leading-relaxed">
                  {item.text}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText(item.id, item.text)}
                className="self-start px-4 py-2 rounded-full bg-[#f5f3ee] hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-xs font-semibold text-[#141312] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Copy</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. FACTUAL STUDIO MILESTONES & ANNOUNCEMENTS                      */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-8">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            03 // Studio Updates
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Verified milestones & launches.
          </h2>
        </div>

        <div className="divide-y divide-[#d6d0c4] border-y border-[#d6d0c4]">
          {STUDIO_UPDATES.map((update) => (
            <article
              key={update.title}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-3 flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#c81e1e]">
                  {update.date}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#dfd9ce] font-mono text-[9px] uppercase tracking-wider text-[#52504c]">
                  {update.tag}
                </span>
              </div>
              <div className="lg:col-span-9 space-y-2">
                <h3 className="font-display text-xl font-bold text-[#141312]">
                  {update.title}
                </h3>
                <p className="text-sm text-[#52504c] leading-relaxed">
                  {update.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}