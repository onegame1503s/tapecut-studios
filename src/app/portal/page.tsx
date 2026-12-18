// src/app/portal/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  FileCheck2,
  FolderGit2,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { TapecutMark } from "@/components/brand/TapecutLogo3D";
import {
  AGENCY_CONTACT,
  SALES_DEMO_SHOWCASE,
  buildAgencyWhatsAppUrl,
} from "@/lib/siteNavigation";

const WORKSPACE_MODULES = [
  {
    icon: ExternalLink,
    title: "Live Staging Preview URLs",
    detail:
      "Inspect every sprint build directly on your phone or desktop before approving milestone sign-off.",
  },
  {
    icon: FileCheck2,
    title: "Milestone & Invoice Ledger",
    detail:
      "Clear tracking for your 50% kickoff and 50% pre-launch milestones, written SOWs, and receipts.",
  },
  {
    icon: FolderGit2,
    title: "Code & Account Handover Vault",
    detail:
      "Centralized checklist for transferring repository ownership, domain DNS, database keys, and docs.",
  },
  {
    icon: ShieldCheck,
    title: "Mutual NDA & Security Specs",
    detail:
      "Access executed confidentiality agreements, environment architecture notes, and post-launch support logs.",
  },
] as const;

export default function ClientPortalPage() {
  const [partnerEmail, setPartnerEmail] = useState("");
  const [projectRef, setProjectRef] = useState("");
  const [requestSent, setRequestSent] = useState(false);

  const handleRequestAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerEmail.trim()) return;
    setRequestSent(true);
  };

  const otpRequestMessage = [
    "Hi Tapecut Studios, please send my active Client Workspace access link:",
    partnerEmail.trim() ? `• Registered Email: ${partnerEmail.trim()}` : null,
    projectRef.trim() ? `• Project / Domain: ${projectRef.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-24">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HEADER                                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#dfd9ce]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>Partner & Operations Gateway</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Client workspace &{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                live sandbox.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Active partners use passwordless email verification—no static
              passwords stored or shared—to access live staging builds, sprint
              milestones, and source-handover documentation.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href="https://tapecut.online"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>tapecut.online Console</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. PASSWORDLESS ACCESS CARD + WORKSPACE OVERVIEW                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#dfd9ce] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Passwordless Sign-In / Access Request */}
        <div className="lg:col-span-5 rounded-3xl bg-[#121110] text-white p-7 sm:p-9 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <TapecutMark size={32} variant="dark" />
              <div>
                <div className="font-display text-sm font-bold uppercase tracking-[0.16em]">
                  Tapecut Portal
                </div>
                <div className="font-mono text-[10px] text-white/45">
                  Passwordless OTP Verification
                </div>
              </div>
            </div>
            <KeyRound className="w-4 h-4 text-[#ef4444]" />
          </div>

          <form onSubmit={handleRequestAccess} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                Registered Partner Email *
              </span>
              <input
                type="email"
                required
                value={partnerEmail}
                onChange={(e) => {
                  setPartnerEmail(e.target.value);
                  setRequestSent(false);
                }}
                placeholder="you@yourcompany.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#ef4444] text-sm text-white placeholder:text-white/35 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                Project Name or Domain (Optional)
              </span>
              <input
                type="text"
                value={projectRef}
                onChange={(e) => setProjectRef(e.target.value)}
                placeholder="e.g. lakshyapgonlyforboys.co.in"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#ef4444] text-sm text-white placeholder:text-white/35 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full py-4 px-5 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Request Workspace Access Link</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {requestSent && (
            <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/15 space-y-3">
              <div className="flex items-start gap-2 text-xs text-emerald-300">
                <Check className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Workspace verification prepared for{" "}
                  <strong className="text-white">{partnerEmail}</strong>. For
                  immediate dispatch from our New Delhi desk, trigger via
                  WhatsApp or email below:
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={buildAgencyWhatsAppUrl(otpRequestMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-full bg-white text-[#121110] text-[11px] font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={`mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(
                    `Client Portal Access Request — ${partnerEmail}`
                  )}&body=${encodeURIComponent(otpRequestMessage)}`}
                  className="py-2.5 px-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Desk</span>
                </a>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
            <span>Not an active client yet?</span>
            <Link
              href="/contact"
              className="text-white hover:text-[#ef4444] font-semibold"
            >
              Start a Project →
            </Link>
          </div>
        </div>

        {/* Right: What Partners Inspect Inside Their Workspace */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              Included In Every Client Build
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Full visibility from Day 1 kickoff to repo transfer.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKSPACE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#f5f3ee] text-[#c81e1e] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141312]">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                    {mod.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. PUBLIC DEMO VAULT ACCESS (NO LOGIN NEEDED)                     */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>Open Sandbox // No Login Required</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Test our interactive vertical prototypes live.
            </h2>
          </div>
          <a
            href={AGENCY_CONTACT.salesDemosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-[#141312] hover:text-white font-mono text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Open Full Sandbox</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SALES_DEMO_SHOWCASE.map((demo) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-white border border-[#dfd9ce] hover:border-[#c81e1e] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#78746d]">
                    {demo.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#c81e1e]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                  {demo.title}
                </h3>
                <p className="text-xs text-[#52504c] leading-relaxed">
                  {demo.description}
                </p>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#141312] font-semibold">
                Launch Prototype →
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}