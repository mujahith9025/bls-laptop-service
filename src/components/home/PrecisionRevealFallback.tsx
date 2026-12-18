"use client";

import { Box } from "lucide-react";
import { REVEAL_ZONES, type RevealZoneId } from "@/components/home/precision-reveal-zones";
import { cn } from "@/lib/utils";

interface PrecisionRevealFallbackProps {
  activeId: RevealZoneId;
  insideView: boolean;
  reducedMotion: boolean;
  onSelectZone: (zoneId: RevealZoneId) => void;
  canLaunch3D?: boolean;
  onLaunch3D?: () => void;
  statusNote?: string;
}

export function PrecisionRevealFallback({
  activeId,
  insideView,
  reducedMotion,
  onSelectZone,
  canLaunch3D = false,
  onLaunch3D,
  statusNote,
}: PrecisionRevealFallbackProps) {
  return (
    <div
      data-testid="precision-reveal-fallback"
      className="flex flex-col justify-between rounded-2xl border border-hairline bg-[#101827] p-5 text-[#F5F7FA] shadow-[var(--shadow-elevated)] sm:p-6 lg:col-span-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8C5D8]">
        <span className="font-mono text-[#35BDEB]">
          HARDWARE CUTAWAY · {insideView ? "INTERNAL LAYERS" : "CLOSED CHASSIS"}
        </span>

        <div className="flex items-center gap-2">
          {canLaunch3D && onLaunch3D ? (
            <button
              type="button"
              onClick={onLaunch3D}
              data-testid="reveal-launch-3d"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#35BDEB]/50 bg-[#162238] px-3 py-1 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#35BDEB] hover:bg-[#1E2E4A] cursor-pointer"
            >
              <Box className="h-3.5 w-3.5 text-[#35BDEB]" aria-hidden="true" />
              <span>Interactive 3D View</span>
            </button>
          ) : (
            <span>Click any hardware layer</span>
          )}
        </div>
      </div>

      {/* Multi-Plane Lightweight Cutaway Layers (Zero WebGL Blocking) */}
      <div className="my-5 flex flex-1 flex-col justify-center gap-2.5">
        {REVEAL_ZONES.map((zone, index) => {
          const isSelected = activeId === zone.id;
          const offsetY =
            !reducedMotion && insideView ? (index === 0 ? -4 : index === 4 ? 4 : 0) : 0;

          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone.id)}
              data-testid={`reveal-hotspot-${zone.id}`}
              style={{ transform: `translateY(${offsetY}px)` }}
              className={cn(
                "flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-3 text-left transition-[transform,border-color,background-color,opacity] duration-200 cursor-pointer touch-manipulation",
                index > 0 && !insideView ? "opacity-45" : "opacity-100",
                isSelected
                  ? "border-[#35BDEB] bg-[#1E2E4A]"
                  : "border-[#5F6E87]/50 bg-[#162238]/90 hover:border-[#35BDEB]/70",
              )}
            >
              <div>
                <div className="text-sm font-semibold text-[#F5F7FA]">
                  {zone.num} · {zone.label}
                </div>
                <div className="text-xs text-[#B8C5D8]">{zone.shortHint}</div>
              </div>
              <span
                className={cn(
                  "h-2.5 rounded-full transition-colors",
                  zone.id === "cooling"
                    ? "w-14 bg-[#D6AD63]/75"
                    : zone.id === "motherboard"
                      ? "w-10 rounded-sm bg-[#2458D3] border border-[#35BDEB]/60"
                      : "w-16 bg-[#35BDEB]/40",
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <p className="text-xs text-[#B8C5D8]">
        {statusNote ??
          "Illustrative laptop layout for repair guidance—internal layout varies by laptop brand and model."}
      </p>
    </div>
  );
}
