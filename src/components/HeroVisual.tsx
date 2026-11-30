"use client";

import React, { Component, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_METADATA } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useClientMedia";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <HeroVisualFallback />,
});

function HeroVisualFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 440 440"
        className="h-[88%] w-[88%] opacity-70"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="220"
          r="182"
          stroke="rgba(184,178,166,0.28)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="220"
          cy="220"
          rx="168"
          ry="74"
          transform="rotate(-24 220 220)"
          stroke="#1f5eff"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
      </svg>
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroVisualFallback />;
    }
    return this.props.children;
  }
}

export function HeroVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 9,
      ry: nx * 11,
      gx: (nx + 0.5) * 100,
      gy: (ny + 0.5) * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-full w-full items-center justify-center select-none"
      data-cursor="PORTRAIT"
    >
      {/* Ambient cobalt radial aura behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_52%_48%,rgba(31,94,255,0.22),rgba(14,14,13,0)_62%)]"
      />

      {/* Background 3D WebGL orbital precision rings */}
      <div className="pointer-events-none absolute inset-0">
        <WebGLErrorBoundary>
          <HeroCanvas reducedMotion={reducedMotion} />
        </WebGLErrorBoundary>
      </div>

      {/* Foreground 3D-tilted architectural editorial portrait monolith */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
        style={{
          perspective: "1100px",
        }}
      >
        <div
          className="relative w-[225px] sm:w-[275px] lg:w-[310px] xl:w-[345px] border border-[#f5f3ee]/22 bg-[#141413]/95 p-2 shadow-[0_32px_90px_rgba(0,0,0,0.72)] transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: reducedMotion
              ? undefined
              : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Subtle top specular reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(245, 243, 238, 0.14), transparent 56%)`,
            }}
          />

          {/* Architectural corner crosshair ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 -top-2 h-3 w-3 border-l border-t border-[#1f5eff]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -right-2 h-3 w-3 border-b border-r border-[#1f5eff]"
          />

          {/* Portrait frame (cropped cleanly to highlight face & suit and exclude bottom corner mark) */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1e1e1c]">
            <Image
              src={SITE_METADATA.portraitSrc}
              alt={SITE_METADATA.portraitAlt}
              fill
              priority
              sizes="(max-width: 640px) 225px, (max-width: 1024px) 275px, 345px"
              className="object-cover object-[50%_12%] scale-[1.07] contrast-[1.03] saturate-[0.95]"
            />

            {/* Subtle editorial dark gradient vignette along bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0e0d]/70 via-transparent to-[#0e0e0d]/15"
            />

            {/* Crisp bottom overlay plate inside portrait */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 border border-[#f5f3ee]/18 bg-[#0e0e0d]/82 px-2.5 py-1.5 backdrop-blur-md">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f5eff]" />
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#f5f3ee] sm:text-[10px] sm:tracking-[0.16em]">
                  DEVESH BADHOTIYA
                </span>
              </div>
              <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-[#9b9890] sm:text-[10px] sm:tracking-[0.14em]">
                <span className="hidden sm:inline">MBA · </span>B.PHARM
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
