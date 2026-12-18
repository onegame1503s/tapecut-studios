// src/app/book/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Download,
  Globe,
  Mail,
  MessageCircle,
  Video,
} from "lucide-react";
import { AGENCY_CONTACT, buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const CALL_TOPICS = [
  {
    id: "new-flagship",
    title: "New Flagship Website or Booking Engine",
    duration: "20 Mins",
    detail: "Discuss design direction, conversion goals, timeline & fixed milestone quote.",
  },
  {
    id: "fullstack-portal",
    title: "Custom Full-Stack App / Resident or Client Portal",
    duration: "25 Mins",
    detail: "Walk through database workflows, role-based access, auth & integrations.",
  },
  {
    id: "legacy-migration",
    title: "Legacy WordPress / PHP Migration & Audit",
    duration: "20 Mins",
    detail: "Review speed/security bottlenecks and a zero-downtime migration plan.",
  },
  {
    id: "live-demo-walkthrough",
    title: "Live Walkthrough of Industry Prototypes",
    duration: "15 Mins",
    detail: "Guided tour of our Hotel PMS, Pharmacy Ledger, or custom demo builds.",
  },
] as const;

const TIME_WINDOWS = [
  {
    id: "morning-ist",
    ist: "11:00 AM – 12:30 PM IST",
    overlap: "Best for India, Singapore & Australia",
    startHourUtc: 5,
    startMinUtc: 30,
  },
  {
    id: "afternoon-ist",
    ist: "03:00 PM – 05:00 PM IST",
    overlap: "Live overlap with Dubai (GST) & London (GMT)",
    startHourUtc: 9,
    startMinUtc: 30,
  },
  {
    id: "evening-ist",
    ist: "06:30 PM – 08:30 PM IST",
    overlap: "Live overlap with UK Afternoon & US East Coast Morning",
    startHourUtc: 13,
    startMinUtc: 0,
  },
] as const;

function getUpcomingWeekdays(count = 6): {
  iso: string;
  dayName: string;
  dateLabel: string;
  utcYear: number;
  utcMonth: number;
  utcDay: number;
}[] {
  const days: {
    iso: string;
    dayName: string;
    dateLabel: string;
    utcYear: number;
    utcMonth: number;
    utcDay: number;
  }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0) {
      // Exclude Sunday
      const dayName = cursor.toLocaleDateString("en-US", { weekday: "short" });
      const dateLabel = cursor.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      const iso = cursor.toISOString().slice(0, 10);
      days.push({
        iso,
        dayName,
        dateLabel,
        utcYear: cursor.getUTCFullYear(),
        utcMonth: cursor.getUTCMonth() + 1,
        utcDay: cursor.getUTCDate(),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export default function BookDiscoveryCallPage() {
  const upcomingDays = useMemo(() => getUpcomingWeekdays(6), []);

  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    CALL_TOPICS[0].id
  );
  const [selectedDayIso, setSelectedDayIso] = useState<string>(
    upcomingDays[0]?.iso || ""
  );
  const [selectedWindowId, setSelectedWindowId] = useState<string>(
    TIME_WINDOWS[1].id
  );
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [siteUrl, setSiteUrl] = useState("");
  const [icsSaved, setIcsSaved] = useState(false);

  const activeTopic =
    CALL_TOPICS.find((t) => t.id === selectedTopicId) || CALL_TOPICS[0];
  const activeDay =
    upcomingDays.find((d) => d.iso === selectedDayIso) || upcomingDays[0];
  const activeWindow =
    TIME_WINDOWS.find((w) => w.id === selectedWindowId) || TIME_WINDOWS[1];

  const bookingSummary = useMemo(() => {
    return [
      "Hi Tapecut Studios, I'd like to lock in a discovery call:",
      `• Session Topic: ${activeTopic.title} (${activeTopic.duration})`,
      `• Preferred Date: ${activeDay.dayName}, ${activeDay.dateLabel} (${activeDay.iso})`,
      `• Time Window: ${activeWindow.ist}`,
      guestName.trim() ? `• Name: ${guestName.trim()}` : null,
      guestEmail.trim() ? `• Email for Meet Link: ${guestEmail.trim()}` : null,
      siteUrl.trim() ? `• Website / Reference URL: ${siteUrl.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }, [activeTopic, activeDay, activeWindow, guestName, guestEmail, siteUrl]);

  const handleDownloadIcs = () => {
    const pad = (n: number) => String(n).padStart(2, "0");
    const dtStart = `${activeDay.utcYear}${pad(activeDay.utcMonth)}${pad(
      activeDay.utcDay
    )}T${pad(activeWindow.startHourUtc)}${pad(activeWindow.startMinUtc)}00Z`;
    const endHour = activeWindow.startHourUtc + 1;
    const dtEnd = `${activeDay.utcYear}${pad(activeDay.utcMonth)}${pad(
      activeDay.utcDay
    )}T${pad(endHour)}${pad(activeWindow.startMinUtc)}00Z`;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Tapecut Studios//Discovery Call//EN",
      "BEGIN:VEVENT",
      `UID:call-${activeDay.iso}-${activeWindow.id}@tapecut.info`,
      `DTSTAMP:${dtStart}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:Tapecut Studios — ${activeTopic.title}`,
      `DESCRIPTION:${activeTopic.detail} (Confirmed via WhatsApp / Email with Tapecut New Delhi desk)`,
      "LOCATION:Google Meet / Video Call",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tapecut-discovery-${activeDay.iso}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setIcsSaved(true);
    window.setTimeout(() => setIcsSaved(false), 2200);
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-24">
      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 border-b border-[#dfd9ce]">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            <Video className="w-3.5 h-3.5" />
            <span>Direct Architecture Call // Zero Sales Pitch</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            Book a 20-minute{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              engineering session.
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Pick a topic, preferred date, and time window below. You&apos;ll
            speak directly with our New Delhi systems and strategy leads—never a
            cold-calling script reader.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. SCHEDULER LEFT + CONFIRMATION CARD RIGHT                       */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-10">
          {/* Step 1: Topic */}
          <div className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141312]">
              <span className="font-mono text-xs text-[#c81e1e] mr-2.5">
                01
              </span>
              Choose session focus
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CALL_TOPICS.map((topic) => {
                const active = selectedTopicId === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`p-5 rounded-2xl text-left border transition-colors cursor-pointer space-y-2 ${
                      active
                        ? "bg-[#141312] border-[#141312] text-white"
                        : "bg-white border-[#dfd9ce] hover:border-[#141312] text-[#141312]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#c81e1e] font-semibold">
                        {topic.duration}
                      </span>
                      {active && <Check className="w-4 h-4 text-[#ef4444]" />}
                    </div>
                    <div className="font-display text-base font-bold leading-snug">
                      {topic.title}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        active ? "text-white/65" : "text-[#52504c]"
                      }`}
                    >
                      {topic.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Date & Time Window */}
          <div className="space-y-4 pt-6 border-t border-[#dfd9ce]">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141312]">
              <span className="font-mono text-xs text-[#c81e1e] mr-2.5">
                02
              </span>
              Select day &amp; time window
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {upcomingDays.map((day) => {
                const active = selectedDayIso === day.iso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setSelectedDayIso(day.iso)}
                    className={`p-3 rounded-2xl border text-center transition-colors cursor-pointer ${
                      active
                        ? "bg-[#141312] border-[#141312] text-white"
                        : "bg-white border-[#dfd9ce] hover:border-[#141312] text-[#141312]"
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] uppercase ${
                        active ? "text-[#ef4444]" : "text-[#78746d]"
                      }`}
                    >
                      {day.dayName}
                    </div>
                    <div className="font-display text-sm font-bold mt-0.5">
                      {day.dateLabel}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 pt-2">
              {TIME_WINDOWS.map((win) => {
                const active = selectedWindowId === win.id;
                return (
                  <button
                    key={win.id}
                    type="button"
                    onClick={() => setSelectedWindowId(win.id)}
                    className={`w-full p-4 rounded-2xl border text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#141312] border-[#141312] text-white"
                        : "bg-white border-[#dfd9ce] hover:border-[#141312] text-[#141312]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Clock
                        className={`w-4 h-4 ${
                          active ? "text-[#ef4444]" : "text-[#c81e1e]"
                        }`}
                      />
                      <span className="font-mono text-xs sm:text-sm font-bold">
                        {win.ist}
                      </span>
                    </div>
                    <span
                      className={`text-xs ${
                        active ? "text-white/65" : "text-[#78746d]"
                      }`}
                    >
                      {win.overlap}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Optional Context */}
          <div className="space-y-4 pt-6 border-t border-[#dfd9ce]">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141312]">
              <span className="font-mono text-xs text-[#c81e1e] mr-2.5">
                03
              </span>
              Your details (for Google Meet invite)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your name"
                className="px-4 py-3 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
              />
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="Email for calendar link"
                className="px-4 py-3 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
              />
            </div>

            <input
              type="text"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              placeholder="Current website URL or brief topic (optional)"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#dfd9ce] focus:border-[#141312] text-sm text-[#141312] focus:outline-none"
            />
          </div>
        </div>

        {/* Right Confirmation Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-[#121110] text-white p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444]">
                Session Summary
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/65">
                <Globe className="w-3.5 h-3.5" />
                IST (UTC+5:30)
              </span>
            </div>

            <div className="space-y-3">
              <div className="font-display text-2xl font-bold leading-snug">
                {activeTopic.title}
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <Calendar className="w-4 h-4 text-[#ef4444]" />
                  <span>
                    {activeDay.dayName}, {activeDay.dateLabel} ({activeDay.iso})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-white/75">
                  <Clock className="w-4 h-4 text-[#ef4444]" />
                  <span>{activeWindow.ist}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={buildAgencyWhatsAppUrl(bookingSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-5 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Slot On WhatsApp</span>
              </a>

              <a
                href={`mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(
                  `Discovery Call Request: ${activeDay.iso} — ${activeTopic.title}`
                )}&body=${encodeURIComponent(bookingSummary)}`}
                className="w-full py-3.5 px-5 rounded-full bg-white hover:bg-[#ebe7df] text-[#121110] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Request Google Meet Via Email</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="w-full py-3 px-4 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {icsSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Calendar Placeholder Saved (.ics)</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Calendar Placeholder (.ics)</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
              <span>Prefer async written scope?</span>
              <Link
                href="/contact"
                className="text-white hover:text-[#ef4444] font-semibold inline-flex items-center gap-1"
              >
                <span>Brief Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}