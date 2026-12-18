// src/components/GlobalHUD.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Calculator, FolderKanban, Search } from "lucide-react";
import CommandPalette, {
  openCommandPalette,
} from "@/components/navigation/CommandPalette";
import ContextualStickyCTA from "@/components/navigation/ContextualStickyCTA";

export function GlobalHUD() {
  const pathname = usePathname() || "/";

  return (
    <>
      <CommandPalette />
      <ContextualStickyCTA />

      {/* Mobile Bottom Thumb-Zone Navigation Dock (Swiss Editorial Light) */}
      <nav
        aria-label="Mobile quick dock"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#e4e1da] grid grid-cols-4 shadow-[0_-8px_24px_rgba(17,17,19,0.08)]"
      >
        <Link
          href="/work"
          className={`py-2.5 flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors border-r border-[#e4e1da] ${
            pathname.startsWith("/work")
              ? "text-[#111113] font-semibold"
              : "text-[#52525b]"
          }`}
        >
          <FolderKanban className="w-4 h-4 text-[#c81e1e]" />
          <span>Work</span>
        </Link>

        <Link
          href="/estimator"
          className={`py-2.5 flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors border-r border-[#e4e1da] ${
            pathname.startsWith("/estimator")
              ? "text-[#111113] font-semibold"
              : "text-[#52525b]"
          }`}
        >
          <Calculator className="w-4 h-4 text-[#c81e1e]" />
          <span>Estimator</span>
        </Link>

        <button
          type="button"
          onClick={openCommandPalette}
          className="py-2.5 flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-[#52525b] border-r border-[#e4e1da]"
        >
          <Search className="w-4 h-4 text-[#111113]" />
          <span>Search</span>
        </button>

        <Link
          href="/contact"
          className="py-2.5 bg-[#111113] active:bg-[#c81e1e] flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-white transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>Start</span>
        </Link>
      </nav>
    </>
  );
}

export default GlobalHUD;