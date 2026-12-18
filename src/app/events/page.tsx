// src/app/events/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Download,
  MessageCircle,
  Video,
} from "lucide-react";
import { UPCOMING_EVENTS } from "@/data/company";
import { buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

function downloadSessionIcs(event: (typeof UPCOMING_EVENTS)[number]) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tapecut Studios//Technical Briefings//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@tapecut.info`,
    "DTSTAMP:20261215T090000Z",
    "DTSTART:20270122T113000Z",
    "DTEND:20270122T123000Z",
    `SUMMARY:${event.title} — Tapecut Studios`,
    `DESCRIPTION:${event.summary} (Hosted by ${event.speaker})`,
    "LOCATION:Online Briefing (Link sent upon RSVP)",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tapecut-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function StudioEventsPage() {
  const [savedEventId, setSavedEventId] = useState<string | null>(null);

  const handleSaveCalendar = (event: (typeof UPCOMING_EVENTS)[number]) => {
    downloadSessionIcs(event);
    setSavedEventId(event.id);
    window.setTimeout(() => setSavedEventId(null), 2200);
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
              <Video className="w-3.5 h-3.5" />
              <span>Technical Briefings &amp; Live Teardowns</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Engineering sessions{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                built for builders.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Practical online architecture sessions covering legacy PHP/plugin
              migrations, WCAG 2.2 accessibility remediation, and mobile-first
              conversion teardowns—zero sales pitches.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/insights"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Read Engineering Journal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. SCHEDULED SESSIONS                                             */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
        {UPCOMING_EVENTS.map((evt, idx) => {
          const rsvpUrl = buildAgencyWhatsAppUrl(
            `Hi Tapecut Studios, please reserve a seat for the session: "${evt.title}" (${evt.date}).`
          );
          const isSaved = savedEventId === evt.id;

          return (
            <article
              key={evt.id}
              className="p-7 sm:p-10 rounded-3xl bg-white border border-[#dfd9ce] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-3 space-y-2">
                <div className="font-mono text-xs font-bold text-[#c81e1e]">
                  SESSION 0{idx + 1}
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-[10px] uppercase tracking-[0.16em] text-[#141312] font-semibold">
                  {evt.type}
                </span>
                <div className="flex items-center gap-1.5 font-mono text-xs text-[#52504c] pt-1">
                  <Calendar className="w-3.5 h-3.5 text-[#c81e1e]" />
                  <span>{evt.date}</span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312] leading-snug">
                  {evt.title}
                </h2>
                <p className="text-sm text-[#52504c] leading-relaxed">
                  {evt.summary}
                </p>
                <div className="font-mono text-[11px] text-[#78746d]">
                  Hosted by: <span className="text-[#141312] font-semibold">{evt.speaker}</span>
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-2.5">
                <a
                  href={rsvpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Reserve Seat</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleSaveCalendar(evt)}
                  className="w-full py-3 px-5 rounded-full bg-[#f5f3ee] hover:bg-[#ebe7df] border border-[#dfd9ce] text-[#141312] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isSaved ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Saved (.ics)</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Add to Calendar</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* ================================================================= */}
      {/* 3. REQUEST A PRIVATE TEAM TEARDOWN                                */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
              Private Architecture Review
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold">
              Want a 1-on-1 teardown of your current website or portal?
            </h2>
            <p className="text-xs sm:text-sm text-white/65">
              Book a private 20-minute architecture session with our systems
              and interface leads.
            </p>
          </div>
          <Link
            href="/book"
            className="self-start md:self-auto px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-white text-white hover:text-[#121110] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Book Private Session</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}