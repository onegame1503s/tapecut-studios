// src/app/design-system/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  Moon,
  Palette,
  Sliders,
  Sun,
  Type,
} from "lucide-react";
import { TapecutLogo3D, TapecutMark } from "@/components/brand/TapecutLogo3D";

type SurfaceMode = "editorial" | "pure" | "obsidian";

interface ColorToken {
  name: string;
  cssVar: string;
  hex: string;
  usage: string;
  darkText: boolean;
}

const COLOR_TOKENS: ColorToken[] = [
  {
    name: "Editorial Paper",
    cssVar: "--color-background",
    hex: "#F5F3EE",
    usage: "Primary daylight page canvas",
    darkText: true,
  },
  {
    name: "Pure Surface",
    cssVar: "--color-surface",
    hex: "#FFFFFF",
    usage: "Elevated cards, forms & inputs",
    darkText: true,
  },
  {
    name: "Warm Stone",
    cssVar: "--color-stone",
    hex: "#EBE7DF",
    usage: "Secondary bands & soft chips",
    darkText: true,
  },
  {
    name: "Hairline Rule",
    cssVar: "--color-hairline",
    hex: "#DFD9CE",
    usage: "1px structural dividers & borders",
    darkText: true,
  },
  {
    name: "Charcoal Ink",
    cssVar: "--color-foreground",
    hex: "#141312",
    usage: "Primary display & body typography",
    darkText: false,
  },
  {
    name: "Obsidian Stage",
    cssVar: "--color-obsidian",
    hex: "#121110",
    usage: "High-contrast cinema & footer bands",
    darkText: false,
  },
  {
    name: "Tapecut Crimson",
    cssVar: "--color-crimson",
    hex: "#C81E1E",
    usage: "Signature slash, primary CTAs & signals",
    darkText: false,
  },
  {
    name: "Muted Slate",
    cssVar: "--color-muted",
    hex: "#52504C",
    usage: "Editorial body & secondary copy",
    darkText: false,
  },
];

const SURFACE_STYLES: Record<
  SurfaceMode,
  {
    label: string;
    bg: string;
    cardBg: string;
    border: string;
    text: string;
    muted: string;
    isDark: boolean;
  }
> = {
  editorial: {
    label: "Editorial Paper",
    bg: "bg-[#f5f3ee]",
    cardBg: "bg-white",
    border: "border-[#dfd9ce]",
    text: "text-[#141312]",
    muted: "text-[#52504c]",
    isDark: false,
  },
  pure: {
    label: "Pure White",
    bg: "bg-white",
    cardBg: "bg-[#f9f8f6]",
    border: "border-[#e4e1da]",
    text: "text-[#141312]",
    muted: "text-[#52504c]",
    isDark: false,
  },
  obsidian: {
    label: "Obsidian Stage",
    bg: "bg-[#121110]",
    cardBg: "bg-white/[0.04]",
    border: "border-white/12",
    text: "text-white",
    muted: "text-white/65",
    isDark: true,
  },
};

export default function DesignSystemPlaygroundPage() {
  const [surface, setSurface] = useState<SurfaceMode>("editorial");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [specimenText, setSpecimenText] = useState(
    "Sharp, fast digital flagships."
  );
  const [headlineSize, setHeadlineSize] = useState<number>(56);
  const [activeTab, setActiveTab] = useState<"buttons" | "inputs" | "brand">(
    "buttons"
  );
  const [toggleState, setToggleState] = useState(true);

  const theme = SURFACE_STYLES[surface];

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedToken(hex);
      window.setTimeout(() => setCopiedToken(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-24">
      {/* ================================================================= */}
      {/* 1. HEADER & LIVE SURFACE SWITCHER                                 */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#dfd9ce]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              <Palette className="w-3.5 h-3.5" />
              <span>Interactive Workbench // Design System</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              Tokens, type &{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                live primitives.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#52504c] leading-relaxed">
              This is the exact Tailwind v4 + React component language powering
              tapecut.info. Toggle surfaces, copy color tokens, test typography
              scales, and inspect how we engineer reusable brand systems.
            </p>
          </div>

          {/* Live Theme Surface Toggle */}
          <div className="space-y-2 self-start lg:self-auto">
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78746d]">
              Preview Canvas Surface
            </div>
            <div className="inline-flex rounded-full bg-white border border-[#dfd9ce] p-1">
              {(["editorial", "pure", "obsidian"] as SurfaceMode[]).map(
                (mode) => {
                  const active = surface === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSurface(mode)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? "bg-[#141312] text-white"
                          : "text-[#52504c] hover:text-[#141312]"
                      }`}
                    >
                      {mode === "obsidian" ? (
                        <Moon className="w-3 h-3" />
                      ) : (
                        <Sun className="w-3 h-3" />
                      )}
                      <span>{SURFACE_STYLES[mode].label}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. COLOR TOKEN MATRIX (CLICK TO COPY HEX)                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#dfd9ce] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              01 // Color System
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Swiss Editorial Daylight & Obsidian Tokens
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d]">
            Click any swatch to copy HEX
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {COLOR_TOKENS.map((token) => {
            const isCopied = copiedToken === token.hex;
            return (
              <button
                key={token.hex}
                type="button"
                onClick={() => handleCopyHex(token.hex)}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-[#dfd9ce] hover:border-[#141312] transition-colors cursor-pointer"
              >
                <div
                  style={{ backgroundColor: token.hex }}
                  className="h-24 w-full p-3 flex items-start justify-between border-b border-black/10"
                >
                  <span
                    className={`font-mono text-[10px] font-bold uppercase ${
                      token.darkText ? "text-[#141312]/80" : "text-white/90"
                    }`}
                  >
                    {token.hex}
                  </span>
                  <span
                    className={`p-1.5 rounded-md ${
                      token.darkText
                        ? "bg-black/5 text-[#141312]"
                        : "bg-white/15 text-white"
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-sm font-bold text-[#141312]">
                    {token.name}
                  </div>
                  <div className="font-mono text-[10px] text-[#c81e1e]">
                    {token.cssVar}
                  </div>
                  <div className="text-[11px] text-[#78746d] leading-snug">
                    {token.usage}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. INTERACTIVE TYPOGRAPHY SCALE SPECIMEN                          */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#dfd9ce] space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              <Type className="w-3.5 h-3.5" />
              <span>02 // Typography Engine</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Space Grotesk + Instrument Serif + JetBrains Mono
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-3 text-xs font-mono text-[#52504c]">
              <span>Size: {headlineSize}px</span>
              <input
                type="range"
                min={28}
                max={76}
                step={2}
                value={headlineSize}
                onChange={(e) => setHeadlineSize(Number(e.target.value))}
                className="w-32 accent-[#c81e1e] cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Live Theme-Responsive Type Canvas */}
        <div
          className={`rounded-3xl border p-6 sm:p-10 space-y-8 transition-colors duration-200 ${theme.bg} ${theme.border} ${theme.text}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-current/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">
              Live Specimen Editor — Type To Test
            </span>
            <input
              type="text"
              value={specimenText}
              onChange={(e) => setSpecimenText(e.target.value)}
              aria-label="Custom typography specimen text"
              className={`px-3.5 py-2 rounded-xl border text-xs w-full sm:w-80 focus:outline-none ${theme.cardBg} ${theme.border} ${theme.text}`}
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c81e1e]">
                Display Grotesque (Space Grotesk)
              </div>
              <div
                style={{ fontSize: `clamp(26px, 5vw, ${headlineSize}px)` }}
                className="font-display font-bold tracking-[-0.035em] leading-[1.02] break-words"
              >
                {specimenText || "Tapecut Studios"}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-current/10">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c81e1e]">
                Editorial Accent Italic (Instrument Serif)
              </div>
              <div
                style={{ fontSize: `clamp(30px, 5.5vw, ${headlineSize + 6}px)` }}
                className="font-editorial italic font-normal leading-[1.04] break-words"
              >
                {specimenText || "Unforgettable digital flagships."}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-current/10">
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                  UI Body (Inter — 15px / 1.65)
                </div>
                <p className={`text-sm leading-relaxed ${theme.muted}`}>
                  Designed at 375px mobile viewports first with crisp contrast
                  ratios, clear reading rhythm, and zero decorative clutter.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                  Telemetry & Numerals (JetBrains Mono Tabular)
                </div>
                <div className="font-mono text-sm sm:text-base tabular-nums">
                  28.6139° N, 77.2090° E • ₹1,45,000 • 00:42:18 IST
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. INTERACTIVE COMPONENT SANDBOX                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              <Sliders className="w-3.5 h-3.5" />
              <span>03 // Live Component Primitives</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Interactive UI Playground
            </h2>
          </div>

          <div className="inline-flex rounded-full bg-white border border-[#dfd9ce] p-1 self-start">
            {(
              [
                { id: "buttons", label: "Buttons & Badges" },
                { id: "inputs", label: "Controls & Forms" },
                { id: "brand", label: "Brand Marks" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#141312] text-white"
                    : "text-[#52504c] hover:text-[#141312]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`rounded-3xl border p-6 sm:p-10 transition-colors duration-200 ${theme.bg} ${theme.border} ${theme.text}`}
        >
          {activeTab === "buttons" && (
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                  Action Hierarchy
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className={`px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      theme.isDark
                        ? "bg-white text-[#121110] hover:bg-[#c81e1e] hover:text-white"
                        : "bg-[#141312] text-white hover:bg-[#c81e1e]"
                    }`}
                  >
                    <span>Primary Action</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    className="px-6 py-3.5 rounded-full bg-[#c81e1e] hover:bg-[#991b1b] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                  >
                    Crimson Accent CTA
                  </button>

                  <button
                    type="button"
                    className={`px-6 py-3.5 rounded-full border text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${theme.border} ${theme.text} hover:border-[#c81e1e]`}
                  >
                    Secondary Outline
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-current/10">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                  Status & Classification Pills
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#c81e1e] text-white font-mono text-[10px] uppercase tracking-[0.18em] font-semibold">
                    Production Deployment
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-600/15 text-emerald-600 border border-emerald-600/30 font-mono text-[10px] uppercase tracking-[0.16em] font-semibold">
                    System Healthy
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.16em] ${theme.border} ${theme.muted}`}
                  >
                    Next.js 16 • TypeScript
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "inputs" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
              <label className="space-y-2 block">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65">
                  Work Email Input
                </span>
                <input
                  type="email"
                  placeholder="founder@company.com"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-[#c81e1e] ${theme.cardBg} ${theme.border} ${theme.text}`}
                />
              </label>

              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-65 block">
                  Interactive Switch Control
                </span>
                <button
                  type="button"
                  onClick={() => setToggleState((v) => !v)}
                  className={`w-full px-4 py-3 rounded-xl border flex items-center justify-between cursor-pointer ${theme.cardBg} ${theme.border}`}
                >
                  <span className="text-sm font-medium">
                    Strict TypeScript & WCAG AA
                  </span>
                  <span
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                      toggleState ? "bg-[#c81e1e] justify-end" : "bg-zinc-400 justify-start"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                  </span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "brand" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                  Adaptive Monogram Marks
                </div>
                <p className={`text-sm leading-relaxed ${theme.muted}`}>
                  The TS blade monogram switches seamlessly between deep
                  charcoal ink for editorial daylight surfaces and crisp white
                  for obsidian stages, preserving the exact crimson under-cut.
                </p>
                <div className="flex items-center gap-6 pt-2">
                  <div className="p-4 rounded-2xl bg-[#f5f3ee] border border-[#dfd9ce] flex items-center gap-3">
                    <TapecutMark size={38} variant="light" />
                    <span className="font-mono text-[10px] uppercase text-[#141312]">
                      Light Variant
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#121110] border border-white/15 flex items-center gap-3">
                    <TapecutMark size={38} variant="dark" />
                    <span className="font-mono text-[10px] uppercase text-white">
                      Dark Variant
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-2">
                {theme.isDark ? (
                  <div className="p-8 rounded-3xl bg-[#f5f3ee]">
                    <TapecutLogo3D size="sm" showHint={false} />
                  </div>
                ) : (
                  <TapecutLogo3D size="sm" showHint={false} />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-8">
          <div className="flex items-start gap-3.5">
            <Layers className="w-5 h-5 text-[#c81e1e] shrink-0 mt-0.5" />
            <div>
              <div className="font-display text-lg font-bold text-[#141312]">
                Want a custom design system like this for your product?
              </div>
              <p className="text-xs sm:text-sm text-[#52504c]">
                Delivered in synchronized Figma variables and coded TypeScript
                components.
              </p>
            </div>
          </div>
          <Link
            href="/services/ui-ux-design-systems"
            className="self-start sm:self-auto px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Explore Design Systems</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}