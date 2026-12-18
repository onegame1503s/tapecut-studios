// src/app/services/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} | Tapecut Studios`,
      description: service.heroDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const currentIndex = SERVICES.findIndex((s) => s.slug === service.slug);
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.heroDescription,
    provider: {
      "@type": "Organization",
      name: AGENCY_CONTACT.name,
      url: AGENCY_CONTACT.siteUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
    },
    serviceType: service.pillarLabel,
  };

  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-screen pt-24 sm:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ================================================================= */}
      {/* 1. SERVICE HERO                                                   */}
      {/* ================================================================= */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#dfd9ce] space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#52504c] hover:text-[#141312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#141312] text-white font-mono text-[10px] uppercase tracking-[0.18em]">
              {service.pillarLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#dfd9ce] font-mono text-[10px] text-[#52504c]">
              <Clock className="w-3 h-3 text-[#c81e1e]" />
              {service.startingTimeline}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#c81e1e] font-semibold">
              {service.eyebrow}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.02] text-[#141312]">
              {service.title}
            </h1>
            <p className="text-base sm:text-xl text-[#52504c] leading-relaxed max-w-3xl">
              {service.heroDescription}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/contact"
              className="px-6 py-4 rounded-full bg-[#c81e1e] hover:bg-[#141312] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Request Scope & Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/estimator"
              className="px-6 py-4 rounded-full bg-white hover:bg-[#141312] border border-[#d6d0c4] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-[#c81e1e]" />
              <span>Estimate Budget</span>
            </Link>
          </div>
        </div>

        {/* Key Architecture Benchmarks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {service.outcomes.map((o) => (
            <div
              key={o.label}
              className="p-5 rounded-2xl bg-white border border-[#dfd9ce] flex items-baseline justify-between gap-4"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
                {o.metric}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78746d] text-right">
                {o.label}
              </span>
            </div>
          ))}
        </div>
      </header>

      {/* ================================================================= */}
      {/* 2. WHO THIS IS FOR + CAPABILITY SCOPE                             */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#dfd9ce]">
        <div className="lg:col-span-6 space-y-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            01 // Ideal Engagement Fit
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
            When teams bring us in for {service.shortTitle}.
          </h2>
          <ul className="space-y-3.5">
            {service.idealFor.map((item) => (
              <li
                key={item}
                className="p-4 rounded-2xl bg-white border border-[#dfd9ce] flex items-start gap-3 text-sm text-[#141312] leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#c81e1e] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            02 // Included Capabilities & Stack
          </div>
          <div className="p-6 sm:p-8 rounded-3xl bg-[#121110] text-white space-y-6">
            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                Engagement Structure
              </div>
              <div className="font-display text-lg font-bold text-white">
                {service.engagementModel}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ef4444]">
                Capabilities Covered
              </div>
              <div className="flex flex-wrap gap-2">
                {service.capabilitiesList.map((cap) => (
                  <span
                    key={cap}
                    className="px-3 py-1.5 rounded-full bg-white/[0.08] text-xs font-medium text-white"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Core Technologies
                </span>
                <Link
                  href="/technologies"
                  className="font-mono text-[10px] uppercase tracking-wider text-[#ef4444] hover:underline"
                >
                  Full Stack →
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 font-mono text-[10px] text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. CONCRETE DELIVERABLES                                          */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#dfd9ce] space-y-10">
        <div className="space-y-2 max-w-2xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
            03 // Concrete Deliverables
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141312]">
            What ships at the end of the sprint.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.deliverables.map((del, idx) => (
            <div
              key={del.title}
              className="p-6 sm:p-7 rounded-3xl bg-white border border-[#dfd9ce] space-y-3"
            >
              <div className="font-mono text-xs font-bold text-[#c81e1e]">
                0{idx + 1}
              </div>
              <h3 className="font-display text-xl font-bold text-[#141312] leading-snug">
                {del.title}
              </h3>
              <p className="text-sm text-[#52504c] leading-relaxed">
                {del.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. SERVICE FAQS + NEXT TRACK HANDOFF                              */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-14">
        {service.faqs.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c81e1e] font-semibold">
                04 // Service FAQ
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141312]">
                Common technical & ownership questions.
              </h2>
              <div className="inline-flex items-center gap-2 text-xs text-[#52504c] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#c81e1e]" />
                <span>Mutual NDA available before discovery.</span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {service.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="p-6 rounded-2xl bg-white border border-[#dfd9ce] space-y-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#141312]">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52504c] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Service Handoff */}
        <Link
          href={`/services/${nextService.slug}`}
          className="group block rounded-3xl bg-[#121110] text-white p-7 sm:p-10 hover:bg-[#1a1817] transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
                <Layers className="w-3.5 h-3.5" />
                <span>Next Capability Track</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold group-hover:text-[#ef4444] transition-colors">
                {nextService.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/60">
                {nextService.pillarLabel} • {nextService.startingTimeline}
              </p>
            </div>
            <span className="w-12 h-12 rounded-full border border-white/20 group-hover:border-[#ef4444] group-hover:bg-[#c81e1e] flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}