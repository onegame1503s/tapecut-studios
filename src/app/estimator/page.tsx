// src/app/estimator/page.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CalendarCheck,
  Check,
  CreditCard,
  Gauge,
  LayoutDashboard,
  MessageCircle,
  QrCode,
  RotateCcw,
  Send,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import { buildAgencyWhatsAppUrl } from "@/lib/siteNavigation";

const BASE_STATIC_PRICE = 40000;
const BASE_PAGES = 5;
const MAX_PAGES = 15;
const EXTRA_PAGE_PRICE = 1500; // +10 extra pages = ₹15,000

interface EstimatorFeature {
  id: string;
  name: string;
  category: "Commerce & Payments" | "Hospitality & Ops" | "Portals & Growth";
  price: number;
  daysAdded: number;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const OPTIONAL_FEATURES: EstimatorFeature[] = [
  {
    id: "razorpay-upi",
    name: "Razorpay & UPI Payment Gateway",
    category: "Commerce & Payments",
    price: 9000,
    daysAdded: 3,
    description:
      "Instant online checkout, booking advances, memberships, and verified payment receipts via Razorpay & UPI.",
    icon: CreditCard,
  },
  {
    id: "delivery-tracking",
    name: "Live Delivery & Order Tracking",
    category: "Commerce & Payments",
    price: 10000,
    daysAdded: 4,
    description:
      "Real-time order status timeline (Confirmed → Packed → Out for Delivery → Delivered) with shareable tracking links.",
    icon: Truck,
  },
  {
    id: "qr-menu",
    name: "Interactive QR Menu & Dish Ingredients",
    category: "Hospitality & Ops",
    price: 6500,
    daysAdded: 3,
    description:
      "Fast table-side QR web menu where tapping any dish animates open photos, full ingredients, allergens & pairings.",
    icon: QrCode,
  },
  {
    id: "booking-engine",
    name: "Live Booking / Appointment Slot Engine",
    category: "Hospitality & Ops",
    price: 9500,
    daysAdded: 4,
    description:
      "Real-time room, venue, or clinic chair-slot scheduler with date-conflict checks and instant confirmation passes.",
    icon: CalendarCheck,
  },
  {
    id: "owner-admin",
    name: "Owner & Staff Admin Control Panel",
    category: "Portals & Growth",
    price: 12000,
    daysAdded: 5,
    description:
      "Protected dashboard to edit rates/menus, pause sold-out items, block dates/slots, and track incoming leads.",
    icon: LayoutDashboard,
  },
  {
    id: "customer-portal",
    name: "Customer / Guest / Resident Portal",
    category: "Portals & Growth",
    price: 8000,
    daysAdded: 4,
    description:
      "Self-serve login for vouchers, invoices, order/rent history, service requests, and live status updates.",
    icon: UserCheck,
  },
  {
    id: "whatsapp-brevo",
    name: "WhatsApp & Brevo Email Automation",
    category: "Portals & Growth",
    price: 5000,
    daysAdded: 2,
    description:
      "Structured WhatsApp booking/order payloads plus Brevo transactional verification and receipt emails.",
    icon: Send,
  },
  {
    id: "seo-geo-suite",
    name: "Technical SEO, GEO & Speed Suite",
    category: "Portals & Growth",
    price: 5000,
    daysAdded: 2,
    description:
      "JSON-LD structured schema, Google Maps/local SEO metadata, XML sitemaps, and mobile Core Web Vitals tuning.",
    icon: Gauge,
  },
];

const QUICK_PRESETS = [
  {
    label: "Clean Static Site",
    pages: 5,
    features: [] as string[],
  },
  {
    label: "Café / Restaurant",
    pages: 6,
    features: ["qr-menu", "delivery-tracking", "razorpay-upi", "whatsapp-brevo"],
  },
  {
    label: "Hotel / Banquet Venue",
    pages: 8,
    features: ["booking-engine", "qr-menu", "owner-admin", "whatsapp-brevo"],
  },
  {
    label: "Full Custom Flagship",
    pages: 15,
    features: OPTIONAL_FEATURES.map((f) => f.id),
  },
] as const;

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function ProjectEstimatorPage() {
  const [pageCount, setPageCount] = useState<number>(BASE_PAGES);
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([]);
  const [businessName, setBusinessName] = useState("");

  const toggleFeature = (id: string) => {
    setSelectedFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (pages: number, featureIds: readonly string[]) => {
    setPageCount(pages);
    setSelectedFeatureIds([...featureIds]);
  };

  const resetAll = () => {
    setPageCount(BASE_PAGES);
    setSelectedFeatureIds([]);
    setBusinessName("");
  };

  const calculation = useMemo(() => {
    const extraPages = Math.max(0, pageCount - BASE_PAGES);
    const extraPagesCost = extraPages * EXTRA_PAGE_PRICE;
    const pickedFeatures = OPTIONAL_FEATURES.filter((f) =>
      selectedFeatureIds.includes(f.id)
    );
    const featuresCost = pickedFeatures.reduce((sum, f) => sum + f.price, 0);
    const total = BASE_STATIC_PRICE + extraPagesCost + featuresCost;
    const milestoneSplit = Math.round(total / 2);

    const totalDays =
      7 +
      Math.ceil(extraPages * 0.8) +
      pickedFeatures.reduce((sum, f) => sum + f.daysAdded, 0);
    const minWeeks = Math.max(1, Math.floor(totalDays / 7));
    const maxWeeks = Math.max(minWeeks + 1, Math.ceil(totalDays / 6));

    return {
      extraPages,
      extraPagesCost,
      pickedFeatures,
      featuresCost,
      total,
      milestoneSplit,
      timelineLabel:
        pickedFeatures.length === 0 && extraPages === 0
          ? "1 – 2 Weeks"
          : `${minWeeks} – ${maxWeeks} Weeks`,
    };
  }, [pageCount, selectedFeatureIds]);

  const whatsappUrl = useMemo(() => {
    const featureList =
      calculation.pickedFeatures.length > 0
        ? calculation.pickedFeatures
            .map((f) => `- ${f.name} (${formatINR(f.price)})`)
            .join("\n")
        : "- None (Base Static Website only)";

    const message = [
      `Hi Tapecut Studios, here is my estimated project scope from tapecut.info:`,
      businessName.trim() ? `• Business: ${businessName.trim()}` : null,
      `• Base Static Site (${BASE_PAGES} pages): ${formatINR(BASE_STATIC_PRICE)}`,
      `• Total Pages: ${pageCount} pages${
        calculation.extraPages > 0
          ? ` (+${calculation.extraPages} extra: ${formatINR(
              calculation.extraPagesCost
            )})`
          : ""
      }`,
      `• Selected Features:\n${featureList}`,
      `• Estimated Total: ${formatINR(calculation.total)} (50/50 Milestones)`,
      `• Est. Delivery: ${calculation.timelineLabel}`,
      ``,
      `Can we finalize scope and get started?`,
    ]
      .filter(Boolean)
      .join("\n");

    return buildAgencyWhatsAppUrl(message);
  }, [calculation, pageCount, businessName]);

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-24">
      {/* ================================================================= */}
      {/* 1. HEADER                                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 border-b border-[#dfd9ce] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Calculator className="w-3.5 h-3.5" />
              <span>Transparent Pricing // ₹40k Static to ₹1.2L Full Suite</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Scope your build,{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                see exact pricing.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
              Every custom mobile-first Next.js website starts at{" "}
              <strong className="text-[#141312]">₹40,000</strong> with clean
              design, 5 core pages, and full source-code ownership. Add only the
              pages and live features your business actually needs.
            </p>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="self-start lg:self-auto px-4 py-2.5 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-xs font-semibold text-[#141312] hover:text-white inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to ₹40k Base</span>
          </button>
        </div>

        {/* Quick Industry Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d] mr-1">
            Quick Presets:
          </span>
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.pages, preset.features)}
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-xs font-semibold text-[#52504c] hover:text-white transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. CONFIGURATOR + STICKY RECEIPT                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Base + Page Slider + Feature Toggles */}
          <div className="lg:col-span-8 space-y-6">
            {/* Step 1: Base Static Website + Page Count */}
            <div className="rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ece7dd] pb-5">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                    Step 01 // Foundation & Page Scale
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#141312]">
                    Custom Static Website Foundation
                  </h2>
                  <p className="text-xs sm:text-sm text-[#52504c]">
                    Includes custom mobile-first UI, up to 5 pages, WhatsApp/call
                    CTAs, SSL deployment & 100% source code handover.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#78746d]">
                    Base Price
                  </div>
                  <div className="font-display text-2xl font-bold text-[#141312] tabular-nums">
                    {formatINR(BASE_STATIC_PRICE)}
                  </div>
                </div>
              </div>

              {/* Pages Slider */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#141312]">
                      Total Website Pages: {pageCount} Pages
                    </div>
                    <div className="text-xs text-[#78746d]">
                      First {BASE_PAGES} pages included •{" "}
                      {formatINR(EXTRA_PAGE_PRICE)} per additional custom page
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#f5f3ee] border border-[#dfd9ce] font-mono text-xs font-bold text-[#141312] tabular-nums">
                    {calculation.extraPages === 0
                      ? "Included"
                      : `+${formatINR(calculation.extraPagesCost)}`}
                  </span>
                </div>

                <input
                  type="range"
                  min={BASE_PAGES}
                  max={MAX_PAGES}
                  step={1}
                  value={pageCount}
                  onChange={(e) => setPageCount(Number(e.target.value))}
                  aria-label="Number of website pages"
                  className="w-full accent-[#c81e1e] cursor-pointer"
                />

                <div className="flex justify-between font-mono text-[10px] text-[#78746d]">
                  <span>5 Pages (Base ₹40k)</span>
                  <span>10 Pages (+₹7.5k)</span>
                  <span>15 Pages (+₹15k)</span>
                </div>
              </div>
            </div>

            {/* Step 2: Modular Business Features */}
            <div className="rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                    Step 02 // Add Functional Modules
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#141312]">
                    Select features to integrate.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedFeatureIds(
                      selectedFeatureIds.length === OPTIONAL_FEATURES.length
                        ? []
                        : OPTIONAL_FEATURES.map((f) => f.id)
                    )
                  }
                  className="text-xs font-semibold text-[#c81e1e] hover:text-[#141312] cursor-pointer transition-colors"
                >
                  {selectedFeatureIds.length === OPTIONAL_FEATURES.length
                    ? "Clear All Add-Ons"
                    : "Select All Features"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {OPTIONAL_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  const active = selectedFeatureIds.includes(feat.id);

                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        active
                          ? "bg-[#141312] text-white border-[#141312] shadow-md"
                          : "bg-[#f5f3ee]/60 hover:bg-[#f5f3ee] text-[#141312] border-[#dfd9ce] hover:border-[#141312]/40"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              active
                                ? "bg-[#c81e1e] text-white"
                                : "bg-white border border-[#dfd9ce] text-[#c81e1e]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>

                          <span
                            className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                              active
                                ? "bg-white border-white text-[#141312]"
                                : "border-[#c9c2b5] bg-white"
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </span>
                        </div>

                        <div>
                          <div
                            className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
                              active ? "text-white/55" : "text-[#78746d]"
                            }`}
                          >
                            {feat.category}
                          </div>
                          <h3 className="font-display text-base font-bold mt-0.5 leading-snug">
                            {feat.name}
                          </h3>
                        </div>

                        <p
                          className={`text-xs leading-relaxed ${
                            active ? "text-white/75" : "text-[#52504c]"
                          }`}
                        >
                          {feat.description}
                        </p>
                      </div>

                      <div
                        className={`pt-3 border-t flex items-center justify-between font-mono text-xs ${
                          active ? "border-white/15" : "border-[#e5e0d5]"
                        }`}
                      >
                        <span
                          className={active ? "text-[#ef4444] font-bold" : "text-[#c81e1e] font-bold"}
                        >
                          +{formatINR(feat.price)}
                        </span>
                        <span className={active ? "text-white/55" : "text-[#78746d]"}>
                          +{feat.daysAdded} days
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Live Estimate Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-3xl bg-[#121110] text-white p-6 sm:p-7 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ef4444] font-semibold">
                  Live Estimate
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 font-mono text-[10px] text-white/80">
                  {calculation.timelineLabel}
                </span>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                  Total Project Investment
                </div>
                <div className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight tabular-nums mt-1">
                  {formatINR(calculation.total)}
                </div>
                <div className="text-xs text-white/60 mt-1.5">
                  50/50 Milestones: {formatINR(calculation.milestoneSplit)}{" "}
                  kickoff + {formatINR(calculation.total - calculation.milestoneSplit)}{" "}
                  pre-launch
                </div>
              </div>

              {/* Line-Item Breakdown */}
              <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
                <div className="flex justify-between gap-2 text-white/85">
                  <span>Base Static Site ({BASE_PAGES} pages)</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatINR(BASE_STATIC_PRICE)}
                  </span>
                </div>

                {calculation.extraPages > 0 && (
                  <div className="flex justify-between gap-2 text-white/85">
                    <span>
                      +{calculation.extraPages} Extra Page
                      {calculation.extraPages > 1 ? "s" : ""}
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      +{formatINR(calculation.extraPagesCost)}
                    </span>
                  </div>
                )}

                {calculation.pickedFeatures.map((feat) => (
                  <div
                    key={feat.id}
                    className="flex justify-between gap-2 text-white/75"
                  >
                    <span className="truncate">{feat.name}</span>
                    <span className="font-mono font-semibold shrink-0 tabular-nums">
                      +{formatINR(feat.price)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Optional Business Name for Pre-Filled WhatsApp Brief */}
              <div className="pt-2">
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your business or brand name (optional)"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 focus:border-[#ef4444] text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Scope On WhatsApp</span>
                </a>

                <Link
                  href="/contact"
                  className="w-full py-3.5 px-5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#121110] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Submit Formal Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#dfd9ce] p-5 space-y-2 text-xs text-[#52504c]">
              <div className="inline-flex items-center gap-1.5 font-semibold text-[#141312]">
                <ShieldCheck className="w-4 h-4 text-[#c81e1e]" />
                <span>Included In Every Build</span>
              </div>
              <p className="leading-relaxed">
                Zero monthly agency lock-in. Domain, hosting, database, and
                Razorpay/Brevo accounts are set up directly under your business
                with 100% source code handover and 30-day post-launch support.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
