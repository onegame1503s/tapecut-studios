// src/app/not-found.tsx
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calculator, Layers } from "lucide-react";
import { TapecutMark } from "@/components/brand/TapecutLogo3D";

export default function NotFoundPage() {
  return (
    <div className="bg-[#f5f3ee] text-[#141312] min-h-[82vh] flex items-center justify-center px-4 sm:px-6 pt-28 pb-20">
      <div className="max-w-2xl w-full text-center space-y-7">
        <div className="flex justify-center">
          <TapecutMark size={54} variant="light" />
        </div>

        <div className="font-mono text-xs uppercase tracking-[0.26em] text-[#c81e1e] font-bold">
          Error 404 // Route Not Found
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-[#141312]">
          That page got{" "}
          <span className="font-editorial italic font-normal text-[#c81e1e] tracking-normal">
            sliced off
          </span>{" "}
          the grid.
        </h1>

        <p className="text-sm sm:text-base text-[#52504c] max-w-lg mx-auto leading-relaxed">
          The link may have moved or been mistyped. Jump back to our flagship
          homepage, inspect shipped work, or calculate a project scope below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3.5 rounded-full bg-[#141312] hover:bg-[#c81e1e] text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back To Home</span>
          </Link>

          <Link
            href="/work"
            className="px-5 py-3.5 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-[#c81e1e]" />
            <span>Work Archive</span>
          </Link>

          <Link
            href="/estimator"
            className="px-5 py-3.5 rounded-full bg-white hover:bg-[#141312] border border-[#dfd9ce] hover:border-[#141312] text-[#141312] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
          >
            <Calculator className="w-3.5 h-3.5 text-[#c81e1e]" />
            <span>Estimator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}