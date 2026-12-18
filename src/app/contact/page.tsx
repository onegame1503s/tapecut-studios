// src/app/contact/page.tsx
"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calculator,
  Calendar,
  Check,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { AGENCY_CONTACT, buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const PROJECT_TRACKS = [
  "Flagship Brand Website",
  "Direct Booking / Hospitality PMS",
  "Healthcare / Pharmacy Portal",
  "Custom Full-Stack Web App / SaaS",
  "Legacy Redesign & Next.js Migration",
  "AI Workflow / Automation",
] as const;

const BUDGET_BRACKETS = [
  "₹25,000 – ₹45,000 ($500 – $950)",
  "₹45,000 – ₹75,000 ($950 – $1,600)",
  "₹75,000 – ₹1,00,000+ ($1,600 – $2,500+)",
  "Need Scope Estimate First",
] as const;

const TARGET_TIMELINES = [
  "ASAP (2 – 3 Weeks)",
  "Standard (4 – 6 Weeks)",
  "Flexible / Phased Rollout",
] as const;

function ContactFormInner() {
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<string>(PROJECT_TRACKS[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(
    BUDGET_BRACKETS[1]
  );
  const [selectedTimeline, setSelectedTimeline] = useState<string>(
    TARGET_TIMELINES[1]
  );
  const [requireNda, setRequireNda] = useState(false);
  const [projectNotes, setProjectNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  // Hydrate pre-filled scope & budget range when arriving from /estimator
  useEffect(() => {
    const scopeParam = searchParams.get("scope");
    const rangeParam = searchParams.get("range");
    if (scopeParam) {
      setSelectedTrack(scopeParam);
    }
    if (rangeParam) {
      setSelectedBudget(`Estimator Range: ${rangeParam}`);
    }
  }, [searchParams]);

  const budgetOptions = useMemo(() => {
    const rangeParam = searchParams.get("range");
    if (rangeParam) {
      return [`Estimator Range: ${rangeParam}`, ...BUDGET_BRACKETS];
    }
    return [...BUDGET_BRACKETS];
  }, [searchParams]);

  const trackOptions = useMemo(() => {
    const scopeParam = searchParams.get("scope");
    if (
      scopeParam &&
      !PROJECT_TRACKS.includes(scopeParam as (typeof PROJECT_TRACKS)[number])
    ) {
      return [scopeParam, ...PROJECT_TRACKS];
    }
    return [...PROJECT_TRACKS];
  }, [searchParams]);

  const formattedBrief = useMemo(() => {
    return [
      "Hi Tapecut Studios, here is a new project brief:",
      fullName.trim() ? `• Contact: ${fullName.trim()}` : null,
      company.trim() ? `• Business / Brand: ${company.trim()}` : null,
      email.trim() ? `• Email: ${email.trim()}` : null,
      phone.trim() ? `• Phone / WhatsApp: ${phone.trim()}` : null,
      currentUrl.trim() ? `• Current Website: ${currentUrl.trim()}` : null,
      `• Project Track: ${selectedTrack}`,
      `• Indicative Budget: ${selectedBudget}`,
      `• Target Timeline: ${selectedTimeline}`,
      `• Mutual NDA Required: ${requireNda ? "Yes — send NDA first" : "Standard confidentiality"}`,
      projectNotes.trim() ? `• Project Goals & Notes:\n${projectNotes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    fullName,
    company,
    email,
    phone,
    currentUrl,
    selectedTrack,
    selectedBudget,
    selectedTimeline,
    requireNda,
    projectNotes,
  ]);

  const whatsappDispatchUrl = buildAgencyWhatsAppUrl(formattedBrief);

  const emailDispatchUrl = `mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(
    `Project Brief: ${selectedTrack}${company.trim() ? ` — ${company.trim()}` : ""}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* ================================================================= */}
      {/* LEFT: INTERACTIVE PROJECT BRIEF BUILDER                           */}
      {/* ================================================================= */}
      <div className="lg:col-span-7 rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-9 space-y-8">
        <div className="space-y-1.5 border-b border-[#ebe7df] pb-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            01 // Structured Project Brief
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
            Tell us what you&apos;re building.
          </h2>
          <p className="text-xs sm:text-sm text-[#52504c]">
            Fill in the details below and dispatch directly to our engineering
            and strategy desk on WhatsApp or email.
          </p>
        </div>

        {/* Contact & Business Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
              Your Name *
            </span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rohan Sharma"
              className="w-full px-4 py-3 rounded-xl bg-[#f5f3ee]/60 border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
              Company / Property Name
            </span>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Grand Heritage Stay"
              className="w-full px-4 py-3 rounded-xl bg-[#f5f3ee]/60 border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
              Work Email *
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-xl bg-[#f5f3ee]/60 border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
              Phone / WhatsApp Number
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full px-4 py-3 rounded-xl bg-[#f5f3ee]/60 border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
            />
          </label>
        </div>

        <label className="space-y-1.5 block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
            Current Website URL (Optional)
          </span>
          <input
            type="text"
            value={currentUrl}
            onChange={(e) => setCurrentUrl(e.target.value)}
            placeholder="https://yourcurrentsite.com (if redesigning or migrating)"
            className="w-full px-4 py-3 rounded-xl bg-[#f5f3ee]/60 border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
          />
        </label>

        {/* Project Track Chips */}
        <div className="space-y-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
            Primary Build Track
          </div>
          <div className="flex flex-wrap gap-2">
            {trackOptions.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141312] text-white"
                      : "bg-[#f5f3ee] border border-[#dfd9ce] text-[#52504c] hover:text-[#141312]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget Bracket */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
              Indicative Budget Range
            </span>
            <Link
              href="/estimator"
              className="font-mono text-[10px] uppercase tracking-wider text-[#c81e1e] hover:underline"
            >
              Calculate Exact Scope →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {budgetOptions.map((budget) => {
              const active = selectedBudget === budget;
              return (
                <button
                  key={budget}
                  type="button"
                  onClick={() => setSelectedBudget(budget)}
                  className={`p-3.5 rounded-xl text-left text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141312] border-[#141312] text-white"
                      : "bg-[#f5f3ee]/60 border-[#dfd9ce] text-[#141312] hover:border-[#141312]"
                  }`}
                >
                  {budget}
                </button>
              );
            })}
          </div>
        </div>

        {/* Target Timeline */}
        <div className="space-y-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
            Target Launch Window
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {TARGET_TIMELINES.map((tl) => {
              const active = selectedTimeline === tl;
              return (
                <button
                  key={tl}
                  type="button"
                  onClick={() => setSelectedTimeline(tl)}
                  className={`p-3 rounded-xl text-center text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#c81e1e] border-[#c81e1e] text-white"
                      : "bg-[#f5f3ee]/60 border-[#dfd9ce] text-[#141312] hover:border-[#141312]"
                  }`}
                >
                  {tl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Goals / Requirements */}
        <label className="space-y-1.5 block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
            Key Features, Integrations or Pain Points
          </span>
          <textarea
            rows={4}
            value={projectNotes}
            onChange={(e) => setProjectNotes(e.target.value)}
            placeholder="Describe what you need—e.g. direct room booking with owner rate control, customer portal, payment gateway, or replacing an outdated site..."
            className="w-full px-4 py-3 rounded-xl bg-[#f5f3ee]/60 border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
          />
        </label>

        {/* Mutual NDA Toggle */}
        <button
          type="button"
          onClick={() => setRequireNda((v) => !v)}
          className="w-full p-4 rounded-2xl bg-[#f5f3ee] border border-[#dfd9ce] flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#c81e1e] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-[#141312]">
                Request Mutual NDA Before Detailed RFP Sharing
              </div>
              <div className="text-[11px] text-[#52504c]">
                We will send a countersigned mutual non-disclosure agreement
                prior to reviewing internal specs.
              </div>
            </div>
          </div>
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
              requireNda
                ? "bg-[#c81e1e] text-white"
                : "bg-white border border-[#c9c2b5]"
            }`}
          >
            {requireNda && <Check className="w-3.5 h-3.5" />}
          </span>
        </button>

        {/* Primary Dispatch Buttons */}
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappDispatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSubmittedNotice(true)}
              className="py-4 px-5 rounded-full bg-[#c81e1e] hover:bg-[#141312] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Brief On WhatsApp</span>
            </a>

            <a
              href={emailDispatchUrl}
              onClick={() => setSubmittedNotice(true)}
              className="py-4 px-5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Send Brief Via Email</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="w-full py-3 px-4 rounded-full bg-[#f5f3ee] hover:bg-[#ebe7df] border border-[#dfd9ce] text-[#141312] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Formatted Brief Copied To Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Formatted Brief Text</span>
              </>
            )}
          </button>

          {submittedNotice && (
            <p className="text-xs text-emerald-700 font-medium text-center pt-1">
              Your structured brief has been prepared in your messaging/email
              client. Our New Delhi desk typically replies within a few business
              hours.
            </p>
          )}
        </div>
      </div>

      {/* ================================================================= */}
      {/* RIGHT: DIRECT STUDIO DESK & LIVE BRIEF PREVIEW                    */}
      {/* ================================================================= */}
      <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
        <div className="rounded-3xl bg-[#121110] text-white p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
              Direct Studio Desk
            </div>
            <h3 className="font-display text-2xl font-bold">
              Speak directly with the engineering &amp; strategy team.
            </h3>
            <p className="text-xs text-white/65 leading-relaxed">
              No sales middlemen. Reach our New Delhi headquarters directly by
              phone, WhatsApp, or email.
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-white/10 text-xs sm:text-sm">
            <a
              href={AGENCY_CONTACT.phoneHref}
              className="p-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 text-white font-semibold">
                <Phone className="w-4 h-4 text-[#ef4444]" />
                {AGENCY_CONTACT.phoneDisplay}
              </span>
              <span className="font-mono text-[10px] text-white/45">CALL</span>
            </a>

            <a
              href={`mailto:${AGENCY_CONTACT.email}`}
              className="p-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 text-white font-semibold truncate">
                <Mail className="w-4 h-4 text-[#ef4444] shrink-0" />
                <span className="truncate">{AGENCY_CONTACT.email}</span>
              </span>
              <span className="font-mono text-[10px] text-white/45 shrink-0">
                EMAIL
              </span>
            </a>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2.5 text-white/80">
                <Globe className="w-4 h-4 text-[#ef4444]" />
                New Delhi, India (IST / UTC+5:30)
              </span>
              <span className="font-mono text-[10px] text-emerald-400">
                ACTIVE
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-2.5">
            <Link
              href="/book"
              className="py-3 px-4 rounded-full bg-white hover:bg-[#ebe7df] text-[#121110] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-[#c81e1e]" />
              <span>Book 20m Call</span>
            </Link>
            <Link
              href="/estimator"
              className="py-3 px-4 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-[#ef4444]" />
              <span>Estimator</span>
            </Link>
          </div>
        </div>

        {/* Live Outgoing Payload Preview */}
        <div className="rounded-3xl bg-white border border-[#dfd9ce] p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
              Live Brief Payload Preview
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#c81e1e]" />
          </div>
          <pre className="whitespace-pre-wrap font-mono text-[11px] text-[#52504c] bg-[#f5f3ee] p-4 rounded-2xl border border-[#ebe7df] leading-relaxed">
            {formattedBrief}
          </pre>
        </div>
      </aside>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 border-b border-[#dfd9ce]">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <span className="w-6 h-[1.5px] bg-[#c81e1e]" />
            <span>Start A Project // New Delhi &amp; Worldwide</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Scope your next{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              flagship build.
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Share your requirements below—we&apos;ll review your current setup,
            recommend a clean architecture, and reply with fixed milestone
            pricing and timeline options.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <Suspense
          fallback={
            <div className="p-12 rounded-3xl bg-white border border-[#dfd9ce] text-center font-mono text-xs text-[#78746d]">
              Loading project configurator...
            </div>
          }
        >
          <ContactFormInner />
        </Suspense>
      </section>
    </div>
  );
}