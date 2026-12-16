"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import type { EnquiryPrefillDetail } from "@/components/sections/EnquiryBuilder";
import { BUSINESS } from "@/data/business";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

interface WorkbenchSpec {
  code: string;
  title: string;
  nodes: readonly [string, string, string];
  telemetryLine: string;
}

const WORKBENCH_SPECS: Record<DeviceCategoryId, WorkbenchSpec> = {
  laptop: {
    code: "BENCH-01 · NOTEBOOK ARCHITECTURE",
    title: "Chip-level logic, thermal loop & display stack",
    nodes: ["LOGIC PCB", "DUAL HEATPIPE", "DISPLAY BUS"],
    telemetryLine: "ALL MAJOR LAPTOP BRANDS · DIAGNOSTIC CHECK-IN",
  },
  desktop: {
    code: "BENCH-02 · WORKSTATION TOWER",
    title: "ATX power rails, GPU lane diagnostics & cooling",
    nodes: ["ATX LOGIC", "PCIE / GPU", "PSU RAILS"],
    telemetryLine: "BRANDED & ASSEMBLED DESKTOPS · FULL SYSTEM CARE",
  },
  "custom-pc": {
    code: "BENCH-03 · BESPOKE CUSTOM ARCHITECTURE",
    title: "Workload-tuned airflow, VRM selection & cable routing",
    nodes: ["THERMAL PATH", "COMPUTE CORE", "STORAGE BUS"],
    telemetryLine: "GAMING · 3D EDITING · CODING · BUDGET BUILDS",
  },
  mobile: {
    code: "BENCH-04 · COMPACT HANDHELD STACK",
    title: "Multi-layer logic housing, display flex & cell power",
    nodes: ["OLED FLEX", "COMPACT PCB", "LI-ION CELL"],
    telemetryLine: "ALL SMARTPHONE BRANDS HANDLED · PALLAVA GARDEN",
  },
  tablet: {
    code: "BENCH-05 · WIDE-GLASS SLATE MATRIX",
    title: "Laminated glass digitizer, symmetry cells & charging IC",
    nodes: ["DIGITIZER", "LOGIC CORE", "DUAL CELLS"],
    telemetryLine: "ALL TABLET BRANDS SERVICED · CHENNAI 600117",
  },
};

interface PrecisionWorkbenchHeroProps {
  reducedMotion: boolean;
}

export function PrecisionWorkbenchHero({ reducedMotion }: PrecisionWorkbenchHeroProps) {
  const [activeId, setActiveId] = useState<DeviceCategoryId>("laptop");
  const spec = WORKBENCH_SPECS[activeId];
  const category =
    BUSINESS.serviceCategories.find((c) => c.id === activeId) ?? BUSINESS.serviceCategories[0];

  const handleJumpAction = () => {
    if (activeId === "laptop") {
      document.getElementById("anatomy")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
      return;
    }
    const detail: EnquiryPrefillDetail = {
      categoryId: activeId,
    };
    window.dispatchEvent(new CustomEvent<EnquiryPrefillDetail>("bls:prefill-enquiry", { detail }));
    document.getElementById("triage")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-border-dark bg-slate-deep/80"
      data-testid="hero-workbench"
    >
      {/* Top Bench Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-dark px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-bright">
          <span
            className="inline-block h-2 w-2 rounded-full bg-whatsapp"
            aria-hidden="true"
          />
          <span>{spec.code}</span>
        </div>
        <span className="font-mono text-[10px] text-ink-muted tabular-nums">
          {BUSINESS.location.coordinates.lat}° N · {BUSINESS.location.coordinates.lng}° E
        </span>
      </div>

      {/* Category Switcher Pills */}
      <div
        className="flex gap-1.5 overflow-x-auto border-b border-border-dark/80 bg-obsidian/50 px-3 py-2 sm:px-4"
        role="tablist"
        aria-label="Preview hardware platform architecture"
      >
        {BUSINESS.serviceCategories.map((cat) => {
          const active = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(cat.id)}
              data-testid={`hero-mode-${cat.id}`}
              className={cn(
                "min-h-[40px] shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer touch-manipulation",
                active
                  ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                  : "border-transparent text-ink-muted hover:border-border-dark hover:text-ink-light",
              )}
            >
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Interactive Precision CAD Blueprint Stage */}
      <div className="relative bg-obsidian/70 px-4 py-5 sm:px-6 sm:py-6">
        {/* Corner Architectural Crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-3 font-mono text-[10px] text-border-dark"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-3 font-mono text-[10px] text-border-dark"
        >
          +
        </span>

        <svg
          viewBox="0 0 480 260"
          className="mx-auto h-auto w-full max-w-[460px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${category.title} illustrative hardware blueprint`}
        >
          {/* Architectural Radial & Precision Line Grid */}
          <defs>
            <radialGradient id="benchGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0D4A8F" stopOpacity="0.32" />
              <stop offset="65%" stopColor="#0D1320" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#060911" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="480" height="260" fill="url(#benchGlow)" />

          {/* Subtle Precision Reference Circles */}
          <circle cx="240" cy="132" r="96" stroke="#1E293B" strokeDasharray="3 5" />
          <circle cx="240" cy="132" r="126" stroke="#1E293B" strokeOpacity="0.55" />

          {activeId === "laptop" && (
            <g key="laptop">
              {/* Angled Display Glass Frame */}
              <path
                d="M118 28 H362 L352 108 H128 L118 28 Z"
                fill="#0D1320"
                stroke="#22B8F0"
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              <rect
                x="136"
                y="40"
                width="208"
                height="56"
                rx="4"
                fill="#060911"
                stroke="#1E293B"
              />
              <path
                d="M150 72 Q195 50 240 70 T330 66"
                stroke="#F2C924"
                strokeWidth="2"
                className="svg-trace-flow"
              />
              {/* Twin Torque Hinges */}
              <rect x="148" y="106" width="38" height="7" rx="3" fill="#94A0B2" />
              <rect x="294" y="106" width="38" height="7" rx="3" fill="#94A0B2" />
              {/* Isometric Unibody Lower Deck Cutaway */}
              <path
                d="M92 115 H388 L420 226 C422 232 418 236 410 236 H70 C62 236 58 232 60 226 L92 115 Z"
                fill="#0D1320"
                stroke="#334155"
                strokeWidth="1.8"
              />
              {/* Cobalt Logic PCB + CPU + GPU */}
              <rect
                x="116"
                y="126"
                width="248"
                height="52"
                rx="6"
                fill="#0B274C"
                fillOpacity="0.7"
                stroke="#0095D9"
                strokeOpacity="0.55"
              />
              {/* Blower Fan + Curved Copper Heatpipes */}
              <circle cx="152" cy="152" r="19" fill="#060911" stroke="#22B8F0" strokeWidth="1.6" />
              <circle cx="152" cy="152" r="7" fill="#1E293B" stroke="#9AA8C0" />
              <path
                d="M168 148 C196 142 214 148 236 148 C264 148 282 146 300 148"
                stroke="#F2C924"
                strokeWidth="2.8"
                strokeLinecap="round"
                className="svg-trace-flow"
              />
              <rect x="224" y="140" width="22" height="20" rx="3" fill="#151E30" stroke="#F2C924" />
              <rect x="288" y="140" width="22" height="20" rx="3" fill="#151E30" stroke="#22B8F0" />
              {/* Dual SO-DIMM + NVMe */}
              <rect x="322" y="135" width="30" height="8" rx="2" fill="#1D6FD1" />
              <rect x="322" y="147" width="30" height="8" rx="2" fill="#1D6FD1" />
              <rect x="322" y="160" width="30" height="10" rx="2" fill="#C87542" />
              {/* 3-Cell Battery Pack + Trackpad Outline */}
              <rect x="116" y="186" width="76" height="32" rx="4" fill="#151E30" stroke="#334155" />
              <rect x="202" y="186" width="76" height="32" rx="4" fill="#151E30" stroke="#334155" />
              <rect x="288" y="186" width="76" height="32" rx="4" fill="#151E30" stroke="#334155" />
            </g>
          )}

          {activeId === "desktop" && (
            <g>
              {/* Workstation Chassis Cutaway */}
              <rect
                x="118"
                y="26"
                width="244"
                height="208"
                rx="10"
                fill="#0D1320"
                stroke="#334155"
                strokeWidth="1.8"
              />
              <rect
                x="136"
                y="42"
                width="148"
                height="136"
                rx="6"
                fill="#0B274C"
                fillOpacity="0.65"
                stroke="#0095D9"
                strokeOpacity="0.6"
              />
              {/* CPU Socket + Cooler */}
              <rect x="168" y="64" width="44" height="44" rx="5" fill="#151E30" stroke="#22B8F0" />
              <circle cx="190" cy="86" r="14" stroke="#F2C924" strokeWidth="1.5" />
              {/* RAM Channels */}
              <rect x="228" y="58" width="7" height="54" rx="2" fill="#22B8F0" />
              <rect x="241" y="58" width="7" height="54" rx="2" fill="#1D6FD1" />
              <rect x="254" y="58" width="7" height="54" rx="2" fill="#22B8F0" />
              {/* Discrete GPU Rail */}
              <rect x="148" y="128" width="124" height="24" rx="4" fill="#151E30" stroke="#F2C924" />
              <path
                d="M158 140 H262"
                stroke="#22B8F0"
                strokeWidth="2"
                className="svg-trace-flow"
              />
              {/* Bottom PSU Shroud + Intake Fans */}
              <rect x="136" y="188" width="208" height="32" rx="5" fill="#060911" stroke="#334155" />
              <circle cx="316" cy="72" r="18" stroke="#22B8F0" strokeOpacity="0.6" />
              <circle cx="316" cy="126" r="18" stroke="#22B8F0" strokeOpacity="0.6" />
              <path d="M316 72 H214" stroke="#22B8F0" strokeOpacity="0.5" className="svg-trace-flow" />
            </g>
          )}

          {activeId === "custom-pc" && (
            <g>
              {/* Dual-Chamber Custom Architecture Frame */}
              <rect
                x="104"
                y="26"
                width="272"
                height="208"
                rx="10"
                fill="#0D1320"
                stroke="#F2C924"
                strokeOpacity="0.55"
                strokeWidth="1.8"
              />
              {/* Top Radiator Loop */}
              <rect x="128" y="38" width="176" height="20" rx="4" fill="#151E30" stroke="#22B8F0" />
              <path
                d="M188 58 C188 84 200 94 200 112"
                stroke="#22B8F0"
                strokeWidth="2.5"
                className="svg-trace-flow"
              />
              <path
                d="M216 58 C216 84 206 94 206 112"
                stroke="#F2C924"
                strokeWidth="2.5"
                className="svg-trace-flow"
              />
              {/* Pump Block */}
              <circle cx="203" cy="118" r="20" fill="#060911" stroke="#F2C924" strokeWidth="1.8" />
              <circle cx="203" cy="118" r="8" fill="#22B8F0" fillOpacity="0.5" />
              {/* Vertical GPU + NVMe */}
              <rect x="132" y="152" width="166" height="30" rx="5" fill="#151E30" stroke="#22B8F0" />
              <circle cx="164" cy="167" r="9" stroke="#F2C924" />
              <circle cx="215" cy="167" r="9" stroke="#F2C924" />
              <circle cx="266" cy="167" r="9" stroke="#F2C924" />
              {/* Side Intake Fans */}
              <rect x="316" y="42" width="42" height="142" rx="6" fill="#060911" stroke="#334155" />
              <circle cx="337" cy="70" r="14" stroke="#22B8F0" />
              <circle cx="337" cy="112" r="14" stroke="#22B8F0" />
              <circle cx="337" cy="154" r="14" stroke="#22B8F0" />
            </g>
          )}

          {activeId === "mobile" && (
            <g>
              {/* Layered Compact Phone Stack */}
              <rect
                x="148"
                y="26"
                width="96"
                height="208"
                rx="16"
                fill="#0D1320"
                stroke="#22B8F0"
                strokeWidth="1.6"
              />
              <rect
                x="156"
                y="36"
                width="80"
                height="188"
                rx="10"
                fill="#060911"
                stroke="#1E293B"
              />
              {/* Offset Rear Chamber / Board Stack */}
              <rect
                x="236"
                y="34"
                width="96"
                height="200"
                rx="16"
                fill="#0B274C"
                fillOpacity="0.55"
                stroke="#F2C924"
                strokeOpacity="0.7"
                strokeWidth="1.5"
              />
              {/* Compact Logic Cluster */}
              <rect x="248" y="48" width="72" height="58" rx="6" fill="#151E30" stroke="#22B8F0" />
              <circle cx="268" cy="68" r="9" stroke="#F2C924" />
              <rect x="248" y="114" width="72" height="84" rx="6" fill="#151E30" stroke="#334155" />
              {/* Signal Flex Path */}
              <path
                d="M284 106 V206"
                stroke="#22B8F0"
                strokeWidth="2"
                className="svg-trace-flow"
              />
              <rect x="270" y="206" width="28" height="14" rx="3" fill="#1D6FD1" />
            </g>
          )}

          {activeId === "tablet" && (
            <g>
              {/* Wide-Glass Slate Frame */}
              <rect
                x="102"
                y="40"
                width="276"
                height="182"
                rx="14"
                fill="#0D1320"
                stroke="#22B8F0"
                strokeOpacity="0.7"
                strokeWidth="1.6"
              />
              <rect
                x="114"
                y="52"
                width="252"
                height="158"
                rx="8"
                fill="#060911"
                stroke="#1E293B"
              />
              {/* Dual Symmetry Cells + Central Logic Core */}
              <rect x="128" y="68" width="84" height="126" rx="5" fill="#151E30" stroke="#334155" />
              <rect x="268" y="68" width="84" height="126" rx="5" fill="#151E30" stroke="#334155" />
              <rect
                x="220"
                y="68"
                width="40"
                height="126"
                rx="4"
                fill="#0B274C"
                stroke="#F2C924"
              />
              <path
                d="M212 131 H268"
                stroke="#22B8F0"
                strokeWidth="2"
                className="svg-trace-flow"
              />
              <circle cx="240" cy="131" r="10" fill="#060911" stroke="#22B8F0" />
            </g>
          )}
        </svg>

        {/* Bottom Subsystem Telemetry Nodes */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {spec.nodes.map((node) => (
            <div
              key={node}
              className="rounded-lg border border-border-dark bg-slate-deep/80 px-2.5 py-2 text-center font-mono text-[10px] text-ink-light/90 sm:text-[11px]"
            >
              {node}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Workbench Footer Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-dark px-4 py-3.5 sm:px-5">
        <div>
          <div className="text-xs font-medium text-ink-light sm:text-sm">{spec.title}</div>
          <div className="font-mono text-[10px] text-ink-muted">{spec.telemetryLine}</div>
        </div>
        <button
          type="button"
          onClick={handleJumpAction}
          data-testid="hero-workbench-action"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cyan-bright/50 bg-cobalt/25 px-3.5 py-2 text-xs font-semibold text-cyan-bright transition-colors hover:bg-cobalt/40 cursor-pointer touch-manipulation"
        >
          <span>
            {activeId === "laptop" ? "Inspect 8 Laptop Layers" : `Brief for ${category.shortLabel}`}
          </span>
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
