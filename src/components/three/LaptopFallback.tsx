"use client";

import { ANATOMY_MODULES } from "@/data/laptop-anatomy";
import type { AnatomyModuleId } from "@/types/business";
import { cn } from "@/lib/utils";

interface LaptopFallbackProps {
  selectedModule: AnatomyModuleId | null;
  onSelectModule?: (id: AnatomyModuleId) => void;
  compact?: boolean;
  reason?: "no-webgl" | "error" | "loading";
}

export function LaptopFallback({
  selectedModule,
  onSelectModule,
  compact = false,
  reason = "no-webgl",
}: LaptopFallbackProps) {
  const isLoading = reason === "loading";

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border-dark bg-slate-deep/90 px-4 py-3 text-center precision-grid-bg",
        isLoading
          ? "h-[220px] sm:h-[320px] lg:h-[calc(100svh-255px)] lg:max-h-[520px] lg:min-h-[390px]"
          : compact
            ? "min-h-[220px] p-4"
            : "min-h-[220px] p-5 sm:min-h-[320px] lg:min-h-[420px]",
      )}
      role="region"
      aria-label="BLS Hardware Precision Bench Schematic"
    >
      <div className="mb-1.5 font-mono text-[11px] tracking-widest text-cyan-bright uppercase sm:mb-3">
        {isLoading
          ? "Initializing Precision Bench…"
          : "Precision Hardware Schematic"}
      </div>

      {/* Crisp original vector laptop hardware schematic fallback */}
      <svg
        viewBox="0 0 420 230"
        className={cn(
          "h-auto w-full",
          isLoading
            ? "max-w-[185px] sm:max-w-[270px] lg:max-w-[350px]"
            : compact
              ? "max-w-[240px]"
              : "max-w-[260px] sm:max-w-[340px]",
        )}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Display Lid */}
        <rect
          x="74"
          y="16"
          width="272"
          height="136"
          rx="10"
          fill="#0B1324"
          stroke={selectedModule === "display" ? "#22B8F0" : "#1E293B"}
          strokeWidth="2.5"
        />
        <rect x="86" y="28" width="248" height="112" rx="4" fill="#060911" stroke="#0D4A8F" strokeWidth="1.2" />
        <text x="104" y="64" fill="#F4F6FA" fontSize="20" fontWeight="700" fontFamily="sans-serif">
          BLS
        </text>
        <text x="104" y="84" fill="#22B8F0" fontSize="9" fontFamily="monospace">
          PRECISION BENCH // HARDWARE STUDIO
        </text>
        <path d="M104 114 Q154 94 204 114 T304 114" stroke="#F2C924" strokeWidth="2" />

        {/* Twin Hinges */}
        <rect
          x="104"
          y="150"
          width="48"
          height="8"
          rx="3"
          fill={selectedModule === "hinge" ? "#22B8F0" : "#8B95A5"}
        />
        <rect
          x="268"
          y="150"
          width="48"
          height="8"
          rx="3"
          fill={selectedModule === "hinge" ? "#22B8F0" : "#8B95A5"}
        />

        {/* Lower Unibody + Internal Layers */}
        <path
          d="M52 158 H368 L390 208 C392 213 388 216 382 216 H38 C32 216 28 213 30 208 L52 158 Z"
          fill="#141923"
          stroke="#334155"
          strokeWidth="2"
        />
        {/* Motherboard zone */}
        <rect
          x="110"
          y="166"
          width="140"
          height="24"
          rx="3"
          fill="#0B274C"
          stroke={selectedModule === "motherboard" ? "#22B8F0" : "#1D6FD1"}
          strokeWidth="1.5"
        />
        {/* Cooling fan circle */}
        <circle
          cx="86"
          cy="178"
          r="12"
          fill="#11151E"
          stroke={selectedModule === "cooling" ? "#F2C924" : "#B86B3B"}
          strokeWidth="2"
        />
        {/* SSD & RAM */}
        <rect
          x="260"
          y="168"
          width="52"
          height="10"
          rx="2"
          fill={selectedModule === "ram" ? "#22B8F0" : "#1E293B"}
        />
        <rect
          x="260"
          y="182"
          width="68"
          height="10"
          rx="2"
          fill={selectedModule === "storage" ? "#F2C924" : "#B86B3B"}
          fillOpacity="0.65"
        />
        {/* Battery cells */}
        <rect
          x="104"
          y="196"
          width="212"
          height="12"
          rx="3"
          fill="#1A2232"
          stroke={selectedModule === "battery" ? "#F2C924" : "#334155"}
          strokeWidth="1.5"
        />
      </svg>

      {onSelectModule && !compact && (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {ANATOMY_MODULES.slice(0, 4).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectModule(m.id)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                selectedModule === m.id
                  ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                  : "border-border-dark bg-obsidian text-ink-muted hover:text-ink-light",
              )}
            >
              {m.shortLabel}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
