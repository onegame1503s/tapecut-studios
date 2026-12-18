// src/app/about/culture/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GitBranch,
  Layers,
  Smartphone,
  Terminal,
} from "lucide-react";
import { CULTURE_PRINCIPLES } from "@/data/company";

export const metadata: Metadata = {
  title: "Culture, Sprints & Engineering Standards",
  description:
    "How Tapecut Studios runs weekly preview sprints, mobile-first 375px reviews, and strict TypeScript quality gates out of New Delhi.",
};

const WEEKLY_RHYTHM = [
  {
    day: "MONDAY",
    title: "Architecture & Sprint Lock",
    detail:
      "Review live staging feedback, lock the week's concrete deliverables in Linear/Notion, and resolve any API or schema dependencies before writing UI.",
  },
  {
    day: "TUE – THU",
    title: "Deep-Work Engineering & Mobile QA",
    detail:
      "Uninterrupted shipping blocks with live preview URLs generated on every push. Every route is verified on physical Android and iOS viewports before desktop polish.",
  },
  {
    day: "FRIDAY",
    title: "Client Preview & Tapecut Labs R&D",
    detail:
      "Async Loom walkthroughs and live staging sign-offs with clients, followed by dedicated R&D time testing new Canvas, AI, and automation patterns in Labs.",
  },
] as const;

const ENGINEERING_BAR = [
  {
    icon: Smartphone,
    title: "375px Viewport Gate",
    detail:
      "No layout merges until it passes zero-horizontal-scroll, thumb-zone ergonomics, and crisp readability at 375px phone widths.",
  },
  {
    icon: Terminal,
    title: "Strict TypeScript & Zero Plugin Bloat",
    detail:
      "Compile-time type safety across data contracts and API routes, avoiding brittle third-party plugin stacks that break on routine updates.",
  },
  {
    icon: GitBranch,
    title: "Staging Links Over Slide Decks",
    detail:
      "Clients never wait 4 weeks to see static screenshots. We ship clickable staging URLs every week so feedback happens on real software.",
  },
  {
    icon: Layers,
    title: "Clean Handover Discipline",
    detail:
      "Readable component structure, documented environment variables, and clean repository history so any engineer can pick up the codebase later.",
  },
] as const;

export default function AboutCulturePage() {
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

        <div className="max-w-3xl space-y-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            Studio Culture // How We Work
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
            High ownership,{" "}
            <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
              zero bureaucracy.
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed">
            Good engineering dies in endless status meetings and agency telephone
            games. We stay deliberately lean, work in tight weekly preview
            cycles, and judge every decision by how fast and clearly it performs
            for real users.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. OPERATING PRINCIPLES                                           */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] space-y-8">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
            01 // Non-Negotiables
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Four standards every build follows.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CULTURE_PRINCIPLES.map((p) => (
            <div
              key={p.number}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#dfd9ce] space-y-3"
            >
              <div className="font-mono text-xs font-bold text-[#c81e1e]">
                {p.number}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141312]">
                {p.title}
              </h3>
              <p className="text-sm text-[#52504c] leading-relaxed">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. WEEKLY SPRINT CADENCE (OBSIDIAN BAND)                          */}
      {/* ================================================================= */}
      <section className="bg-[#121110] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ef4444]">
              02 // Weekly Cadence
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              How a typical sprint runs inside Tapecut.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEEKLY_RHYTHM.map((block) => (
              <div
                key={block.day}
                className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10 space-y-3"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444] font-semibold">
                  {block.day}
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {block.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {block.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. TECHNICAL QUALITY GATES                                        */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              03 // Definition Of Done
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              Quality checks before any production launch.
            </h2>
          </div>

          <Link
            href="/careers"
            className="self-start md:self-auto px-5 py-3 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
          >
            <span>Explore Open Roles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGINEERING_BAR.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#f5f3ee] text-[#c81e1e] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#141312]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#52504c] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-2xl bg-[#ebe7df] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141312] font-medium">
            <Check className="w-4 h-4 text-[#c81e1e] shrink-0 mt-0.5" />
            <span>
              Want to inspect our engineering standards live? Test any URL using
              our server-side diagnostic grader.
            </span>
          </div>
          <Link
            href="/audit-tool"
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#c81e1e] hover:text-[#141312] font-semibold shrink-0"
          >
            Run Audit Tool →
          </Link>
        </div>
      </section>
    </div>
  );
}