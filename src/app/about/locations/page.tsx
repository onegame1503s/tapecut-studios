// src/app/about/locations/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { STUDIO_LOCATIONS } from "@/data/company";
import { AGENCY_CONTACT, buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

export const metadata: Metadata = {
  title: "New Delhi HQ & Global Remote Delivery",
  description:
    "Tapecut Studios operates from New Delhi, India (IST / UTC+5:30), delivering custom web platforms across Delhi NCR, Pan-India, EMEA, and North America.",
};

const DELHI_NCR_CONTEXT = [
  {
    label: "Region",
    value: "National Capital Territory of Delhi (NCR)",
    note: "Home to one of India's largest corridors for technology startups, hospitality groups, healthcare institutions, and B2B commerce.",
  },
  {
    label: "Time Zone",
    value: "India Standard Time (UTC +05:30)",
    note: "Provides same-day afternoon overlap with London/Europe & UAE, plus morning sync windows for US East Coast teams.",
  },
  {
    label: "Delivery Mode",
    value: "Hybrid Delhi NCR + Global Remote",
    note: "Direct workshops in Delhi NCR paired with structured async previews on Vercel and Linear for worldwide partners.",
  },
] as const;

export default function AboutLocationsPage() {
  const whatsappUrl = buildAgencyWhatsAppUrl(
    "Hi Tapecut Studios, I'd like to schedule a meeting with your New Delhi team."
  );

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce] space-y-6">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to About</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Based In New Delhi • Delivering Worldwide</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Rooted in{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                New Delhi,
              </span>{" "}
              built for global time zones.
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Our primary engineering and design studio is based in New Delhi,
              India. We partner closely with businesses across Delhi NCR and
              operate clean remote delivery overlap for UK, UAE, European, and
              North American clients.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/book"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Schedule In Your Time Zone</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Neutral Delhi NCR Context Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {DELHI_NCR_CONTEXT.map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl bg-white border border-[#dfd9ce] space-y-1.5"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                {item.label}
              </div>
              <div className="font-display text-lg font-bold text-[#141312]">
                {item.value}
              </div>
              <p className="text-xs text-[#52504c] leading-relaxed">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. STUDIO BASE & GLOBAL COVERAGE DESKS                            */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
        {STUDIO_LOCATIONS.map((loc, idx) => {
          const isPrimary = idx === 0;
          return (
            <article
              key={loc.slug}
              className={`p-7 sm:p-10 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-8 ${
                isPrimary
                  ? "bg-[#121110] text-white border-white/10"
                  : "bg-white text-[#141312] border-[#dfd9ce]"
              }`}
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full font-mono text-[9px] uppercase tracking-[0.18em] font-semibold ${
                      isPrimary
                        ? "bg-[#c81e1e] text-white"
                        : "bg-[#f5f3ee] border border-[#dfd9ce] text-[#52504c]"
                    }`}
                  >
                    {loc.badge}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] ${
                      isPrimary ? "text-white/55" : "text-[#78746d]"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {loc.timeZone}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold">
                    {loc.city}
                  </h2>
                  <div
                    className={`text-sm font-medium mt-1 ${
                      isPrimary ? "text-white/70" : "text-[#52504c]"
                    }`}
                  >
                    {loc.country}
                  </div>
                </div>

                <div
                  className={`font-mono text-[11px] ${
                    isPrimary ? "text-white/45" : "text-[#78746d]"
                  }`}
                >
                  {loc.coordinates} • {loc.lead}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isPrimary ? "text-white/75" : "text-[#52504c]"
                  }`}
                >
                  {loc.contextNote}
                </p>

                <div
                  className={`text-xs font-mono uppercase tracking-[0.16em] ${
                    isPrimary ? "text-[#ef4444]" : "text-[#c81e1e]"
                  }`}
                >
                  Coverage: {loc.coverage}
                </div>

                <ul className="space-y-2.5 pt-2">
                  {loc.highlights.map((h) => (
                    <li
                      key={h}
                      className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                        isPrimary ? "text-white/85" : "text-[#141312]"
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isPrimary ? "text-[#ef4444]" : "text-[#c81e1e]"
                        }`}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      {/* ================================================================= */}
      {/* 3. DIRECT STUDIO DESK CONTACT                                     */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#dfd9ce] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
              <Globe className="w-3.5 h-3.5" />
              <span>Direct Studio Desk — New Delhi</span>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-semibold text-[#141312]">
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 hover:text-[#c81e1e]"
              >
                <Phone className="w-4 h-4 text-[#c81e1e]" />
                <span>{AGENCY_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="inline-flex items-center gap-2 hover:text-[#c81e1e]"
              >
                <Mail className="w-4 h-4 text-[#c81e1e]" />
                <span>{AGENCY_CONTACT.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Message On WhatsApp
            </a>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-[#f5f3ee] hover:bg-[#ebe7df] border border-[#dfd9ce] text-[#141312] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Project Brief Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}