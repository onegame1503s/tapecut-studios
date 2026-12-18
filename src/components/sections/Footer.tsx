// src/components/sections/Footer.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { TapecutMark } from "@/components/brand/TapecutLogo3D";
import {
  AGENCY_CONTACT,
  SALES_DEMO_SHOWCASE,
  buildAgencyWhatsAppUrl,
} from "@/lib/siteNavigation";

const STUDIO_HUBS = [
  {
    city: "New Delhi",
    role: "Global HQ & Engineering",
    timeZone: "Asia/Kolkata",
    code: "IST",
  },
  {
    city: "London",
    role: "UK & European Clients",
    timeZone: "Europe/London",
    code: "UK",
  },
  {
    city: "New York",
    role: "North America Delivery",
    timeZone: "America/New_York",
    code: "EST",
  },
] as const;

function LiveStudioClocks() {
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const updateClocks = () => {
      const next: Record<string, string> = {};
      for (const hub of STUDIO_HUBS) {
        try {
          next[hub.city] = new Intl.DateTimeFormat("en-US", {
            timeZone: hub.timeZone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date());
        } catch {
          next[hub.city] = "—";
        }
      }
      setTimes(next);
    };

    updateClocks();
    const id = window.setInterval(updateClocks, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
      {STUDIO_HUBS.map((hub) => (
        <Link
          key={hub.city}
          href="/about/locations"
          className="p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] flex items-center justify-between gap-3 transition-colors"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold text-white">
                {hub.city}
              </span>
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-white/50">
                {hub.code}
              </span>
            </div>
            <div className="text-[11px] text-white/45 mt-0.5">{hub.role}</div>
          </div>
          <div className="font-mono text-xs sm:text-sm font-semibold text-white/85 tabular-nums">
            {times[hub.city] || "—"}
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Footer() {
  const whatsappUrl = buildAgencyWhatsAppUrl(
    "Hi Tapecut Studios, I'd like to discuss building a website or custom web platform."
  );

  return (
    <footer className="bg-[#121110] text-white border-t border-white/10 pt-16 sm:pt-24 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Pre-Footer Conversion Banner */}
        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#ef4444]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c81e1e]" />
              <span>Taking On Select Flagship Builds</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              Have an ambitious product or website to ship?
            </h2>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              Work directly with our principal engineers and designers in New
              Delhi—zero agency middlemen, milestone-backed delivery, and
              production code you own outright.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-7 py-4 rounded-xl bg-[#c81e1e] hover:bg-[#b91c1c] text-white text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/estimator"
                className="px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white text-center transition-colors"
              >
                Cost Estimator
              </Link>
              <Link
                href="/book"
                className="px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white text-center transition-colors"
              >
                Book Call
              </Link>
            </div>
          </div>
        </div>

        {/* Isolated Studio Clocks (Zero footer re-renders) */}
        <LiveStudioClocks />

        {/* Sitemap Columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pt-2">
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <TapecutMark size={36} variant="dark" />
              <div>
                <div className="font-display text-base font-bold tracking-[0.2em] uppercase text-white">
                  Tapecut Studios
                </div>
                <div className="font-mono text-[9px] tracking-[0.26em] uppercase text-white/40 mt-0.5">
                  New Delhi • Serving Worldwide
                </div>
              </div>
            </Link>

            <p className="text-xs text-white/55 leading-relaxed max-w-sm">
              Full-stack web engineering, editorial brand interfaces, custom
              portals, and mobile-first conversion architecture.
            </p>

            <div className="space-y-2 pt-1 text-xs text-white/75">
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#ef4444]" />
                <span>{AGENCY_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#ef4444]" />
                <span>{AGENCY_CONTACT.email}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Direct Founder WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              Capabilities
            </div>
            <ul className="space-y-2 text-xs text-white/65">
              <li><Link href="/services" className="hover:text-white">All Services</Link></li>
              <li><Link href="/services/custom-web-applications" className="hover:text-white">Full-Stack Apps</Link></li>
              <li><Link href="/services/ui-ux-design-systems" className="hover:text-white">UI/UX & Systems</Link></li>
              <li><Link href="/services/headless-ecommerce-cms" className="hover:text-white">Headless Commerce</Link></li>
              <li><Link href="/services/ai-llm-integration" className="hover:text-white">AI & LLM Systems</Link></li>
              <li><Link href="/services/seo-geo-optimization" className="hover:text-white">Technical SEO & GEO</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              Verticals
            </div>
            <ul className="space-y-2 text-xs text-white/65">
              <li><Link href="/industries/hotels-resorts" className="hover:text-white">FinTech & Banking</Link></li>
              <li><Link href="/industries/clinics-healthcare" className="hover:text-white">Healthcare & Pharma</Link></li>
              <li><Link href="/industries/weddings-banquets" className="hover:text-white">Luxury & Hospitality</Link></li>
              <li><Link href="/industries/hostels-operations" className="hover:text-white">Enterprise SaaS</Link></li>
              <li><Link href="/technologies" className="hover:text-white">Tech Stack</Link></li>
              <li><Link href="/partners" className="hover:text-white">Cloud Partners</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              Tools & Portal
            </div>
            <ul className="space-y-2 text-xs text-white/65">
              <li><Link href="/estimator" className="hover:text-white">Scope Estimator</Link></li>
              <li><Link href="/audit-tool" className="hover:text-white">Site Speed Grader</Link></li>
              <li><Link href="/design-system" className="hover:text-white">Design System</Link></li>
              <li><Link href="/labs" className="hover:text-white">R&D Labs</Link></li>
              <li><Link href="/portal" className="hover:text-white">Client Portal</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQ & NDAs</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              Company
            </div>
            <ul className="space-y-2 text-xs text-white/65">
              <li><Link href="/about" className="hover:text-white">About & Manifesto</Link></li>
              <li><Link href="/about/leadership" className="hover:text-white">Leadership</Link></li>
              <li><Link href="/about/awards" className="hover:text-white">Benchmarks</Link></li>
              <li><Link href="/insights" className="hover:text-white">Engineering Journal</Link></li>
              <li><Link href="/careers" className="hover:text-white">Careers & Academy</Link></li>
              <li><Link href="/press" className="hover:text-white">Press & Media Kit</Link></li>
              <li><Link href="/legal" className="hover:text-white">Legal & Security</Link></li>
            </ul>
          </div>
        </div>

        {/* Live Client Demo Suite (For Sales Walkthroughs) */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#ef4444]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white font-semibold">
                Live Client Demo Suite & Sales Sandbox
              </span>
            </div>
            <a
              href={AGENCY_CONTACT.salesDemosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-[#ef4444] hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>demos-one-livid.vercel.app</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SALES_DEMO_SHOWCASE.map((demo) => (
              <a
                key={demo.url}
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#c81e1e]/50 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                    {demo.category}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-[#ef4444] transition-colors" />
                </div>
                <div className="text-xs font-semibold text-white">
                  {demo.title}
                </div>
                <p className="text-[11px] text-white/45 leading-relaxed">
                  {demo.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Brand Wordmark & Legal */}
        <div className="pt-4 border-t border-white/[0.08] space-y-6">
          <div
            aria-hidden="true"
            className="font-display text-[11.5vw] lg:text-[112px] font-bold uppercase tracking-[0.06em] leading-none text-white/[0.04] select-none text-center overflow-hidden"
          >
            TAPECUT STUDIOS
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/40">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#ef4444]" />
              <span>
                © {new Date().getFullYear()} {AGENCY_CONTACT.name}. All rights
                reserved.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/legal#privacy" className="hover:text-white">Privacy</Link>
              <Link href="/legal#terms" className="hover:text-white">Terms</Link>
              <Link href="/legal#security" className="hover:text-white">Security</Link>
              <span className="font-mono text-white/30">{AGENCY_CONTACT.domain}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;