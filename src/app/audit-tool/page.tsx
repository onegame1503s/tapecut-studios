// src/app/audit-tool/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Gauge,
  Globe,
  Loader2,
  MessageCircle,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { AuditCheck, AuditReport } from "@/app/api/audit/route";
import { buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const SAMPLE_URLS = [
  "lakshyapgonlyforboys.co.in",
  "demos-one-livid.vercel.app",
  "vercel.com",
];

type CheckFilter = "all" | "issues" | "pass";

function getScoreTone(score: number): {
  text: string;
  bar: string;
  label: string;
} {
  if (score >= 85) {
    return {
      text: "text-emerald-600",
      bar: "bg-emerald-600",
      label: "Strong",
    };
  }
  if (score >= 60) {
    return {
      text: "text-amber-600",
      bar: "bg-amber-500",
      label: "Needs Tuning",
    };
  }
  return {
    text: "text-[#c81e1e]",
    bar: "bg-[#c81e1e]",
    label: "Critical Gaps",
  };
}

function ScoreDial({
  label,
  score,
  large = false,
}: {
  label: string;
  score: number;
  large?: boolean;
}) {
  const tone = getScoreTone(score);
  const radius = large ? 42 : 28;
  const stroke = large ? 6 : 4.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;
  const box = (radius + stroke) * 2;

  const strokeColor =
    score >= 85 ? "#059669" : score >= 60 ? "#d97706" : "#c81e1e";

  return (
    <div className="flex flex-col items-center justify-center gap-2 text-center">
      <div className="relative flex items-center justify-center">
        <svg width={box} height={box} className="-rotate-90">
          <circle
            cx={box / 2}
            cy={box / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className={large ? "text-white/10" : "text-[#ebe7df]"}
          />
          <circle
            cx={box / 2}
            cy={box / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 600ms ease-out" }}
          />
        </svg>
        <span
          className={`absolute font-display font-bold tabular-nums ${
            large ? "text-2xl sm:text-3xl text-white" : `text-base ${tone.text}`
          }`}
        >
          {score}
        </span>
      </div>
      <div
        className={`font-mono uppercase tracking-[0.18em] ${
          large ? "text-[10px] text-white/65" : "text-[9px] text-[#78746d]"
        }`}
      >
        {label}
      </div>
    </div>
  );
}

export default function WebsiteAuditToolPage() {
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<AuditReport | null>(null);
  const [filter, setFilter] = useState<CheckFilter>("all");

  const runAudit = async (targetUrl?: string) => {
    const raw = (targetUrl ?? urlInput).trim();
    if (!raw) {
      setError("Enter a domain or full URL to inspect.");
      return;
    }

    if (targetUrl) setUrlInput(targetUrl);
    setLoading(true);
    setError(null);
    setFilter("all");

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: raw }),
      });

      const data = await res.json();
      if (!res.ok) {
        setReport(null);
        setError(data.error || "Unable to audit that website right now.");
        return;
      }

      setReport(data as AuditReport);
    } catch {
      setReport(null);
      setError("Network error while running the audit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runAudit();
  };

  const filteredChecks = useMemo<AuditCheck[]>(() => {
    if (!report) return [];
    if (filter === "issues") {
      return report.checks.filter((c) => c.status !== "pass");
    }
    if (filter === "pass") {
      return report.checks.filter((c) => c.status === "pass");
    }
    return report.checks;
  }, [report, filter]);

  const issueCount = useMemo(
    () => (report ? report.checks.filter((c) => c.status !== "pass").length : 0),
    [report]
  );

  const whatsappRemediationUrl = useMemo(() => {
    if (!report) {
      return buildAgencyWhatsAppUrl(
        "Hi Tapecut Studios, I'd like a technical audit of my website."
      );
    }
    const flagged = report.checks
      .filter((c) => c.status !== "pass")
      .slice(0, 4)
      .map((c) => `- ${c.label} (${c.status.toUpperCase()})`)
      .join("\n");

    return buildAgencyWhatsAppUrl(
      [
        `Hi Tapecut Studios, I just ran your Website Audit Grader on ${report.finalUrl}:`,
        `• Overall Score: ${report.scores.overall}/100 (TTFB: ${report.ttfbMs}ms)`,
        flagged ? `• Top Flagged Items:\n${flagged}` : "• Looking to optimize further.",
        "Can we discuss upgrading our site architecture?",
      ].join("\n")
    );
  }, [report]);

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-24">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER & LIVE URL INPUT                              */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce] space-y-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <Gauge className="w-3.5 h-3.5" />
            <span>Live Server Diagnostic // Performance, SEO & WCAG</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Website speed &{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              accessibility
            </span>{" "}
            grader.
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Paste any live public URL. Our server fetches the document directly
            and inspects response latency (TTFB), render-blocking scripts,
            SEO/JSON-LD metadata, WCAG fundamentals, and security headers in
            seconds.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="max-w-3xl space-y-3.5">
          <div className="flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl sm:rounded-full bg-white border border-[#d6d0c4] focus-within:border-[#141312] shadow-2xs">
            <div className="flex-1 flex items-center gap-3 pl-3 sm:pl-4 py-1.5">
              <Globe className="w-4 h-4 text-[#78746d] shrink-0" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Enter domain (e.g. yourbusiness.com)"
                disabled={loading}
                aria-label="Website URL to audit"
                className="w-full bg-transparent text-sm sm:text-base text-[#141312] placeholder:text-[#78746d] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 rounded-xl sm:rounded-full bg-[#141312] hover:bg-[#c81e1e] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Inspecting...</span>
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5" />
                  <span>Run Live Audit</span>
                </>
              )}
            </button>
          </div>

          {/* Quick-Test Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d]">
              Test Live:
            </span>
            {SAMPLE_URLS.map((sample) => (
              <button
                key={sample}
                type="button"
                disabled={loading}
                onClick={() => runAudit(sample)}
                className="px-3 py-1 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] font-mono text-[11px] text-[#52504c] hover:text-white transition-colors cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5">
              <XCircle className="w-4 h-4 text-[#c81e1e] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </form>
      </section>

      {/* ================================================================= */}
      {/* 2. RESULTS STAGE (OR WHAT WE INSPECT OVERVIEW)                    */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {!report ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: "01",
                title: "Performance & TTFB",
                detail:
                  "Measures real server response speed, initial HTML document weight, compression, and render-blocking external scripts.",
              },
              {
                num: "02",
                title: "SEO & AI Search (GEO)",
                detail:
                  "Checks document title length, meta descriptions, OpenGraph cards, canonical links, and JSON-LD structured schema.",
              },
              {
                num: "03",
                title: "WCAG Accessibility",
                detail:
                  "Verifies mobile viewport setup, HTML lang attribute, primary H1 heading hierarchy, and image alt-text coverage.",
              },
              {
                num: "04",
                title: "Security Posture",
                detail:
                  "Confirms HTTPS/TLS resolution alongside hardened HTTP headers (HSTS, X-Content-Type-Options, clickjacking guards).",
              },
            ].map((card) => (
              <div
                key={card.num}
                className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-3"
              >
                <div className="font-mono text-xs font-bold text-[#c81e1e]">
                  {card.num}
                </div>
                <h2 className="font-display text-lg font-bold text-[#141312]">
                  {card.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {/* Top Executive Scoreboard */}
            <div className="rounded-3xl bg-[#121110] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 flex justify-center border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-6">
                <ScoreDial
                  label="Overall Grade"
                  score={report.scores.overall}
                  large
                />
              </div>

              <div className="lg:col-span-9 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444]">
                      Live Inspection Complete • HTTP {report.statusCode}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white truncate">
                      {report.summary.title}
                    </h2>
                    <a
                      href={report.finalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-white/60 hover:text-white underline break-all"
                    >
                      {report.finalUrl}
                    </a>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-center">
                      <div className="font-display text-base font-bold tabular-nums">
                        {report.ttfbMs} ms
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-wider text-white/50">
                        TTFB
                      </div>
                    </div>
                    <div className="px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-center">
                      <div className="font-display text-base font-bold tabular-nums">
                        {report.htmlSizeKb} KB
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-wider text-white/50">
                        HTML
                      </div>
                    </div>
                  </div>
                </div>

                {/* Four Category Dials */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Performance", score: report.scores.performance },
                    { label: "SEO & GEO", score: report.scores.seo },
                    {
                      label: "Accessibility",
                      score: report.scores.accessibility,
                    },
                    { label: "Security", score: report.scores.security },
                  ].map((cat) => (
                    <div
                      key={cat.label}
                      className="p-4 rounded-2xl bg-white text-[#141312] flex flex-col items-center"
                    >
                      <ScoreDial label={cat.label} score={cat.score} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed Diagnostics List + Remediation CTA Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-[#141312]">
                    Technical Findings ({filteredChecks.length})
                  </h3>

                  <div className="inline-flex rounded-full bg-white border border-[#dfd9ce] p-1 self-start">
                    {(
                      [
                        { id: "all", label: `All (${report.checks.length})` },
                        { id: "issues", label: `Issues (${issueCount})` },
                        {
                          id: "pass",
                          label: `Passed (${report.checks.length - issueCount})`,
                        },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFilter(tab.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          filter === tab.id
                            ? "bg-[#141312] text-white"
                            : "text-[#52504c] hover:text-[#141312]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredChecks.map((check) => {
                    const StatusIcon =
                      check.status === "pass"
                        ? CheckCircle2
                        : check.status === "warn"
                        ? AlertTriangle
                        : XCircle;
                    const iconTone =
                      check.status === "pass"
                        ? "text-emerald-600"
                        : check.status === "warn"
                        ? "text-amber-600"
                        : "text-[#c81e1e]";
                    const badgeTone =
                      check.status === "pass"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : check.status === "warn"
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-rose-50 text-[#c81e1e] border-rose-200";

                    return (
                      <div
                        key={check.id}
                        className="p-5 rounded-2xl bg-white border border-[#dfd9ce] flex items-start gap-4"
                      >
                        <StatusIcon
                          className={`w-5 h-5 shrink-0 mt-0.5 ${iconTone}`}
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#141312]">
                              {check.label}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[9px] uppercase tracking-wider text-[#78746d]">
                                {check.category}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded border font-mono text-[9px] uppercase font-semibold ${badgeTone}`}
                              >
                                {check.status}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                            {check.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Remediation Sidebar */}
              <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                <div className="p-6 rounded-3xl bg-white border border-[#dfd9ce] space-y-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                    Document Telemetry
                  </div>
                  <dl className="space-y-2.5 text-xs">
                    <div className="flex justify-between gap-2 py-1.5 border-b border-[#f0eee9]">
                      <dt className="text-[#78746d]">Primary H1 Tags</dt>
                      <dd className="font-mono font-semibold text-[#141312]">
                        {report.summary.h1Count}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2 py-1.5 border-b border-[#f0eee9]">
                      <dt className="text-[#78746d]">Images With Alt Text</dt>
                      <dd className="font-mono font-semibold text-[#141312]">
                        {report.summary.imgWithAlt} / {report.summary.imgTotal}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2 py-1.5 border-b border-[#f0eee9]">
                      <dt className="text-[#78746d]">JSON-LD Schema</dt>
                      <dd className="font-mono font-semibold text-[#141312]">
                        {report.summary.hasJsonLd ? "Detected" : "Missing"}
                      </dd>
                    </div>
                  </dl>
                  <p className="text-[11px] text-[#78746d] leading-relaxed">
                    This grader performs a live server-side HTTP & HTML
                    inspection. For full mobile rendering traces, Core Web
                    Vitals, and conversion teardowns, request a founder review.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-[#121110] text-white space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Fix These Gaps</span>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug">
                    Want us to rebuild or optimize this architecture?
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    Send this live audit directly to our engineers—we'll
                    reply with concrete fixes and a clear rebuild vs. tune-up
                    recommendation.
                  </p>
                  <div className="space-y-2.5 pt-1">
                    <a
                      href={whatsappRemediationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Report On WhatsApp</span>
                    </a>
                    <Link
                      href="/estimator"
                      className="w-full py-3 px-4 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#121110] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Estimate Upgrade Scope</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}