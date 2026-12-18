// src/components/ui/BeforeAfterSlider.tsx
"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Check, MoveHorizontal, X } from "lucide-react";

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(6, Math.min(94, pct)));
  };

  return (
    <div className="space-y-3 select-none">
      <div
        ref={containerRef}
        data-cursor="compare"
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative h-[360px] sm:h-[420px] w-full rounded-2xl overflow-hidden border border-[#dfd9ce] bg-[#121110] touch-none cursor-ew-resize shadow-[0_20px_50px_-28px_rgba(20,19,18,0.2)]"
      >
        {/* =============================================================== */}
        {/* RIGHT / BASE LAYER: TAPECUT ENGINEERED INTERFACE                */}
        {/* =============================================================== */}
        <div className="absolute inset-0 bg-[#121110] text-white p-5 sm:p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c81e1e]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
                Tapecut Engineered
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[9px] uppercase tracking-wider">
              Sub-Second • Mobile-First
            </span>
          </div>

          <div className="space-y-4 my-auto max-w-md">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
              Direct Booking & Editorial UX
            </div>
            <div className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-[1.05]">
              Clear hierarchy that guides visitors to act.
            </div>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Clean Next.js rendering, tactile typography, thumb-zone actions on
              mobile, and direct backend integration—zero template bloat.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-4 py-2 rounded-full bg-[#c81e1e] text-white text-[11px] font-semibold inline-flex items-center gap-1.5">
                Reserve Direct <ArrowRight className="w-3 h-3" />
              </span>
              <span className="px-4 py-2 rounded-full border border-white/20 text-white/85 text-[11px]">
                View Live Rates
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-[10px] font-mono text-white/70">
            <div className="inline-flex items-center gap-1.5">
              <Check className="w-3 h-3 text-emerald-400" /> Clean SSR SEO
            </div>
            <div className="inline-flex items-center gap-1.5">
              <Check className="w-3 h-3 text-emerald-400" /> 375px Ergonomics
            </div>
            <div className="inline-flex items-center gap-1.5">
              <Check className="w-3 h-3 text-emerald-400" /> Zero Bloat
            </div>
          </div>
        </div>

        {/* =============================================================== */}
        {/* LEFT / CLIPPED LAYER: TYPICAL CLUTTERED LEGACY TEMPLATE         */}
        {/* =============================================================== */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 bg-[#eceef2] text-[#334155] p-5 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between border-b border-slate-300 pb-3.5">
            <span className="font-mono text-[10px] uppercase tracking-wider bg-slate-300/80 px-2 py-0.5 text-slate-700">
              Typical Template Site
            </span>
            <span className="font-mono text-[10px] text-rose-700 font-semibold">
              Slow 5.8s Load • Cluttered
            </span>
          </div>

          <div className="space-y-3 my-auto max-w-md">
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] border border-blue-200">
                HOME
              </span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] border border-blue-200">
                GALLERY
              </span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] border border-blue-200">
                ABOUT US
              </span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] border border-blue-200">
                ENQUIRY FORM
              </span>
            </div>

            <div className="p-3 bg-white border border-slate-300 space-y-2">
              <div className="text-base sm:text-xl font-bold text-slate-800">
                Welcome To Our Official Website!!
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
                Generic stock carousel, 22 heavy plugins, unaligned mobile
                buttons, and buried contact forms that send impatient phone
                visitors straight to competitors.
              </p>
              <div className="flex gap-2 pt-1">
                <span className="px-3 py-1 bg-blue-600 text-white text-[10px]">
                  Click Here
                </span>
                <span className="px-3 py-1 bg-slate-200 text-slate-600 text-[10px] border border-slate-300">
                  Download 24MB PDF
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-300 text-[10px] font-mono text-rose-700">
            <div className="inline-flex items-center gap-1">
              <X className="w-3 h-3" /> Plugin Bloat
            </div>
            <div className="inline-flex items-center gap-1">
              <X className="w-3 h-3" /> Cramped Mobile
            </div>
            <div className="inline-flex items-center gap-1">
              <X className="w-3 h-3" /> Weak Trust
            </div>
          </div>
        </div>

        {/* Vertical Divider & Tactile Handle */}
        <div
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 -translate-x-1/2 w-[2px] bg-[#c81e1e]"
        >
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 flex items-center justify-center shadow-lg transition-transform duration-150 ${
              dragging
                ? "scale-110 bg-[#c81e1e] border-white text-white"
                : "bg-white border-[#141312] text-[#141312]"
            }`}
          >
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#78746d] px-1">
        <span>← Typical Template</span>
        <span>Tapecut Architecture →</span>
      </div>
    </div>
  );
}