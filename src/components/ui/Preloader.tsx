// src/components/ui/Preloader.tsx
"use client";

import React, { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";

const PRELOADER_SESSION_KEY = "tc_flagship_intro_seen_v5";

const EASE_PRECISION = [0.19, 1, 0.22, 1] as const;
const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

const BLADE_PATH = "M 54 224 Q 114 114 186 18 Q 130 128 54 224 Z";
const T_BAR_PATH = "M 26 44 H 158 V 68 H 26 Z";
const T_STEM_PATH = "M 66 64 H 92 V 206 H 66 Z";
const S_CURVE_PATH =
  "M 196 86 C 180 62, 146 62, 136 86 C 128 106, 152 115, 174 126 C 204 142, 198 184, 152 192 C 122 197, 98 184, 88 166";

const CLIP_T_POINTS = "0,0 185,0 35,240 0,240";
const CLIP_S_POINTS = "207,0 240,0 240,240 58,240";

type Stage = "checking" | "playing" | "exiting" | "done";

export function Preloader() {
  const uid = useId().replace(/:/g, "");
  const [stage, setStage] = useState<Stage>("checking");
  const [progress, setProgress] = useState(0);

  const skipIntro = () => {
    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setStage("done");
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setStage("done");
      return;
    }

    setStage("playing");

    const start = performance.now();
    const countDuration = 1750;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / countDuration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      setProgress(100);
      setStage("exiting");
    }, 1950);

    const doneTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      } catch {
        // ignore
      }
      setStage("done");
    }, 2700);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (stage === "checking" || stage === "done") return null;

  const isExiting = stage === "exiting";
  const clipT = `tc-pre-t-${uid}`;
  const clipS = `tc-pre-s-${uid}`;

  return (
    <motion.div
      initial={{ y: "0%" }}
      animate={{ y: isExiting ? "-100%" : "0%" }}
      transition={{ duration: 0.75, ease: EASE_CURTAIN }}
      className="fixed inset-0 z-[100] bg-[#f9f8f6] text-[#111113] flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden border-b border-[#e4e1da]"
      aria-label="Tapecut Studios Intro"
    >
      {/* Top Minimal Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717a]"
      >
        <span>Tapecut Studios</span>
        <span>New Delhi • Global</span>
      </motion.div>

      {/* Center Architectural Emblem */}
      <motion.div
        animate={{
          opacity: isExiting ? 0 : 1,
          y: isExiting ? -16 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeIn" }}
        className="flex flex-col items-center justify-center my-auto"
      >
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 overflow-visible">
          <svg
            viewBox="0 0 240 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <clipPath id={clipT}>
                <polygon points={CLIP_T_POINTS} />
              </clipPath>
              <clipPath id={clipS}>
                <polygon points={CLIP_S_POINTS} />
              </clipPath>
            </defs>

            <motion.g
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: 5.5, y: 3, opacity: 0.94 }}
              transition={{ duration: 0.6, delay: 0.52, ease: EASE_PRECISION }}
            >
              <g clipPath={`url(#${clipT})`} fill="#C81E1E">
                <path d={T_BAR_PATH} />
                <path d={T_STEM_PATH} />
              </g>
              <g clipPath={`url(#${clipS})`}>
                <path
                  d={S_CURVE_PATH}
                  stroke="#C81E1E"
                  strokeWidth="25"
                  strokeLinecap="butt"
                  fill="none"
                />
              </g>
              <path d={BLADE_PATH} fill="#991B1B" />
            </motion.g>

            <motion.g
              clipPath={`url(#${clipT})`}
              fill="#111113"
              initial={{ x: -16, y: -10, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.68, delay: 0.25, ease: EASE_PRECISION }}
            >
              <path d={T_BAR_PATH} />
              <path d={T_STEM_PATH} />
            </motion.g>

            <motion.g
              clipPath={`url(#${clipS})`}
              initial={{ x: 16, y: 10, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.68, delay: 0.3, ease: EASE_PRECISION }}
            >
              <path
                d={S_CURVE_PATH}
                stroke="#111113"
                strokeWidth="25"
                strokeLinecap="butt"
                fill="none"
              />
            </motion.g>

            <motion.path
              d={BLADE_PATH}
              fill="#111113"
              initial={{ opacity: 0, scale: 0.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_PRECISION }}
              style={{ transformOrigin: "120px 121px" }}
            />
          </svg>
        </div>

        <div className="mt-7 text-center space-y-2">
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.68, delay: 0.58, ease: EASE_PRECISION }}
              className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.34em] text-[#111113] pl-[0.34em]"
            >
              Tapecut Studios
            </motion.div>
          </div>
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.74, ease: EASE_PRECISION }}
              className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#71717a]"
            >
              Digital Engineering & Product Architecture
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Quiet Bottom Hairline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717a]">
          <button
            type="button"
            onClick={skipIntro}
            className="hover:text-[#111113] transition-colors"
          >
            tapecut.info
          </button>
          <span className="text-[#111113] font-semibold tabular-nums">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>

        <div className="h-[1.5px] w-full bg-[#e4e1da] overflow-hidden">
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-[#111113]/50 via-[#111113] to-[#c81e1e] transition-[width] duration-75"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Preloader;