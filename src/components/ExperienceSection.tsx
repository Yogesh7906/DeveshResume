"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, FlaskConical, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const [astraTab, setAstraTab] = useState(0);
  const [hospitalTab, setHospitalTab] = useState(0);

  const astraExp = EXPERIENCES[0];
  const hospitalExp = EXPERIENCES[1];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".exp-clip-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const activeAstraPhase = astraExp.focusPhases[astraTab];
  const activeHospitalPhase = hospitalExp.focusPhases[hospitalTab];

  return (
    <div id="experience" ref={containerRef}>
      {/* ============================================================
          TRAINING 01 — ASTRA LIFECARE (WARM IVORY EDITORIAL SHOWCASE)
         ============================================================ */}
      <section
        id="experience-astra"
        data-section-id="astra-lifecare"
        data-nav-target="experience"
        className="bg-[#f5f3ee] text-[#141413] px-5 pt-24 pb-28 sm:px-10 sm:pt-32 sm:pb-36 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#141413]/12 pb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6e6c66]">
                02 — EXPERIENCE & TRAINING
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6.8vw,6.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
                INDUSTRIAL &
                <span className="block">
                  CLINICAL EXPOSURE<span className="text-[#1f5eff]">.</span>
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() => scrollTo("#experience-astra")}
                className="rounded-full border border-[#141413] bg-[#141413] px-4 py-2 text-[#f5f3ee]"
              >
                01 · ASTRA LIFECARE
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#experience-maheshwari")}
                className="rounded-full border border-[#141413]/20 px-4 py-2 text-[#141413]/75 transition-colors hover:border-[#1f5eff] hover:text-[#1f5eff]"
              >
                02 · MAHESHWARI HOSPITAL
              </button>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
            {/* Left: Visual Concept Stage (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141413]/12 pb-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <FlaskConical className="h-3.5 w-3.5 text-[#1f5eff]" />
                  <span>Pharmaceutical GMP & QA Study</span>
                </div>
                <div className="flex items-center gap-2">
                  {astraExp.focusPhases.map((phase, idx) => (
                    <button
                      key={phase.tabId}
                      type="button"
                      onClick={() => setAstraTab(idx)}
                      className={`rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        astraTab === idx
                          ? "bg-[#141413] text-[#f5f3ee]"
                          : "border border-[#141413]/20 text-[#141413]/70 hover:border-[#141413]"
                      }`}
                    >
                      {phase.tabLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div
                data-cursor="GMP QA"
                className="exp-clip-frame group relative mt-4 aspect-[4/3] w-full overflow-hidden bg-[#ece8df]"
              >
                <Image
                  src={astraExp.imageSrc}
                  alt={astraExp.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-[#f5f3ee]/30 bg-[#141413]/82 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f5f3ee] backdrop-blur-sm">
                  {activeAstraPhase.kicker}
                </div>
              </div>

              {/* Interactive Focus Architecture Strip */}
              <div className="mt-4 border border-[#141413]/12 bg-[#ece8df]/70 p-5">
                <div className="flex items-center justify-between border-b border-[#141413]/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6e6c66]">
                  <span>{activeAstraPhase.headline}</span>
                  <span className="text-[#1f5eff]">{astraExp.location}</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAstraPhase.tabId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3"
                  >
                    {activeAstraPhase.steps.map((s) => (
                      <div key={s.label} className="border-t border-[#141413]/15 pt-2.5">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6e6c66]">
                          {s.label}
                        </span>
                        <span className="mt-1 block text-xs font-medium text-[#141413]">
                          {s.value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="mt-3 flex items-start gap-2 font-mono text-[11px] leading-relaxed text-[#6e6c66]">
                <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f5eff]" />
                <span>{astraExp.visualDisclaimer}</span>
              </p>
            </div>

            {/* Right: Verified Responsibilities & Learning (5 cols) */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/12 pb-4 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#1f5eff]">TRAINING {astraExp.index}</span>
                  <span className="tabular-nums text-[#6e6c66]">{astraExp.period}</span>
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.95rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em]">
                  {astraExp.company}
                </h3>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-2xl italic text-[#1f5eff]">
                    {astraExp.role}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#6e6c66]">
                    <MapPin className="h-3 w-3" />
                    {astraExp.location}
                  </span>
                </div>

                <p className="mt-6 text-base leading-[1.7] text-[#141413]/82 sm:text-lg">
                  {astraExp.summary}
                </p>

                <div className="mt-8 border-t border-[#141413]/12 pt-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6e6c66]">
                    RESPONSIBILITIES & LEARNING
                  </span>
                  <ul className="mt-4 divide-y divide-[#141413]/10">
                    {astraExp.responsibilities.map((item, idx) => (
                      <li
                        key={item}
                        className="group flex items-start gap-4 py-3 transition-colors hover:text-[#1f5eff]"
                      >
                        <span className="font-mono text-xs tabular-nums text-[#6e6c66] group-hover:text-[#1f5eff]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-[#141413] sm:text-[15px]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[#141413]/12 pt-6">
                {astraExp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#141413]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e6c66]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TRAINING 02 — MAHESHWARI HOSPITAL (CHARCOAL SHOWCASE)
         ============================================================ */}
      <section
        id="experience-maheshwari"
        data-section-id="maheshwari-hospital"
        data-nav-target="experience"
        className="bg-[#141413] text-[#f5f3ee] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Clinical Scope & Responsibilities (5 cols) */}
            <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f3ee]/14 pb-4 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#1f5eff]">TRAINING {hospitalExp.index}</span>
                  <span className="tabular-nums text-[#9b9890]">{hospitalExp.period}</span>
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.85rem,3.3vw,3.1rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] text-[#f5f3ee]">
                  {hospitalExp.company}
                </h3>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-2xl italic text-[#1f5eff]">
                    {hospitalExp.role}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#9b9890]">
                    <MapPin className="h-3 w-3" />
                    {hospitalExp.location}
                  </span>
                </div>

                <p className="mt-6 text-base leading-[1.7] text-[#f5f3ee]/80 sm:text-lg">
                  {hospitalExp.summary}
                </p>

                <div className="mt-8 border-t border-[#f5f3ee]/14 pt-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9b9890]">
                    RESPONSIBILITIES & LEARNING
                  </span>
                  <ul className="mt-4 divide-y divide-[#f5f3ee]/10">
                    {hospitalExp.responsibilities.map((item, idx) => (
                      <li key={item} className="flex items-start gap-4 py-3">
                        <span className="font-mono text-xs tabular-nums text-[#1f5eff]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-[#f5f3ee]/90 sm:text-[15px]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[#f5f3ee]/14 pt-6">
                {hospitalExp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#f5f3ee]/16 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9b9890]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Clinical Operations Visual Plate (7 cols) */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5f3ee]/14 pb-3">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9b9890]">
                  <Activity className="h-3.5 w-3.5 text-[#1f5eff]" />
                  <span>Emergency & CCU Operations Study</span>
                </span>
                <div className="flex items-center gap-2">
                  {hospitalExp.focusPhases.map((phase, idx) => (
                    <button
                      key={phase.tabId}
                      type="button"
                      onClick={() => setHospitalTab(idx)}
                      className={`rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        hospitalTab === idx
                          ? "bg-[#1f5eff] text-[#f5f3ee]"
                          : "border border-[#f5f3ee]/20 text-[#9b9890] hover:text-[#f5f3ee]"
                      }`}
                    >
                      {phase.tabLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div
                data-cursor="CLINICAL"
                className="exp-clip-frame group relative mt-4 aspect-[4/3] w-full overflow-hidden bg-[#0e0e0d]"
              >
                <Image
                  src={hospitalExp.imageSrc}
                  alt={hospitalExp.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 border border-[#f5f3ee]/16 bg-[#0b0b0a]/82 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f5f3ee]">
                    {activeHospitalPhase.kicker} · {activeHospitalPhase.headline}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1f5eff]">
                    JUN – AUG 2024
                  </span>
                </div>
              </div>

              <div className="mt-4 border border-[#f5f3ee]/14 bg-[#0e0e0d] p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHospitalPhase.tabId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                  >
                    {activeHospitalPhase.steps.map((s) => (
                      <div key={s.label} className="border-t border-[#1f5eff]/50 pt-2.5">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9b9890]">
                          {s.label}
                        </span>
                        <span className="mt-1 block text-xs font-medium text-[#f5f3ee]">
                          {s.value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="mt-3 flex items-start gap-2 font-mono text-[11px] leading-relaxed text-[#9b9890]">
                <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f5eff]" />
                <span>{hospitalExp.visualDisclaimer}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
