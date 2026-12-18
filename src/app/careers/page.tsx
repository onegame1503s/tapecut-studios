// src/app/careers/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import {
  CAREER_BENEFITS,
  CAREER_ROLES,
  CareerRole,
  HIRING_PROCESS,
} from "@/data/company";
import { AGENCY_CONTACT, buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const DEPARTMENTS: ("All" | CareerRole["department"])[] = [
  "All",
  "Engineering",
  "Design",
  "Growth & Sales",
  "Academy",
];

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<
    "All" | CareerRole["department"]
  >("All");
  const [applyingRole, setApplyingRole] = useState<CareerRole | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantCity, setApplicantCity] = useState("");
  const [liveLinks, setLiveLinks] = useState("");
  const [shortNote, setShortNote] = useState("");

  const filteredRoles = useMemo(() => {
    if (selectedDept === "All") return CAREER_ROLES;
    return CAREER_ROLES.filter((role) => role.department === selectedDept);
  }, [selectedDept]);

  const buildApplicationMessage = (role: CareerRole) => {
    return [
      `Hi Tapecut Studios, I'd like to apply for: ${role.title} (${role.department})`,
      applicantName.trim() ? `• Name: ${applicantName.trim()}` : null,
      applicantCity.trim() ? `• Location: ${applicantCity.trim()}` : null,
      liveLinks.trim() ? `• Live Work / Portfolio: ${liveLinks.trim()}` : null,
      shortNote.trim() ? `• Note: ${shortNote.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const openApplyModal = (role: CareerRole) => {
    setApplyingRole(role);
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
              <Briefcase className="w-3.5 h-3.5" />
              <span>Careers & Engineering Fellowship</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Build real systems,{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                skip the fluff.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              We judge craft by live URLs and clear thinking—not buzzword-stuffed
              CVs. Join one of our New Delhi or remote engineering, design, and
              growth pods, or apply for the 12-week Tapecut Academy Fellowship.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <a
              href="#open-roles"
              className="px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>View Open Roles ({CAREER_ROLES.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/about/culture"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d] hover:text-[#141312] text-center lg:text-right"
            >
              How Our Sprints Run →
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. STUDIO BENEFITS STRIP                                          */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#dfd9ce] space-y-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
          01 // Why Builders Join Tapecut
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAREER_BENEFITS.map((benefit, idx) => (
            <div
              key={benefit}
              className="p-5 rounded-2xl bg-white border border-[#dfd9ce] flex items-start gap-3"
            >
              <span className="font-mono text-xs font-bold text-[#c81e1e] shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#141312] leading-relaxed">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. FILTERABLE OPEN ROLES & ACADEMY FELLOWSHIP                     */}
      {/* ================================================================= */}
      <section
        id="open-roles"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] space-y-8 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              02 // Open Positions
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
              Active studio & academy tracks.
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto tc-no-scrollbar pb-1 md:pb-0">
            {DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141312] text-white"
                      : "bg-white border border-[#dfd9ce] text-[#52504c] hover:text-[#141312]"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          {filteredRoles.map((role) => {
            const isAcademy = role.department === "Academy";
            return (
              <article
                key={role.id}
                id={isAcademy ? "academy" : undefined}
                className={`p-6 sm:p-8 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-start ${
                  isAcademy
                    ? "bg-[#121110] text-white border-white/10"
                    : "bg-white text-[#141312] border-[#dfd9ce]"
                }`}
              >
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[9px] uppercase tracking-[0.18em] font-semibold ${
                        isAcademy
                          ? "bg-[#c81e1e] text-white"
                          : "bg-[#f5f3ee] border border-[#dfd9ce] text-[#c81e1e]"
                      }`}
                    >
                      {isAcademy && <GraduationCap className="w-3 h-3" />}
                      <span>{role.department}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                    {role.title}
                  </h3>

                  <div
                    className={`flex items-center gap-1.5 font-mono text-[11px] ${
                      isAcademy ? "text-white/60" : "text-[#78746d]"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#c81e1e] shrink-0" />
                    <span>{role.location}</span>
                  </div>

                  <div
                    className={`text-xs font-medium ${
                      isAcademy ? "text-white/75" : "text-[#52504c]"
                    }`}
                  >
                    {role.type}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isAcademy ? "text-white/75" : "text-[#52504c]"
                    }`}
                  >
                    {role.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {role.requirements.map((req) => (
                      <li
                        key={req}
                        className={`flex items-start gap-2 text-xs ${
                          isAcademy ? "text-white/85" : "text-[#141312]"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 text-[#c81e1e] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end items-center">
                  <button
                    type="button"
                    onClick={() => openApplyModal(role)}
                    className={`w-full lg:w-auto px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isAcademy
                        ? "bg-white hover:bg-[#c81e1e] text-[#121110] hover:text-white"
                        : "bg-[#141312] hover:bg-[#c81e1e] text-white"
                    }`}
                  >
                    <span>Share Live Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. FOUR-STEP HIRING PROCESS                                       */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-8">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>03 // Evaluation Process</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
            Fast, respectful, and focused on real craft.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIRING_PROCESS.map((stage) => (
            <div
              key={stage.step}
              className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#c81e1e] font-bold">{stage.step}</span>
                <span className="text-[#78746d]">{stage.duration}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#141312]">
                {stage.title}
              </h3>
              <p className="text-xs text-[#52504c] leading-relaxed">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* QUICK APPLY MODAL (LIVE URLS FIRST, ZERO CV BLOAT)                */}
      {/* ================================================================= */}
      {applyingRole && (
        <div
          onClick={() => setApplyingRole(null)}
          className="fixed inset-0 z-[95] bg-[#121110]/85 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Apply for ${applyingRole.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#f5f3ee] border border-[#dfd9ce] overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 bg-white border-b border-[#dfd9ce] flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#c81e1e] font-semibold">
                  {applyingRole.department} Track
                </div>
                <h3 className="font-display text-lg font-bold text-[#141312]">
                  {applyingRole.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                aria-label="Close application modal"
                className="p-2 rounded-full hover:bg-[#f5f3ee] text-[#141312] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] focus:outline-none"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
                    City / Time Zone
                  </span>
                  <input
                    type="text"
                    value={applicantCity}
                    onChange={(e) => setApplicantCity(e.target.value)}
                    placeholder="e.g. New Delhi / Remote"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] focus:outline-none"
                  />
                </label>
              </div>

              <label className="space-y-1.5 block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
                  Live Project URLs, Portfolio or Figma Links
                </span>
                <input
                  type="text"
                  value={liveLinks}
                  onChange={(e) => setLiveLinks(e.target.value)}
                  placeholder="https://your-shipped-site.com, https://figma.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#52504c]">
                  What Did You Build That You're Most Proud Of?
                </span>
                <textarea
                  rows={3}
                  value={shortNote}
                  onChange={(e) => setShortNote(e.target.value)}
                  placeholder="2–3 sentences on a real system, interface, or pipeline you built..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-xs text-[#141312] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <a
                  href={buildAgencyWhatsAppUrl(
                    buildApplicationMessage(applyingRole)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-4 rounded-full bg-[#c81e1e] hover:bg-[#141312] text-white text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Via WhatsApp</span>
                </a>

                <a
                  href={`mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(
                    `Application: ${applyingRole.title}`
                  )}&body=${encodeURIComponent(
                    buildApplicationMessage(applyingRole)
                  )}`}
                  className="py-3.5 px-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}