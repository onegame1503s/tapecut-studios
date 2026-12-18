// src/components/labs/PulseCanvasLab.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

type CurrencyCode = "INR" | "USD";

interface SimulationPoint {
  cycle: number;
  gross: number;
  net: number;
  cumulativeFees: number;
}

function formatMoney(value: number, currency: CurrencyCode): string {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const symbol = currency === "INR" ? "₹" : "$";
  if (value >= 1_000_000) {
    return `${symbol}${(value / 1_000_000).toFixed(2)}M`;
  }
  return `${symbol}${Math.round(value).toLocaleString(locale)}`;
}

export default function PulseCanvasLab() {
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [principal, setPrincipal] = useState<number>(50000);
  const [returnPct, setReturnPct] = useState<number>(3.5);
  const [feePct, setFeePct] = useState<number>(0.45);
  const [cycles, setCycles] = useState<number>(30);
  const [hoverCycle, setHoverCycle] = useState<number | null>(null);

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const points = useMemo<SimulationPoint[]>(() => {
    const arr: SimulationPoint[] = [
      { cycle: 0, gross: principal, net: principal, cumulativeFees: 0 },
    ];
    let grossBal = principal;
    let netBal = principal;
    let totalFees = 0;

    for (let i = 1; i <= cycles; i++) {
      grossBal = grossBal * (1 + returnPct / 100);
      const beforeFee = netBal * (1 + returnPct / 100);
      const feeCost = beforeFee * (feePct / 100);
      netBal = Math.max(0, beforeFee - feeCost);
      totalFees += feeCost;

      arr.push({
        cycle: i,
        gross: grossBal,
        net: netBal,
        cumulativeFees: totalFees,
      });
    }
    return arr;
  }, [principal, returnPct, feePct, cycles]);

  const finalPoint = points[points.length - 1];
  const inspectedPoint =
    hoverCycle !== null && points[hoverCycle] ? points[hoverCycle] : finalPoint;
  const totalDrag = Math.max(0, finalPoint.gross - finalPoint.net);
  const netMultiple = principal > 0 ? finalPoint.net / principal : 1;

  // Draw crisp retina Canvas chart
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = canvasWrapRef.current;
    if (!canvas || !wrap) return;

    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      const width = Math.max(260, Math.floor(rect.width));
      const height = Math.max(220, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const padTop = 24;
      const padRight = 18;
      const padBottom = 30;
      const padLeft = 18;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;

      const maxVal = Math.max(
        principal * 1.1,
        ...points.map((p) => Math.max(p.gross, p.net))
      );
      const minVal = Math.min(principal * 0.9, ...points.map((p) => p.net));
      const span = Math.max(1, maxVal - minVal);

      const xFor = (idx: number) =>
        padLeft + (idx / Math.max(1, points.length - 1)) * plotW;
      const yFor = (val: number) =>
        padTop + plotH - ((val - minVal) / span) * plotH;

      // Subtle horizontal guide lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const gy = padTop + (plotH / 4) * g;
        ctx.beginPath();
        ctx.moveTo(padLeft, gy);
        ctx.lineTo(width - padRight, gy);
        ctx.stroke();
      }

      // Fee-drag shaded area between gross & net curves
      ctx.beginPath();
      points.forEach((p, idx) => {
        const x = xFor(idx);
        const y = yFor(p.gross);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      for (let i = points.length - 1; i >= 0; i--) {
        ctx.lineTo(xFor(i), yFor(points[i].net));
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(200, 30, 30, 0.16)";
      ctx.fill();

      // Net equity soft gradient under-fill
      const grad = ctx.createLinearGradient(0, padTop, 0, padTop + plotH);
      grad.addColorStop(0, "rgba(16, 185, 129, 0.24)");
      grad.addColorStop(1, "rgba(16, 185, 129, 0.0)");

      ctx.beginPath();
      points.forEach((p, idx) => {
        const x = xFor(idx);
        const y = yFor(p.net);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(xFor(points.length - 1), padTop + plotH);
      ctx.lineTo(xFor(0), padTop + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Gross Curve (Dashed muted line)
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      points.forEach((p, idx) => {
        const x = xFor(idx);
        const y = yFor(p.gross);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();

      // Net After-Fee Curve (Crisp solid emerald line)
      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      points.forEach((p, idx) => {
        const x = xFor(idx);
        const y = yFor(p.net);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Active Scrubber Crosshair
      const activeIdx =
        hoverCycle !== null ? Math.min(hoverCycle, points.length - 1) : points.length - 1;
      const activePt = points[activeIdx];
      const ax = xFor(activeIdx);
      const ayNet = yFor(activePt.net);
      const ayGross = yFor(activePt.gross);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ax, padTop);
      ctx.lineTo(ax, padTop + plotH);
      ctx.stroke();

      // Gross Marker
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ax, ayGross, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Net Marker
      ctx.fillStyle = "#10B981";
      ctx.beginPath();
      ctx.arc(ax, ayNet, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#121110";
      ctx.lineWidth = 2;
      ctx.stroke();

      // X-Axis Labels
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.font = "10px monospace";
      ctx.textAlign = "left";
      ctx.fillText("CYCLE 0", padLeft, height - 10);
      ctx.textAlign = "center";
      ctx.fillText(
        `CYCLE ${Math.round(cycles / 2)}`,
        padLeft + plotW / 2,
        height - 10
      );
      ctx.textAlign = "right";
      ctx.fillText(`CYCLE ${cycles}`, width - padRight, height - 10);
    };

    draw();

    const observer = new ResizeObserver(draw);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [points, principal, cycles, hoverCycle]);

  const handleScrub = (clientX: number) => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setHoverCycle(Math.round(ratio * (points.length - 1)));
  };

  const resetDefaults = () => {
    setPrincipal(currency === "INR" ? 50000 : 2500);
    setReturnPct(3.5);
    setFeePct(0.45);
    setCycles(30);
    setHoverCycle(null);
  };

  return (
    <div className="rounded-3xl bg-[#121110] text-white border border-white/10 overflow-hidden">
      {/* Header Bar */}
      <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-1 rounded bg-[#c81e1e] font-mono text-[10px] uppercase tracking-[0.2em] font-semibold">
            LAB-03 // LIVE CANVAS
          </span>
          <span className="text-xs sm:text-sm font-semibold text-white">
            Pulse Vault — Compounding & Fee-Drag Simulator
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-white/[0.06] p-0.5 border border-white/10">
            {(["INR", "USD"] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setCurrency(code);
                  setPrincipal(code === "INR" ? 50000 : 2500);
                }}
                className={`px-2.5 py-1 rounded-md font-mono text-[10px] transition-colors cursor-pointer ${
                  currency === code
                    ? "bg-white text-[#121110] font-bold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetDefaults}
            aria-label="Reset parameters"
            className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split: Interactive Canvas Left + Parameter Sliders Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Canvas Stage */}
        <div className="lg:col-span-8 p-5 sm:p-7 space-y-5 border-b lg:border-b-0 lg:border-r border-white/10">
          {/* Live Telemetry Readout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
                Cycle #{inspectedPoint.cycle} Net
              </div>
              <div className="font-display text-lg sm:text-xl font-bold text-emerald-400 tabular-nums mt-1">
                {formatMoney(inspectedPoint.net, currency)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
                Gross (0% Fee)
              </div>
              <div className="font-display text-lg sm:text-xl font-bold text-white tabular-nums mt-1">
                {formatMoney(inspectedPoint.gross, currency)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
                Total Fee Drag
              </div>
              <div className="font-display text-lg sm:text-xl font-bold text-[#ef4444] tabular-nums mt-1">
                -{formatMoney(totalDrag, currency)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
                Net Multiple
              </div>
              <div className="font-display text-lg sm:text-xl font-bold text-white tabular-nums mt-1">
                {netMultiple.toFixed(2)}×
              </div>
            </div>
          </div>

          {/* Interactive Retina HTML5 Canvas */}
          <div
            ref={canvasWrapRef}
            onPointerMove={(e) => handleScrub(e.clientX)}
            onPointerLeave={() => setHoverCycle(null)}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (t) handleScrub(t.clientX);
            }}
            onTouchEnd={() => setHoverCycle(null)}
            className="relative h-[250px] sm:h-[310px] w-full rounded-2xl bg-[#0a0a0c] border border-white/10 cursor-crosshair touch-pan-y"
          >
            <canvas ref={canvasRef} className="block w-full h-full" />
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-white/55">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-[2px] bg-emerald-400" /> Net Equity
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-[2px] border-t border-dashed border-white/50" />{" "}
                Gross Ideal
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2 rounded-xs bg-[#c81e1e]/40" /> Compounded
                Fee Drag
              </span>
            </div>
            <span>Scrub chart to inspect any cycle</span>
          </div>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between space-y-6 bg-white/[0.02]">
          <div className="space-y-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              Live Model Controls
            </div>

            {/* Starting Capital */}
            <label className="block space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/75">Starting Principal</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatMoney(principal, currency)}
                </span>
              </div>
              <input
                type="range"
                min={currency === "INR" ? 5000 : 500}
                max={currency === "INR" ? 500000 : 50000}
                step={currency === "INR" ? 5000 : 500}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full accent-[#c81e1e] cursor-pointer"
              />
            </label>

            {/* Target Return Per Cycle */}
            <label className="block space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/75">Return Per Cycle</span>
                <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                  +{returnPct.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={12}
                step={0.5}
                value={returnPct}
                onChange={(e) => setReturnPct(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </label>

            {/* Exchange Fee Drag */}
            <label className="block space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/75">Fee / Slippage Per Cycle</span>
                <span className="font-mono font-semibold text-[#ef4444] tabular-nums">
                  {feePct.toFixed(2)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2.5}
                step={0.05}
                value={feePct}
                onChange={(e) => setFeePct(Number(e.target.value))}
                className="w-full accent-[#c81e1e] cursor-pointer"
              />
            </label>

            {/* Cycles */}
            <label className="block space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/75">Compounding Cycles</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {cycles} Cycles
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={1}
                value={cycles}
                onChange={(e) => setCycles(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </label>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ef4444]">
              Why We Built This
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Rendered natively via HTML5 Canvas with zero external charting
              libraries—keeping mobile bundle size tiny while maintaining
              instantaneous slider feedback.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}