// src/components/navigation/ContextualStickyCTA.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { getContextualCtaForPath } from "@/lib/siteNavigation";

const HIDDEN_PATHS = ["/contact", "/book", "/portal"];

export default function ContextualStickyCTA() {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    setDismissed(false);
  }, [pathname]);

  useEffect(() => {
    if (HIDDEN_PATHS.includes(pathname)) {
      visibleRef.current = false;
      setVisible(false);
      return;
    }

    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const onResize = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const onScroll = () => {
      if (maxScroll <= 200) return;
      const ratio = window.scrollY / maxScroll;
      const next = ratio >= 0.42 && ratio <= 0.9;
      if (next !== visibleRef.current) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const measureTimer = window.setTimeout(onResize, 600);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(measureTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (dismissed || !visible || HIDDEN_PATHS.includes(pathname)) return null;

  const cta = getContextualCtaForPath(pathname);
  const secondaryIsExternal = cta.secondaryHref.startsWith("http");

  return (
    <div className="hidden md:block fixed bottom-5 inset-x-0 z-40 px-6 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto rounded-2xl bg-[#141312] border border-white/15 shadow-2xl px-5 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="px-2.5 py-1 rounded-md bg-[#c81e1e]/20 border border-[#c81e1e]/40 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ef4444] font-semibold shrink-0">
            {cta.badge}
          </span>
          <p className="text-xs lg:text-sm font-medium text-white truncate">
            {cta.headline}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {secondaryIsExternal ? (
            <a
              href={cta.secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors"
            >
              {cta.secondaryLabel}
              <ArrowUpRight className="w-3.5 h-3.5 text-[#ef4444]" />
            </a>
          ) : (
            <Link
              href={cta.secondaryHref}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
            >
              {cta.secondaryLabel}
            </Link>
          )}

          <Link
            href={cta.primaryHref}
            className="px-4 py-2 rounded-xl bg-[#c81e1e] hover:bg-[#b91c1c] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            {cta.primaryLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss bar"
            className="p-1.5 text-white/45 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}