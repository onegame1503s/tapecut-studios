// src/components/brand/TapecutLogo3D.tsx
"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const BLADE_PATH = "M 54 224 Q 114 114 186 18 Q 130 128 54 224 Z";
const T_BAR_PATH = "M 26 44 H 158 V 68 H 26 Z";
const T_STEM_PATH = "M 66 64 H 92 V 206 H 66 Z";
const S_CURVE_PATH =
  "M 196 86 C 180 62, 146 62, 136 86 C 128 106, 152 115, 174 126 C 204 142, 198 184, 152 192 C 122 197, 98 184, 88 166";

const CLIP_T_POINTS = "0,0 185,0 35,240 0,240";
const CLIP_S_POINTS = "207,0 240,0 240,240 58,240";

interface TapecutMarkProps {
  className?: string;
  size?: number;
  animate?: boolean;
  variant?: "light" | "dark";
}

export function TapecutMark({
  className,
  size = 38,
  variant = "light",
}: TapecutMarkProps) {
  const uid = useId().replace(/:/g, "");
  const clipT = `tc-mark-t-${uid}`;
  const clipS = `tc-mark-s-${uid}`;
  const primaryFill = variant === "light" ? "#141312" : "#FFFFFF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 select-none overflow-visible", className)}
      aria-label="Tapecut Studios Monogram"
    >
      <defs>
        <clipPath id={clipT}>
          <polygon points={CLIP_T_POINTS} />
        </clipPath>
        <clipPath id={clipS}>
          <polygon points={CLIP_S_POINTS} />
        </clipPath>
      </defs>

      <g transform="translate(5 3)" opacity={0.95}>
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
      </g>

      <g clipPath={`url(#${clipT})`} fill={primaryFill}>
        <path d={T_BAR_PATH} />
        <path d={T_STEM_PATH} />
      </g>

      <g clipPath={`url(#${clipS})`}>
        <path
          d={S_CURVE_PATH}
          stroke={primaryFill}
          strokeWidth="25"
          strokeLinecap="butt"
          fill="none"
        />
      </g>

      <path d={BLADE_PATH} fill={primaryFill} />
    </svg>
  );
}

interface TapecutLogo3DProps {
  className?: string;
  showHint?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Pure GPU-Composited Unbounded 3D Sculpture.
 * Zero Framer Motion overhead, zero SVG repainting, auto-sleeps at 0% CPU when idle.
 */
export function TapecutLogo3D({
  className,
  showHint = true,
  size = "lg",
}: TapecutLogo3DProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const crimsonLayerRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);

  const [sliced, setSliced] = useState(false);
  const sliceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;
    let visible = true;

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "80px" }
    );
    if (wrapperRef.current) observer.observe(wrapperRef.current);

    const step = () => {
      currX += (targetX - currX) * 0.14;
      currY += (targetY - currY) * 0.14;

      const stage = stageRef.current;
      if (stage) {
        const rotY = currX * 48;
        const rotX = -currY * 40;
        const tx = currX * 16;
        const ty = currY * 12;
        stage.style.transform = `perspective(1000px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      const crimson = crimsonLayerRef.current;
      if (crimson) {
        const cx = -currX * 22;
        const cy = -currY * 18;
        crimson.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, -16px)`;
      }

      const shadow = shadowRef.current;
      if (shadow) {
        const sx = -currX * 36;
        shadow.style.transform = `translate3d(${sx.toFixed(2)}px, 0, 0)`;
      }

      if (Math.abs(targetX - currX) > 0.001 || Math.abs(targetY - currY) > 0.001) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const kick = (clientX: number, clientY: number) => {
      if (!visible) return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      targetX = Math.max(-0.5, Math.min(0.5, clientX / vw - 0.5));
      targetY = Math.max(-0.5, Math.min(0.5, clientY / vh - 0.5));
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e: PointerEvent) => kick(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) kick(t.clientX, t.clientY);
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(step);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (sliceTimerRef.current) window.clearTimeout(sliceTimerRef.current);
    };
  }, []);

  const triggerSlice = useCallback(() => {
    setSliced(true);
    if (sliceTimerRef.current) window.clearTimeout(sliceTimerRef.current);
    sliceTimerRef.current = window.setTimeout(() => setSliced(false), 260);
  }, []);

  const sizeClasses = {
    sm: "w-44 h-44 sm:w-52 sm:h-52",
    md: "w-56 h-56 sm:w-68 sm:h-68",
    lg: "w-60 h-60 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px]",
  }[size];

  const clipT = `tc-gpu-t-${uid}`;
  const clipS = `tc-gpu-s-${uid}`;

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative flex flex-col items-center justify-center select-none",
        className
      )}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label="Interactive Tapecut Studios Emblem — click or tap to slice"
        onClick={triggerSlice}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerSlice();
          }
        }}
        className={cn(
          "relative flex items-center justify-center cursor-pointer focus:outline-none",
          sizeClasses
        )}
      >
        {/* 3D Tilting GPU Container */}
        <div
          ref={stageRef}
          style={{
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          className="relative w-[86%] h-[86%] flex items-center justify-center"
        >
          {/* Cached GPU Layer 1: Extruded Crimson Depth */}
          <div
            ref={crimsonLayerRef}
            style={{
              transform: "translate3d(0, 0, -16px)",
              willChange: "transform",
              backfaceVisibility: "hidden",
            }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full overflow-visible">
              <defs>
                <clipPath id={`${clipT}-r`}>
                  <polygon points={CLIP_T_POINTS} />
                </clipPath>
                <clipPath id={`${clipS}-r`}>
                  <polygon points={CLIP_S_POINTS} />
                </clipPath>
              </defs>
              <g transform="translate(7 4.5)">
                <g clipPath={`url(#${clipT}-r)`} fill="#C81E1E">
                  <path d={T_BAR_PATH} />
                  <path d={T_STEM_PATH} />
                </g>
                <g clipPath={`url(#${clipS}-r)`}>
                  <path
                    d={S_CURVE_PATH}
                    stroke="#C81E1E"
                    strokeWidth="26"
                    strokeLinecap="butt"
                    fill="none"
                  />
                </g>
                <path d={BLADE_PATH} fill="#991B1B" />
              </g>
            </svg>
          </div>

          {/* Cached GPU Layer 2A: Left T-Half (Pure CSS GPU transform on click) */}
          <div
            style={{
              transform: sliced
                ? "translate3d(-13px, -7px, 14px)"
                : "translate3d(0, 0, 14px)",
              transition: "transform 280ms cubic-bezier(0.19, 1, 0.22, 1)",
              willChange: "transform",
            }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full overflow-visible">
              <defs>
                <clipPath id={clipT}>
                  <polygon points={CLIP_T_POINTS} />
                </clipPath>
              </defs>
              <g clipPath={`url(#${clipT})`} fill="#141312">
                <path d={T_BAR_PATH} />
                <path d={T_STEM_PATH} />
              </g>
            </svg>
          </div>

          {/* Cached GPU Layer 2B: Right S-Half (Pure CSS GPU transform on click) */}
          <div
            style={{
              transform: sliced
                ? "translate3d(13px, 7px, 14px)"
                : "translate3d(0, 0, 14px)",
              transition: "transform 280ms cubic-bezier(0.19, 1, 0.22, 1)",
              willChange: "transform",
            }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full overflow-visible">
              <defs>
                <clipPath id={clipS}>
                  <polygon points={CLIP_S_POINTS} />
                </clipPath>
              </defs>
              <g clipPath={`url(#${clipS})`}>
                <path
                  d={S_CURVE_PATH}
                  stroke="#141312"
                  strokeWidth="26"
                  strokeLinecap="butt"
                  fill="none"
                />
              </g>
            </svg>
          </div>

          {/* Cached GPU Layer 2C: Center Razor Blade */}
          <div
            style={{
              transform: sliced
                ? "translate3d(0, 0, 20px) scale(1.06)"
                : "translate3d(0, 0, 18px) scale(1)",
              transition: "transform 260ms cubic-bezier(0.19, 1, 0.22, 1)",
              willChange: "transform",
            }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full overflow-visible">
              <path d={BLADE_PATH} fill={sliced ? "#C81E1E" : "#141312"} />
            </svg>
          </div>
        </div>

        {/* Zero-Blur Floor Shadow */}
        <div
          ref={shadowRef}
          style={{
            willChange: "transform",
            background:
              "radial-gradient(closest-side, rgba(20,19,18,0.14), rgba(20,19,18,0) 100%)",
          }}
          className="pointer-events-none absolute -bottom-3 w-[66%] h-7"
        />
      </div>
    </div>
  );
}

export default TapecutLogo3D;