// src/app/legal/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { LEGAL_SECTIONS } from "@/data/company";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

export const metadata: Metadata = {
  title: "Legal, Privacy & Security Standards",
  description:
    "Tapecut Studios Privacy Policy, Terms of Service, Cookie Preferences, WCAG Accessibility Statement, and NDA/Security posture.",
};

export default function LegalAndSecurityPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#dfd9ce] space-y-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Governance, Privacy & Security</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Clear terms &{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              data stewardship.
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Plain-language documentation covering how we handle prospect data,
            prototype disclaimers, browser storage, accessibility, and mutual
            NDAs.
          </p>
        </div>

        {/* Section Jump Pills */}
        <div className="flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1">
          {LEGAL_SECTIONS.map((sec, idx) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-4 py-2 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-xs font-semibold text-[#141312] hover:text-white whitespace-nowrap inline-flex items-center gap-2 transition-colors"
            >
              <span className="font-mono text-[10px] text-[#c81e1e]">
                0{idx + 1}
              </span>
              <span>{sec.title}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. LEGAL SECTIONS                                                 */}
      {/* ================================================================= */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#d6d0c4]">
        {LEGAL_SECTIONS.map((sec, idx) => (
          <section
            key={sec.id}
            id={sec.id}
            className="py-12 sm:py-16 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-4 space-y-1.5">
              <div className="font-mono text-xs font-bold text-[#c81e1e]">
                0{idx + 1}
              </div>
              <h2 className="font-display text-2xl font-bold text-[#141312]">
                {sec.title}
              </h2>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d]">
                Updated: {sec.updated}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-[#52504c] leading-relaxed">
              {sec.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* ================================================================= */}
      {/* 3. NDA & PRIVACY REQUEST CONTACT                                  */}
      {/* ================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444]">
              Mutual NDAs & Data Requests
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              Need a signed NDA prior to sharing your RFP or product specs?
            </h3>
            <p className="text-xs text-white/65">
              Reach our New Delhi studio desk directly at{" "}
              <span className="text-white font-mono">{AGENCY_CONTACT.email}</span>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`mailto:${AGENCY_CONTACT.email}?subject=Mutual%20NDA%20%2F%20Legal%20Inquiry`}
              className="px-5 py-3.5 rounded-full bg-white hover:bg-[#ebe7df] text-[#121110] text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Desk</span>
            </a>
            <Link
              href="/contact"
              className="px-5 py-3.5 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Contact Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}