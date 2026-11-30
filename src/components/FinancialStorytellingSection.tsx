"use client";

import React, { useMemo, useState } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CampaignScenarioKey,
  SAMPLE_CAMPAIGN_FUNNEL,
  SAMPLE_DISTRIBUTION_DATA,
  SAMPLE_SEGMENT_MIX,
} from "@/data/portfolio";
import { useIsClient } from "@/lib/useClientMedia";

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

function EditorialChartTooltip({
  active,
  payload,
  label,
  unitSuffix = "",
}: {
  active?: boolean;
  payload?: readonly TooltipEntry[];
  label?: string | number;
  unitSuffix?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="border border-[#f5f3ee]/20 bg-[#141413] px-4 py-3 text-[#f5f3ee] shadow-xl">
      <div className="border-b border-[#f5f3ee]/14 pb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9890]">
        {label} · HYPOTHETICAL SAMPLE
      </div>
      <div className="mt-2 space-y-1.5">
        {payload.map((entry, idx) => {
          if (entry.value === null || entry.value === undefined) return null;
          return (
            <div
              key={`${entry.name}-${idx}`}
              className="flex items-center justify-between gap-6 font-mono text-xs"
            >
              <span className="flex items-center gap-2 text-[#f5f3ee]/80">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: entry.color ?? "#1f5eff" }}
                />
                <span>{entry.name}</span>
              </span>
              <span className="tabular-nums font-medium text-[#f5f3ee]">
                {entry.value}
                {unitSuffix}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FinancialStorytellingSection() {
  const mounted = useIsClient();

  // Exhibit A state (Segment Mix)
  const [tierFilter, setTierFilter] = useState<"ALL" | "Primary" | "Secondary">("ALL");
  const [segmentMetric, setSegmentMetric] = useState<"reach" | "awareness" | "delta">(
    "reach"
  );

  // Exhibit B state (Digital Campaign Funnel)
  const [campaignPhase, setCampaignPhase] = useState<"FULL" | "Launch" | "Scale">("FULL");
  const [campaignScenario, setCampaignScenario] =
    useState<CampaignScenarioKey>("balanced");

  // Exhibit C state (Pharma Distribution Channel Analysis)
  const [distFocus, setDistFocus] = useState<"all" | "retail">("all");

  const filteredSegmentData = useMemo(() => {
    if (tierFilter === "ALL") return [...SAMPLE_SEGMENT_MIX];
    return SAMPLE_SEGMENT_MIX.filter((d) => d.tier === tierFilter);
  }, [tierFilter]);

  const segmentTotals = useMemo(() => {
    const avgPlanned = Math.round(
      filteredSegmentData.reduce((a, b) => a + b.plannedReachIndex, 0) /
        filteredSegmentData.length
    );
    const avgIllustrative = Math.round(
      filteredSegmentData.reduce((a, b) => a + b.illustrativeAdoptionIndex, 0) /
        filteredSegmentData.length
    );
    const netDelta = avgIllustrative - avgPlanned;
    const avgAwareness = Math.round(
      filteredSegmentData.reduce((a, b) => a + b.awarenessScore, 0) /
        filteredSegmentData.length
    );
    return { avgPlanned, avgIllustrative, netDelta, avgAwareness };
  }, [filteredSegmentData]);

  const filteredFunnelData = useMemo(() => {
    const slice =
      campaignPhase === "FULL"
        ? SAMPLE_CAMPAIGN_FUNNEL
        : SAMPLE_CAMPAIGN_FUNNEL.filter((d) => d.phase === campaignPhase);

    return slice.map((d) => ({
      week: d.week,
      reachBaseline: d.reachBaseline,
      engagementTrend:
        campaignScenario === "awareness"
          ? d.engagementAwareness
          : campaignScenario === "conversion"
            ? d.engagementConversion
            : d.engagementBalanced,
      conversionIndex: d.conversionIndex,
    }));
  }, [campaignPhase, campaignScenario]);

  const distSummary = useMemo(() => {
    const totalDist = SAMPLE_DISTRIBUTION_DATA.reduce((a, b) => a + b.distributorUnits, 0);
    const totalHosp = SAMPLE_DISTRIBUTION_DATA.reduce((a, b) => a + b.hospitalUnits, 0);
    const totalRetail = SAMPLE_DISTRIBUTION_DATA.reduce((a, b) => a + b.retailVelocity, 0);
    const hospitalShare = ((totalHosp / (totalDist + totalHosp)) * 100).toFixed(1);
    return { totalDist, totalHosp, totalRetail, hospitalShare };
  }, []);

  return (
    <section
      id="visual-storytelling"
      data-section-id="visual-storytelling"
      data-nav-target="projects"
      className="bg-[#f5f3ee] text-[#141413] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#141413]/12 pb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6e6c66]">
              05 — ANALYTICAL MARKETING EXHIBITS
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6.5vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
              ILLUSTRATIVE
              <span className="block">
                <span className="font-serif font-normal italic lowercase tracking-tight text-[#1f5eff]">
                  strategy
                </span>{" "}
                MODELS.
              </span>
            </h2>
          </div>

          <div className="max-w-md border border-[#1f5eff]/35 bg-[#ece8df] px-4 py-3">
            <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1f5eff]">
              <span className="h-2 w-2 rounded-full bg-[#1f5eff]" />
              ILLUSTRATIVE SAMPLE DATA · ACADEMIC DEMONSTRATION
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[#141413]/78">
              Interactive sample models supporting the proposed MBA Marketing projects above
              (STP targeting, digital campaign funnel KPIs, and pharma channel movement)—not
              actual employer or real-world commercial figures.
            </p>
          </div>
        </div>

        {/* EXHIBIT A: HEALTHCARE SEGMENT & STP TARGETING MODEL */}
        <article className="mt-16 border border-[#141413]/12 bg-[#ece8df]/45 p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#141413]/12 pb-6">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#1f5eff]">EXHIBIT A · PROJECTS 01 &amp; 02</span>
                <span className="text-[#6e6c66]">/</span>
                <span className="text-[#6e6c66]">ILLUSTRATIVE SAMPLE DATA</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
                HEALTHCARE SEGMENT &amp; ADOPTION MIX
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6e6c66]">
                Hypothetical STP market segmentation index comparing baseline target reach against
                illustrative adoption scores across pharmaceutical &amp; clinical buyer channels.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="inline-flex border border-[#141413]/15 bg-[#f5f3ee] p-1">
                {(["reach", "awareness", "delta"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSegmentMetric(mode)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      segmentMetric === mode
                        ? "bg-[#141413] text-[#f5f3ee]"
                        : "text-[#6e6c66] hover:text-[#141413]"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <div className="inline-flex border border-[#141413]/15 bg-[#f5f3ee] p-1">
                {(["ALL", "Primary", "Secondary"] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      tierFilter === tier
                        ? "bg-[#1f5eff] text-[#f5f3ee]"
                        : "text-[#6e6c66] hover:text-[#141413]"
                    }`}
                  >
                    {tier === "ALL" ? "All Tiers" : tier}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
              <div className="border border-[#141413]/12 bg-[#f5f3ee] p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6e6c66]">
                  AVG TARGET ADOPTION INDEX (SAMPLE)
                </span>
                <p className="mt-2 font-display text-3xl font-extrabold tabular-nums text-[#141413]">
                  {segmentTotals.avgIllustrative} / 100
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-[#6e6c66]">
                  vs {segmentTotals.avgPlanned} baseline reach index
                </p>
              </div>

              <div className="border border-[#141413]/12 bg-[#f5f3ee] p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6e6c66]">
                  CHANNEL UPLIFT DELTA (SAMPLE)
                </span>
                <p className="mt-2 font-display text-3xl font-extrabold tabular-nums text-[#1f5eff]">
                  {segmentTotals.netDelta >= 0 ? "+" : ""}
                  {segmentTotals.netDelta} pts
                </p>
                <p className="mt-1 font-mono text-xs text-[#6e6c66]">
                  Hypothetical STP prioritization spread
                </p>
              </div>

              <div className="col-span-2 border border-[#141413]/12 bg-[#f5f3ee] p-5 lg:col-span-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6e6c66]">
                  BRAND AWARENESS SCORE (SAMPLE)
                </span>
                <p className="mt-2 font-display text-3xl font-extrabold tabular-nums text-[#141413]">
                  {segmentTotals.avgAwareness}%
                </p>
                <p className="mt-1 font-mono text-xs text-[#6e6c66]">
                  Across {filteredSegmentData.length} sample buyer segments
                </p>
              </div>
            </div>

            <div className="border border-[#141413]/12 bg-[#f5f3ee] p-4 sm:p-6 lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6e6c66]">
                <span>
                  {segmentMetric === "reach"
                    ? "Target Reach vs Illustrative Adoption Index"
                    : segmentMetric === "awareness"
                      ? "Segment Awareness Benchmark (%)"
                      : "Segment Growth Delta (Index Pts)"}
                </span>
                <span className="text-[#1f5eff]">SAMPLE MODEL · {tierFilter}</span>
              </div>

              <div className="h-[320px] w-full min-w-0">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={filteredSegmentData}
                      margin={{ top: 12, right: 12, left: -8, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(20,20,19,0.1)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="segment"
                        tick={{ fill: "#6e6c66", fontSize: 10, fontFamily: "monospace" }}
                        axisLine={{ stroke: "rgba(20,20,19,0.18)" }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#6e6c66", fontSize: 11, fontFamily: "monospace" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        content={<EditorialChartTooltip />}
                        cursor={{ fill: "rgba(31, 94, 255, 0.06)" }}
                      />
                      {segmentMetric === "delta" ? (
                        <>
                          <ReferenceLine y={0} stroke="#141413" strokeWidth={1} />
                          <Bar dataKey="growthDelta" name="Growth Delta" radius={[2, 2, 0, 0]}>
                            {filteredSegmentData.map((entry, idx) => (
                              <Cell
                                key={idx}
                                fill={entry.growthDelta >= 0 ? "#1f5eff" : "#141413"}
                              />
                            ))}
                          </Bar>
                        </>
                      ) : segmentMetric === "reach" ? (
                        <>
                          <Bar
                            dataKey="plannedReachIndex"
                            name="Planned Reach"
                            fill="#b8b2a6"
                            radius={[2, 2, 0, 0]}
                          />
                          <Bar
                            dataKey="illustrativeAdoptionIndex"
                            name="Adoption Index"
                            fill="#141413"
                            radius={[2, 2, 0, 0]}
                          />
                        </>
                      ) : (
                        <Bar
                          dataKey="awarenessScore"
                          name="Awareness Score"
                          fill="#1f5eff"
                          radius={[2, 2, 0, 0]}
                        />
                      )}
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full bg-[#ece8df]/40" />
                )}
              </div>
            </div>
          </div>
        </article>

        {/* EXHIBIT B & EXHIBIT C */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* EXHIBIT B: DIGITAL MARKETING CAMPAIGN FUNNEL */}
          <article className="border border-[#141413]/12 bg-[#141413] p-6 text-[#f5f3ee] sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f5f3ee]/14 pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-[#1f5eff]">EXHIBIT B · PROJECT 04</span>
                  <span className="text-[#9b9890]">· SAMPLE KPI FUNNEL</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                  DIGITAL CAMPAIGN TRAJECTORY
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["awareness", "balanced", "conversion"] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setCampaignScenario(sc)}
                    className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      campaignScenario === sc
                        ? "border-[#1f5eff] bg-[#1f5eff] text-[#f5f3ee]"
                        : "border-[#f5f3ee]/20 text-[#9b9890] hover:text-[#f5f3ee]"
                    }`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9b9890]">
                Reach, Engagement &amp; Conversion Index
              </span>
              <div className="inline-flex border border-[#f5f3ee]/15 bg-[#0e0e0d] p-0.5">
                {(
                  [
                    ["FULL", "W01–W08"],
                    ["Launch", "Launch W01–W04"],
                    ["Scale", "Scale W05–W08"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCampaignPhase(key)}
                    className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      campaignPhase === key
                        ? "bg-[#f5f3ee] text-[#141413]"
                        : "text-[#9b9890] hover:text-[#f5f3ee]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 h-[300px] w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={filteredFunnelData}
                    margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(245,243,238,0.1)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="week"
                      tick={{ fill: "#9b9890", fontSize: 10, fontFamily: "monospace" }}
                      axisLine={{ stroke: "rgba(245,243,238,0.18)" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#9b9890", fontSize: 10, fontFamily: "monospace" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<EditorialChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="engagementTrend"
                      name={`Engagement (${campaignScenario})`}
                      stroke="#1f5eff"
                      strokeWidth={2}
                      fill="#1f5eff"
                      fillOpacity={0.18}
                    />
                    <Line
                      type="monotone"
                      dataKey="reachBaseline"
                      name="Audience Reach Index"
                      stroke="#f5f3ee"
                      strokeWidth={2.2}
                      dot={{ r: 3, fill: "#f5f3ee" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="conversionIndex"
                      name="Conversion Index"
                      stroke="#b8b2a6"
                      strokeWidth={1.6}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full bg-[#0e0e0d]" />
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f3ee]/12 pt-4 font-mono text-[11px] text-[#9b9890]">
              <span>Mode: {campaignScenario.toUpperCase()}</span>
              <span>Illustrative Sample Funnel Series</span>
            </div>
          </article>

          {/* EXHIBIT C: PHARMA SALES & DISTRIBUTION ANALYSIS */}
          <article className="border border-[#141413]/12 bg-[#ece8df]/65 p-6 text-[#141413] sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#141413]/12 pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-[#1f5eff]">EXHIBIT C · PROJECT 05</span>
                  <span className="text-[#6e6c66]">· SAMPLE CHANNEL DATA</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                  PHARMA CHANNEL DISTRIBUTION
                </h3>
              </div>

              <div className="inline-flex border border-[#141413]/15 bg-[#f5f3ee] p-0.5">
                {(
                  [
                    ["all", "All Tiers"],
                    ["retail", "Retail Pull Focus"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDistFocus(key)}
                    className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      distFocus === key
                        ? "bg-[#141413] text-[#f5f3ee]"
                        : "text-[#6e6c66] hover:text-[#141413]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="border border-[#141413]/12 bg-[#f5f3ee] p-3">
                <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-[#6e6c66]">
                  STOCKIST UNITS
                </span>
                <span className="mt-1 block font-display text-xl font-extrabold tabular-nums text-[#141413] sm:text-2xl">
                  {distSummary.totalDist.toLocaleString()}
                </span>
              </div>
              <div className="border border-[#141413]/12 bg-[#f5f3ee] p-3">
                <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-[#6e6c66]">
                  HOSPITAL SHARE
                </span>
                <span className="mt-1 block font-display text-xl font-extrabold tabular-nums text-[#1f5eff] sm:text-2xl">
                  {distSummary.hospitalShare}%
                </span>
              </div>
              <div className="border border-[#141413]/12 bg-[#f5f3ee] p-3">
                <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-[#6e6c66]">
                  RETAIL VELOCITY
                </span>
                <span className="mt-1 block font-display text-xl font-extrabold tabular-nums text-[#141413] sm:text-2xl">
                  {distSummary.totalRetail.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-5 h-[265px] w-full min-w-0 bg-[#f5f3ee] p-3 border border-[#141413]/10">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={[...SAMPLE_DISTRIBUTION_DATA]}
                    margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(20,20,19,0.1)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#6e6c66", fontSize: 10, fontFamily: "monospace" }}
                      axisLine={{ stroke: "rgba(20,20,19,0.18)" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#6e6c66", fontSize: 10, fontFamily: "monospace" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<EditorialChartTooltip unitSuffix=" units" />} />
                    {distFocus === "all" && (
                      <>
                        <Bar
                          dataKey="distributorUnits"
                          name="Distributors & Stockists"
                          fill="#141413"
                          radius={[2, 2, 0, 0]}
                        />
                        <Line
                          type="monotone"
                          dataKey="hospitalUnits"
                          name="Hospital Supply"
                          stroke="#6e6c66"
                          strokeWidth={1.8}
                          dot={false}
                        />
                      </>
                    )}
                    <Area
                      type="monotone"
                      dataKey="retailVelocity"
                      name="Retail Pharmacy Velocity"
                      stroke="#1f5eff"
                      strokeWidth={2.2}
                      fill="#1f5eff"
                      fillOpacity={0.18}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full bg-[#ece8df]" />
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#6e6c66]">
              <span>Distributor · Stockist · Retail · Hospital</span>
              <span>Hypothetical 6M Sample Series</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
