// src/app/technologies/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
} from "lucide-react";
import { TECHNOLOGIES, getTechBySlug } from "@/data/technologies";
import { ProjectCaseStudy, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return TECHNOLOGIES.map((tech) => ({ slug: tech.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechBySlug(slug);
  if (!tech) {
    return { title: "Technology Not Found" };
  }

  return {
    title: `${tech.name} Development & Architecture`,
    description: tech.description,
  };
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = getTechBySlug(slug);
  if (!tech) notFound();

  const relatedProjects = tech.relatedProjectSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is ProjectCaseStudy => Boolean(p));

  const currentIdx = TECHNOLOGIES.findIndex((t) => t.slug === tech.slug);
  const nextTech = TECHNOLOGIES[(currentIdx + 1) % TECHNOLOGIES.length];

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      {/* ================================================================= */}
      {/* 1. TECH HERO                                                      */}
      {/* ================================================================= */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce] space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/technologies"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Full Tech Stack</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[10px] uppercase tracking-[0.18em]">
              {tech.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#dfd9ce] font-mono text-[10px] uppercase tracking-[0.16em] text-[#c81e1e] font-semibold">
              {tech.tier}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.02] text-[#141312]">
              {tech.name}
            </h1>
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#c81e1e]">
              {tech.tagline}
            </p>
            <p className="text-sm sm:text-lg text-[#52504c] leading-relaxed max-w-3xl">
              {tech.description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/contact"
              className="px-6 py-4 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Build With {tech.name.split(" ")[0]}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/estimator"
              className="px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Estimate Project</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* 2. RATIONALE, USE CASES & ENGINEERING STANDARDS                   */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
              01 // Architectural Rationale
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
              Why Tapecut standardizes on this layer.
            </h2>
            <p className="text-sm sm:text-base text-[#52504c] leading-relaxed">
              {tech.whyWeUseIt}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#78746d]">
              Where We Deploy It
            </div>
            <ul className="space-y-2.5">
              {tech.useCases.map((uc) => (
                <li
                  key={uc}
                  className="p-4 rounded-2xl bg-white border border-[#dfd9ce] flex items-start gap-3 text-sm font-medium text-[#141312]"
                >
                  <Check className="w-4 h-4 text-[#c81e1e] shrink-0 mt-0.5" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="p-7 sm:p-9 rounded-3xl bg-[#121110] text-white space-y-6 h-full flex flex-col justify-between">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                <Code2 className="w-4 h-4" />
                <span>02 // Tapecut Engineering Standards</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                How our codebases implement {tech.name}.
              </h2>
              <ul className="space-y-3.5 pt-2">
                {tech.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-xs sm:text-sm text-white/80 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 font-mono text-[11px] text-white/50">
              Every build ships with strict TypeScript types, clean documentation,
              and 100% source ownership.
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. RELATED SHIPPED BUILDS                                         */}
      {/* ================================================================= */}
      {relatedProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8 border-b border-[#dfd9ce]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
                03 // Proven In Practice
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
                Builds running this stack.
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141312] hover:text-[#c81e1e]"
            >
              Full Archive →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group rounded-2xl bg-white border border-[#dfd9ce] hover:border-[#141312] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#121110] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#c81e1e] font-semibold">
                      {project.classification}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#52504c] line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-3 border-t border-[#f0eee9] inline-flex items-center gap-1.5 text-xs font-semibold text-[#141312]">
                  <span>Inspect Case</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c81e1e]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 4. NEXT TECHNOLOGY                                                */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <Link
          href={`/technologies/${nextTech.slug}`}
          className="group block rounded-3xl bg-white border border-[#dfd9ce] hover:border-[#141312] p-7 sm:p-10 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
                Next Technology Layer
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141312] group-hover:text-[#c81e1e] transition-colors">
                {nextTech.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#52504c]">
                {nextTech.category} • {nextTech.tagline}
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