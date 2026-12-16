"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import type { EnquiryPrefillDetail } from "@/components/sections/EnquiryBuilder";
import { BUSINESS } from "@/data/business";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

interface WorkbenchSpec {
  badge: string;
  title: string;
  highlights: readonly [string, string, string];
}

const WORKBENCH_SPECS: Record<DeviceCategoryId, WorkbenchSpec> = {
  laptop: {
    badge: "All Laptop Brands · Apple, Dell, HP, Lenovo & more",
    title: "Chip-level board repair, screens, batteries & speed upgrades",
    highlights: ["Motherboard Repair", "Display & Battery", "SSD & RAM Upgrade"],
  },
  desktop: {
    badge: "Home & Office Desktops",
    title: "Full diagnostics, power supply, graphics & cooling service",
    highlights: ["Power & No-Display", "GPU & RAM Upgrades", "Thermal Cleaning"],
  },
  "custom-pc": {
    badge: "Custom Built to Your Budget",
    title: "Gaming, video editing, coding & office desktops built cleanly",
    highlights: ["Gaming & 3D Rigs", "Clean Airflow & Cabling", "Tailored to Budget"],
  },
  mobile: {
    badge: "All Smartphone Brands",
    title: "Display replacement, battery service, charging & board repair",
    highlights: ["Broken Screens", "Battery & Charging", "Board & Hinge Care"],
  },
  tablet: {
    badge: "iPad & Android Tablets",
    title: "Screen repair, battery replacement & charging diagnostics",
    highlights: ["Touch & Display", "Charging Port Fix", "Software & Battery"],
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
      className="overflow-hidden rounded-2xl border border-border-dark bg-slate-deep/80"
      data-testid="hero-workbench"
    >
      {/* Simple Header Prompt */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-dark px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-xs font-medium text-cyan-bright">
          <span className="inline-block h-2 w-2 rounded-full bg-whatsapp" aria-hidden="true" />
          <span>{spec.badge}</span>
        </div>
      </div>

      {/* 5 Device Switcher Tabs */}
      <div
        className="flex flex-wrap gap-1.5 border-b border-border-dark/80 bg-obsidian/50 px-3 py-2.5 sm:px-4"
        role="tablist"
        aria-label="Choose a device to preview service coverage"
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
                "min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer touch-manipulation",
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

      {/* Crisp Visual Blueprint */}
      <div className="bg-obsidian/70 px-4 py-5 sm:px-6">
        <svg
          viewBox="0 0 480 235"
          className="mx-auto h-auto w-full max-w-[440px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${category.title} visual preview`}
        >
          <defs>
            <radialGradient id="benchGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0D4A8F" stopOpacity="0.32" />
              <stop offset="65%" stopColor="#0D1320" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#060911" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="480" height="235" fill="url(#benchGlow)" />

          {activeId === "laptop" && (
            <g key="laptop">
              <path
                d="M118 20 H362 L352 98 H128 L118 20 Z"
                fill="#0D1320"
                stroke="#22B8F0"
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              <rect x="136" y="32" width="208" height="54" rx="4" fill="#060911" stroke="#1E293B" />
              <path
                d="M150 64 Q195 42 240 62 T330 58"
                stroke="#F2C924"
                strokeWidth="2"
                className="svg-trace-flow"
              />
              <rect x="148" y="96" width="38" height="7" rx="3" fill="#94A0B2" />
              <rect x="294" y="96" width="38" height="7" rx="3" fill="#94A0B2" />
              <path
                d="M92 105 H388 L420 212 C422 218 418 222 410 222 H70 C62 222 58 218 60 212 L92 105 Z"
                fill="#0D1320"
                stroke="#334155"
                strokeWidth="1.8"
              />
              <rect
                x="116"
                y="116"
                width="248"
                height="50"
                rx="6"
                fill="#0B274C"
                fillOpacity="0.7"
                stroke="#0095D9"
                strokeOpacity="0.55"
              />
              <circle cx="152" cy="141" r="18" fill="#060911" stroke="#22B8F0" strokeWidth="1.6" />
              <circle cx="152" cy="141" r="6" fill="#1E293B" stroke="#9AA8C0" />
              <path
                d="M168 138 C196 132 214 138 236 138 C264 138 282 136 300 138"
                stroke="#F2C924"
                strokeWidth="2.8"
                strokeLinecap="round"
                className="svg-trace-flow"
              />
              <rect x="224" y="130" width="22" height="19" rx="3" fill="#151E30" stroke="#F2C924" />
              <rect x="288" y="130" width="22" height="19" rx="3" fill="#151E30" stroke="#22B8F0" />
              <rect x="322" y="125" width="30" height="8" rx="2" fill="#1D6FD1" />
              <rect x="322" y="137" width="30" height="8" rx="2" fill="#1D6FD1" />
              <rect x="322" y="149" width="30" height="10" rx="2" fill="#C87542" />
              <rect x="116" y="174" width="76" height="30" rx="4" fill="#151E30" stroke="#334155" />
              <rect x="202" y="174" width="76" height="30" rx="4" fill="#151E30" stroke="#334155" />
              <rect x="288" y="174" width="76" height="30" rx="4" fill="#151E30" stroke="#334155" />
            </g>
          )}

          {activeId === "desktop" && (
            <g key="desktop">
              <rect x="118" y="18" width="244" height="198" rx="10" fill="#0D1320" stroke="#334155" strokeWidth="1.8" />
              <rect x="136" y="34" width="148" height="130" rx="6" fill="#0B274C" fillOpacity="0.65" stroke="#0095D9" strokeOpacity="0.6" />
              <rect x="168" y="54" width="44" height="44" rx="5" fill="#151E30" stroke="#22B8F0" />
              <circle cx="190" cy="76" r="14" stroke="#F2C924" strokeWidth="1.5" />
              <rect x="228" y="48" width="7" height="52" rx="2" fill="#22B8F0" />
              <rect x="241" y="48" width="7" height="52" rx="2" fill="#1D6FD1" />
              <rect x="254" y="48" width="7" height="52" rx="2" fill="#22B8F0" />
              <rect x="148" y="116" width="124" height="24" rx="4" fill="#151E30" stroke="#F2C924" />
              <path d="M158 128 H262" stroke="#22B8F0" strokeWidth="2" className="svg-trace-flow" />
              <rect x="136" y="172" width="208" height="32" rx="5" fill="#060911" stroke="#334155" />
              <circle cx="316" cy="64" r="17" stroke="#22B8F0" strokeOpacity="0.6" />
              <circle cx="316" cy="116" r="17" stroke="#22B8F0" strokeOpacity="0.6" />
            </g>
          )}

          {activeId === "custom-pc" && (
            <g key="custom-pc">
              <rect x="104" y="18" width="272" height="198" rx="10" fill="#0D1320" stroke="#F2C924" strokeOpacity="0.55" strokeWidth="1.8" />
              <rect x="128" y="30" width="176" height="20" rx="4" fill="#151E30" stroke="#22B8F0" />
              <path d="M188 50 C188 76 200 86 200 104" stroke="#22B8F0" strokeWidth="2.5" className="svg-trace-flow" />
              <path d="M216 50 C216 76 206 86 206 104" stroke="#F2C924" strokeWidth="2.5" className="svg-trace-flow" />
              <circle cx="203" cy="110" r="19" fill="#060911" stroke="#F2C924" strokeWidth="1.8" />
              <circle cx="203" cy="110" r="8" fill="#22B8F0" fillOpacity="0.5" />
              <rect x="132" y="142" width="166" height="30" rx="5" fill="#151E30" stroke="#22B8F0" />
              <circle cx="164" cy="157" r="8" stroke="#F2C924" />
              <circle cx="215" cy="157" r="8" stroke="#F2C924" />
              <circle cx="266" cy="157" r="8" stroke="#F2C924" />
              <rect x="316" y="34" width="42" height="138" rx="6" fill="#060911" stroke="#334155" />
              <circle cx="337" cy="62" r="13" stroke="#22B8F0" />
              <circle cx="337" cy="103" r="13" stroke="#22B8F0" />
              <circle cx="337" cy="144" r="13" stroke="#22B8F0" />
            </g>
          )}

          {activeId === "mobile" && (
            <g key="mobile">
              <rect x="148" y="18" width="96" height="198" rx="16" fill="#0D1320" stroke="#22B8F0" strokeWidth="1.6" />
              <rect x="156" y="28" width="80" height="178" rx="10" fill="#060911" stroke="#1E293B" />
              <rect x="236" y="26" width="96" height="190" rx="16" fill="#0B274C" fillOpacity="0.55" stroke="#F2C924" strokeOpacity="0.7" strokeWidth="1.5" />
              <rect x="248" y="40" width="72" height="56" rx="6" fill="#151E30" stroke="#22B8F0" />
              <circle cx="268" cy="60" r="9" stroke="#F2C924" />
              <rect x="248" y="106" width="72" height="80" rx="6" fill="#151E30" stroke="#334155" />
              <path d="M284 98 V196" stroke="#22B8F0" strokeWidth="2" className="svg-trace-flow" />
            </g>
          )}

          {activeId === "tablet" && (
            <g key="tablet">
              <rect x="102" y="30" width="276" height="174" rx="14" fill="#0D1320" stroke="#22B8F0" strokeOpacity="0.7" strokeWidth="1.6" />
              <rect x="114" y="42" width="252" height="150" rx="8" fill="#060911" stroke="#1E293B" />
              <rect x="128" y="58" width="84" height="118" rx="5" fill="#151E30" stroke="#334155" />
              <rect x="268" y="58" width="84" height="118" rx="5" fill="#151E30" stroke="#334155" />
              <rect x="220" y="58" width="40" height="118" rx="4" fill="#0B274C" stroke="#F2C924" />
              <path d="M212 117 H268" stroke="#22B8F0" strokeWidth="2" className="svg-trace-flow" />
              <circle cx="240" cy="117" r="10" fill="#060911" stroke="#22B8F0" />
            </g>
          )}
        </svg>

        {/* Plain-Language 3 Highlights */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {spec.highlights.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-border-dark bg-slate-deep/80 px-2.5 py-2 text-center text-xs font-medium text-ink-light/90"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Clear Footer Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-dark px-4 py-3.5 sm:px-5">
        <div className="text-xs font-medium text-ink-light sm:text-sm">{spec.title}</div>
        <button
          type="button"
          onClick={handleJumpAction}
          data-testid="hero-workbench-action"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cyan-bright/50 bg-cobalt/25 px-3.5 py-2 text-xs font-semibold text-cyan-bright transition-colors hover:bg-cobalt/40 cursor-pointer touch-manipulation"
        >
          <span>
            {activeId === "laptop" ? "Check Laptop Parts" : `Enquire for ${category.shortLabel}`}
          </span>
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
