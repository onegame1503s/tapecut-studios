// src/app/insights/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { INSIGHTS_ARTICLES, getArticleBySlug } from "@/data/company";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const idx = INSIGHTS_ARTICLES.findIndex((a) => a.slug === article.slug);
  const nextArticle = INSIGHTS_ARTICLES[(idx + 1) % INSIGHTS_ARTICLES.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.excerpt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: AGENCY_CONTACT.name,
      url: AGENCY_CONTACT.siteUrl,
    },
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Back Link & Metadata */}
        <header className="space-y-6 pb-10 border-b border-[#dfd9ce]">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Engineering Journal</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[10px] uppercase tracking-[0.18em]">
              {article.category}
            </span>
            <span className="font-mono text-xs text-[#78746d]">
              {article.date} • {article.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#141312]">
            {article.title}
          </h1>

          <p className="text-base sm:text-xl text-[#52504c] leading-relaxed">
            {article.excerpt}
          </p>

          <div className="pt-2 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#141312] text-white flex items-center justify-center font-mono text-xs font-bold">
              TS
            </div>
            <div>
              <div className="text-xs font-bold text-[#141312]">
                {article.author}
              </div>
              <div className="text-[11px] text-[#78746d]">
                {article.authorRole}
              </div>
            </div>
          </div>
        </header>

        {/* Article Sections */}
        <div className="space-y-10">
          {article.sections.map((section, sIdx) => (
            <section key={section.heading} className="space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
                Section 0{sIdx + 1}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
                {section.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#52504c] leading-relaxed">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA & Next Note */}
        <div className="pt-8 border-t border-[#dfd9ce] space-y-6">
          <div className="rounded-3xl bg-white border border-[#dfd9ce] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c81e1e] font-semibold">
                Audit Your Own Architecture
              </div>
              <div className="font-display text-lg sm:text-xl font-bold text-[#141312]">
                Run a free server-side Speed, SEO &amp; WCAG diagnostic.
              </div>
            </div>
            <Link
              href="/audit-tool"
              className="self-start sm:self-auto px-5 py-3 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Open Audit Grader</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Link
            href={`/insights/${nextArticle.slug}`}
            className="group block rounded-3xl bg-[#121110] text-white p-7 sm:p-9 hover:bg-[#1a1817] transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Next Journal Note</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold group-hover:text-[#ef4444] transition-colors">
                  {nextArticle.title}
                </h3>
                <p className="text-xs text-white/60">
                  {nextArticle.category} • {nextArticle.readTime}
                </p>
              </div>
              <span className="w-11 h-11 rounded-full border border-white/20 group-hover:border-[#ef4444] group-hover:bg-[#c81e1e] flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </article>
    </div>
  );
}