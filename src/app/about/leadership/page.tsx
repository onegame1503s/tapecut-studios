// src/app/about/leadership/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Mail, Users } from "lucide-react";
import { LEADERSHIP_TEAM } from "@/data/company";

export const metadata: Metadata = {
  title: "Team & Principal Engineering Pods",
  description:
    "How Tapecut Studios structures specialized engineering, design, strategy, and cloud QA pods in New Delhi for direct client execution.",
};

export default function LeadershipPodsPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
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
              <Users className="w-3.5 h-3.5" />
              <span>Studio Structure // Principal Pods</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#141312]">
              A lean team structured{" "}
              <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
                for direct output.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-[#52504c] max-w-2xl leading-relaxed">
              Instead of bloated account-management hierarchies, Tapecut Studios
              operates as four tightly coordinated specialist pods working
              directly inside your sprint channel from Day 1.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/careers"
              className="px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Join A Studio Pod</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Four Principal Pods */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEADERSHIP_TEAM.map((pod) => (
            <article
              key={pod.id}
              className="p-7 sm:p-9 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[10px] uppercase tracking-[0.2em]">
                    {pod.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d]">
                    {pod.location}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
                    {pod.name}
                  </h2>
                  <div className="font-mono text-xs text-[#c81e1e] font-semibold">
                    {pod.role}
                  </div>
                </div>

                <p className="text-sm text-[#52504c] leading-relaxed">
                  {pod.bio}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#ebe7df]">
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78746d]">
                  Core Ownership Areas
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pod.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-[#141312]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#c81e1e] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {pod.email && (
                  <div className="pt-2">
                    <a
                      href={`mailto:${pod.email}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] text-[#52504c] hover:text-[#c81e1e] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#c81e1e]" />
                      <span>{pod.email}</span>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Direct Access Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#121110] text-white p-7 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
              Direct Collaboration
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold">
              Ready to talk directly with the engineers who will build your site?
            </h2>
          </div>
          <Link
            href="/book"
            className="self-start md:self-auto px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-white text-white hover:text-[#121110] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Book Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}