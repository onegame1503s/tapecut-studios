// src/app/industries/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { getProjectBySlug } from "@/data/projects";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Industry Not Found" };
  }

  return {
    title: `${industry.title} Web Engineering`,
    description: industry.summary,
    openGraph: {
      title: `${industry.title} | Tapecut Studios`,
      description: industry.tagline,
      images: [{ url: industry.heroImage }],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const featuredProject = getProjectBySlug(industry.featuredProjectSlug);
  const currentIdx = INDUSTRIES.findIndex((i) => i.slug === industry.slug);
  const nextIndustry = INDUSTRIES[(currentIdx + 1) % INDUSTRIES.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${industry.title} Web Development & Digital Architecture`,
    description: industry.summary,
    provider: {
      "@type": "Organization",
      name: AGENCY_CONTACT.name,
      url: AGENCY_CONTACT.siteUrl,
    },
    areaServed: "Worldwide",
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ================================================================= */}
      {/* 1. VERTICAL HERO                                                  */}
      {/* ================================================================= */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce] space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Industries</span>
          </Link>

          <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[10px] uppercase tracking-[0.18em]">
            {industry.shortTitle} Practice
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              {industry.eyebrow}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.02] text-[#141312]">
              {industry.title}
            </h1>
            <p className="text-base sm:text-xl text-[#52504c] leading-relaxed max-w-3xl">
              {industry.summary}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/contact"
              className="px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-[#141312] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Scope A {industry.shortTitle} Build</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {industry.liveDemoUrl && (
              <a
                href={industry.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Launch Live Reference</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
              </a>
            )}
          </div>
        </div>

        {/* Full-Bleed Visual + Architectural Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 relative aspect-[16/9] rounded-3xl overflow-hidden bg-[#121110] border border-[#dfd9ce]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={industry.heroImage}
              alt={industry.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-white border border-[#dfd9ce] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Compliance & UX Guardrails</span>
              </div>
              <ul className="space-y-2.5">
                {industry.complianceStandards.map((std) => (
                  <li
                    key={std}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#141312]"
                  >
                    <Check className="w-4 h-4 text-[#c81e1e] shrink-0 mt-0.5" />
                    <span>{std}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#ebe7df] flex flex-wrap gap-1.5">
              {industry.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-[#f5f3ee] font-mono text-[10px] text-[#52504c]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* 2. SECTOR FRICTION VS. TAPECUT ENGINEERING SOLUTIONS              */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Where Generic Sites Break */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#78746d] font-semibold">
              01 // Common Bottlenecks
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Where standard websites fail in {industry.shortTitle}.
            </h2>
          </div>

          <div className="space-y-4">
            {industry.challenges.map((ch, idx) => (
              <div
                key={ch.title}
                className="p-6 rounded-2xl bg-[#ebe7df] border border-[#dfd9ce] space-y-2"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#78746d]">
                  FRICTION 0{idx + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-[#141312]">
                  {ch.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {ch.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: How Tapecut Solves It */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              02 // Engineered Architecture
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              How we architect for measurable trust & speed.
            </h2>
          </div>

          <div className="space-y-4">
            {industry.solutions.map((sol, idx) => (
              <div
                key={sol.title}
                className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-2"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c81e1e] font-semibold">
                  SOLUTION 0{idx + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-[#141312]">
                  {sol.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                  {sol.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. MATCHING SHIPPED REFERENCE BUILD (OBSIDIAN SPOTLIGHT)          */}
      {/* ================================================================= */}
      {featuredProject && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="rounded-3xl bg-[#121110] text-white overflow-hidden border border-white/10 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative min-h-[260px] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredProject.heroImage}
                alt={featuredProject.title}
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#121110]/90 border border-white/15 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ef4444]">
                {featuredProject.classification}
              </span>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                  03 // Vertical Reference Build
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {featuredProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {featuredProject.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {featuredProject.metrics.slice(0, 2).map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"
                  >
                    <div className="font-display text-lg font-bold text-white">
                      {m.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/55 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/work/${featuredProject.slug}`}
                  className="px-5 py-3 rounded-full bg-white hover:bg-[#c81e1e] text-[#121110] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Read Full Case</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {featuredProject.liveUrl && (
                  <a
                    href={featuredProject.liveUrl}
                    target={
                      featuredProject.liveUrl.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      featuredProject.liveUrl.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="px-5 py-3 rounded-full bg-[#c81e1e] hover:bg-[#dc2626] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Test Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 4. NEXT INDUSTRY VERTICAL                                         */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/industries/${nextIndustry.slug}`}
          className="group block rounded-3xl bg-white border border-[#dfd9ce] hover:border-[#141312] p-7 sm:p-10 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
                <Layers className="w-3.5 h-3.5" />
                <span>Next Vertical</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                {nextIndustry.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#52504c]">
                {nextIndustry.tagline}
              </p>
            </div>
            <span className="w-12 h-12 rounded-full border border-[#d6d0c4] group-hover:border-[#141312] group-hover:bg-[#141312] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}