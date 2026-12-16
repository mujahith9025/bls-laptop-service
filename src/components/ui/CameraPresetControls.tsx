"use client";

import {
  Cpu,
  Fan,
  Layers,
  Maximize2,
  Monitor,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { CAMERA_PRESETS, CAMERA_PRESET_ORDER } from "@/data/laptop-components";
import type { CameraPresetId } from "@/types/business";
import type { ControlOwner, InteractionPhase } from "@/types/laptop";
import { cn } from "@/lib/utils";

interface CameraPresetControlsProps {
  cameraPreset: CameraPresetId;
  controlOwner: ControlOwner;
  phase: InteractionPhase;
  isExploded: boolean;
  isClosed: boolean;
  zoomStep: number;
  onSelectPreset: (preset: CameraPresetId) => void;
  onToggleExplode: () => void;
  onToggleLid: () => void;
  onStepZoom: (delta: number) => void;
  onResumeStory: () => void;
  onReset: () => void;
}

const PRESET_ICON: Record<CameraPresetId, typeof Monitor> = {
  "full-chassis": Maximize2,
  "thermal-fan": Fan,
  "logic-board": Cpu,
  "display-hinge": Monitor,
  "exploded-overview": Layers,
};

export function CameraPresetControls({
  cameraPreset,
  controlOwner,
  phase,
  isExploded,
  isClosed,
  zoomStep,
  onSelectPreset,
  onToggleExplode,
  onToggleLid,
  onStepZoom,
  onResumeStory,
  onReset,
}: CameraPresetControlsProps) {
  return (
    <div className="space-y-1.5 rounded-xl border border-border-dark bg-slate-deep/95 p-2">
      {/* Camera Presets Row */}
      <div
        className="flex flex-wrap items-center gap-1"
        role="group"
        aria-label="Camera presets"
      >
        {CAMERA_PRESET_ORDER.map((id) => {
          const preset = CAMERA_PRESETS[id];
          const Icon = PRESET_ICON[id];
          const active = cameraPreset === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectPreset(id)}
              aria-pressed={active}
              data-testid={`preset-${id}`}
              className={cn(
                "inline-flex min-h-[32px] items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[11px] transition-[background-color,border-color,color] duration-150 cursor-pointer",
                active
                  ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                  : "border-border-dark bg-obsidian/70 text-ink-muted hover:border-cyan-bright/40 hover:text-ink-light",
              )}
            >
              <Icon className="h-3 w-3" aria-hidden="true" />
              <span>{preset.label}</span>
            </button>
          );
        })}
      </div>

      {/* Assembly Actions + Controlled Zoom + Story Control Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-dark/70 pt-2">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Assembly controls"
        >
          <button
            type="button"
            onClick={onToggleLid}
            aria-pressed={!isClosed}
            data-testid="lid-toggle"
            className={cn(
              "inline-flex min-h-[34px] items-center rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer",
              isClosed
                ? "border-border-dark bg-obsidian/70 text-ink-muted hover:text-ink-light"
                : "border-cobalt-hover bg-cobalt/30 text-ink-light",
            )}
          >
            {isClosed ? "Open Lid" : "Close Lid"}
          </button>

          <button
            type="button"
            onClick={onToggleExplode}
            aria-pressed={isExploded}
            data-testid="explode-toggle"
            className={cn(
              "inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
              isExploded
                ? "border-cyan-bright bg-cyan-bright text-obsidian"
                : "border-cyan-bright/50 bg-obsidian/70 text-cyan-bright hover:bg-cobalt/30",
            )}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isExploded ? "Assembled View" : "Explode Layers"}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            data-testid="reset-view"
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-border-dark bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-ink-muted hover:border-cyan-bright/40 hover:text-ink-light cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <div className="ml-0.5 flex items-center gap-1" role="group" aria-label="Zoom controls">
            <button
              type="button"
              onClick={() => onStepZoom(-1)}
              disabled={zoomStep <= -2}
              aria-label="Zoom out"
              data-testid="zoom-out"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-border-dark bg-obsidian/70 text-ink-muted hover:border-cyan-bright/50 hover:text-ink-light disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onStepZoom(1)}
              disabled={zoomStep >= 2}
              aria-label="Zoom in"
              data-testid="zoom-in"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-border-dark bg-obsidian/70 text-ink-muted hover:border-cyan-bright/50 hover:text-ink-light disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-ink-muted" data-testid="interaction-phase-label">
            {phase}
          </span>
          {controlOwner !== "scroll" && (
            <button
              type="button"
              onClick={onResumeStory}
              data-testid="resume-story"
              className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-gold-precision/50 bg-gold-precision/15 px-2 py-1 text-gold-precision hover:bg-gold-precision/25 cursor-pointer"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Resume Story</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
