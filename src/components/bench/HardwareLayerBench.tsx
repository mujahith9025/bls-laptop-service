"use client";

import { Layers, RotateCcw } from "lucide-react";
import { ANATOMY_MODULES, getAnatomyModule } from "@/data/laptop-components";
import type { AnatomyModuleId } from "@/types/business";
import { cn } from "@/lib/utils";

interface HardwareLayerBenchProps {
  selectedModule: AnatomyModuleId | null;
  exploded: boolean;
  onSelectModule: (id: AnatomyModuleId) => void;
  onToggleExploded: () => void;
  onResetOverview: () => void;
}

interface PlaneSpec {
  id: string;
  label: string;
  modules: readonly AnatomyModuleId[];
  compactY: number;
  explodedY: number;
}

const PLANES: readonly PlaneSpec[] = [
  {
    id: "display-plane",
    label: "LAYER 01 · DISPLAY & HINGE CLUTCH",
    modules: ["display", "hinge"],
    compactY: 0,
    explodedY: -36,
  },
  {
    id: "input-thermal-plane",
    label: "LAYER 02 · INPUT DECK & THERMAL LOOP",
    modules: ["keyboard", "cooling"],
    compactY: 0,
    explodedY: -12,
  },
  {
    id: "logic-memory-plane",
    label: "LAYER 03 · LOGIC BOARD, RAM & NVME",
    modules: ["motherboard", "ram", "storage"],
    compactY: 0,
    explodedY: 14,
  },
  {
    id: "power-base-plane",
    label: "LAYER 04 · LITHIUM CELL BUS & BASE SHELL",
    modules: ["battery"],
    compactY: 0,
    explodedY: 38,
  },
];

export function HardwareLayerBench({
  selectedModule,
  exploded,
  onSelectModule,
  onToggleExploded,
  onResetOverview,
}: HardwareLayerBenchProps) {
  const activeSpec = getAnatomyModule(selectedModule);

  const isPlaneHighlighted = (mods: readonly AnatomyModuleId[]) => {
    if (!selectedModule) return true;
    return mods.includes(selectedModule);
  };

  return (
    <div
      className="rounded-2xl border border-border-dark bg-slate-deep/85 p-4 sm:p-6"
      data-testid="hardware-layer-bench"
    >
      {/* Top Toolbar: Layer Spread Toggle + Overview Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border-dark pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleExploded}
            aria-pressed={exploded}
            data-testid="layer-spread-toggle"
            className={cn(
              "inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer touch-manipulation",
              exploded
                ? "border-cyan-bright bg-cobalt text-white"
                : "border-cyan-bright/50 bg-obsidian text-cyan-bright hover:bg-cobalt/30",
            )}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{exploded ? "Compact Layer Stack" : "Explode Hardware Stack"}</span>
          </button>

          {selectedModule && (
            <button
              type="button"
              onClick={onResetOverview}
              data-testid="bench-reset-overview"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-dark bg-obsidian px-3 py-2 font-mono text-xs text-ink-muted transition-colors hover:border-cyan-bright/50 hover:text-ink-light cursor-pointer touch-manipulation"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Overview</span>
            </button>
          )}
        </div>

        <span className="font-mono text-[11px] text-ink-muted" data-testid="bench-active-code">
          {activeSpec ? `${activeSpec.code} · ${activeSpec.shortLabel}` : "All 4 Architectural Layers"}
        </span>
      </div>

      {/* Multi-Plane Interactive Hardware Cutaway Stage */}
      <div className="relative mt-5 overflow-hidden rounded-xl border border-border-dark bg-obsidian px-3 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-[540px] space-y-3">
          {PLANES.map((plane) => {
            const focused = isPlaneHighlighted(plane.modules);
            const yShift = exploded ? plane.explodedY : plane.compactY;

            return (
              <div
                key={plane.id}
                style={{
                  transform: `translate3d(0, ${yShift}px, 0)`,
                }}
                className={cn(
                  "rounded-xl border px-3.5 py-3 transition-[transform,opacity,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-4",
                  focused
                    ? "border-cyan-bright/55 bg-slate-deep/95 opacity-100"
                    : "border-border-dark bg-slate-deep/40 opacity-50 hover:opacity-85",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                    {plane.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {plane.modules.map((modId) => {
                      const mod = ANATOMY_MODULES.find((m) => m.id === modId);
                      if (!mod) return null;
                      const isSel = selectedModule === modId;
                      return (
                        <button
                          key={modId}
                          type="button"
                          onClick={() => onSelectModule(modId)}
                          data-testid={`layer-hotspot-${modId}`}
                          className={cn(
                            "inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer touch-manipulation",
                            isSel
                              ? "border-gold-precision bg-gold-precision/15 text-gold-precision"
                              : "border-border-dark bg-obsidian text-ink-light hover:border-cyan-bright/60 hover:text-cyan-bright",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isSel ? "bg-gold-precision" : "bg-cyan-bright",
                            )}
                            aria-hidden="true"
                          />
                          <span>{mod.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Crisp Schematic Vector Signature per Hardware Plane */}
                <svg
                  viewBox="0 0 440 34"
                  className="mt-2.5 h-auto w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {plane.id === "display-plane" && (
                    <g>
                      <rect
                        x="2"
                        y="6"
                        width="436"
                        height="22"
                        rx="4"
                        fill="#060911"
                        stroke={focused ? "#22B8F0" : "#1E293B"}
                        strokeOpacity="0.65"
                      />
                      <rect x="74" y="13" width="292" height="8" rx="2" fill="#0D4A8F" fillOpacity="0.45" />
                      <rect x="44" y="25" width="38" height="4" rx="1.5" fill="#94A0B2" />
                      <rect x="358" y="25" width="38" height="4" rx="1.5" fill="#94A0B2" />
                    </g>
                  )}

                  {plane.id === "input-thermal-plane" && (
                    <g>
                      <rect
                        x="2"
                        y="5"
                        width="436"
                        height="24"
                        rx="4"
                        fill="#060911"
                        stroke={focused ? "#22B8F0" : "#1E293B"}
                        strokeOpacity="0.65"
                      />
                      <circle cx="48" cy="17" r="9" stroke="#22B8F0" strokeWidth="1.4" />
                      <path
                        d="M57 17 H176"
                        stroke="#F2C924"
                        strokeWidth="2"
                        className={focused ? "svg-trace-flow" : undefined}
                      />
                      <rect x="192" y="10" width="196" height="14" rx="2" fill="#151E30" stroke="#334155" />
                    </g>
                  )}

                  {plane.id === "logic-memory-plane" && (
                    <g>
                      <rect
                        x="2"
                        y="5"
                        width="436"
                        height="24"
                        rx="4"
                        fill="#0B274C"
                        fillOpacity="0.55"
                        stroke={focused ? "#22B8F0" : "#1E293B"}
                        strokeOpacity="0.7"
                      />
                      <rect x="28" y="10" width="36" height="14" rx="2" fill="#151E30" stroke="#F2C924" />
                      <rect x="78" y="10" width="32" height="14" rx="2" fill="#151E30" stroke="#22B8F0" />
                      <path
                        d="M114 17 H252"
                        stroke="#22B8F0"
                        strokeWidth="1.5"
                        className={focused ? "svg-trace-flow" : undefined}
                      />
                      <rect x="260" y="11" width="66" height="5" rx="1.5" fill="#22B8F0" fillOpacity="0.75" />
                      <rect x="260" y="18" width="66" height="5" rx="1.5" fill="#1D6FD1" />
                      <rect x="342" y="10" width="74" height="14" rx="2" fill="#C87542" fillOpacity="0.85" />
                    </g>
                  )}

                  {plane.id === "power-base-plane" && (
                    <g>
                      <rect
                        x="2"
                        y="5"
                        width="436"
                        height="24"
                        rx="4"
                        fill="#060911"
                        stroke={focused ? "#F2C924" : "#1E293B"}
                        strokeOpacity="0.6"
                      />
                      <rect x="24" y="10" width="90" height="14" rx="2" fill="#151E30" stroke="#334155" />
                      <rect x="122" y="10" width="90" height="14" rx="2" fill="#151E30" stroke="#334155" />
                      <rect x="220" y="10" width="90" height="14" rx="2" fill="#151E30" stroke="#334155" />
                      <rect x="318" y="10" width="96" height="14" rx="2" fill="#151E30" stroke="#F2C924" strokeOpacity="0.6" />
                    </g>
                  )}
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-ink-muted">
        Select any layer node above or module tab beside it to trace subsystem roles and repair options.
      </p>
    </div>
  );
}
