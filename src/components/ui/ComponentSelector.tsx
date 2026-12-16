"use client";

import { useRef, type KeyboardEvent } from "react";
import { ANATOMY_MODULES } from "@/data/laptop-components";
import type { AnatomyModuleId } from "@/types/business";
import { cn } from "@/lib/utils";

interface ComponentSelectorProps {
  selectedModule: AnatomyModuleId | null;
  onSelectModule: (id: AnatomyModuleId) => void;
}

export function ComponentSelector({
  selectedModule,
  onSelectModule,
}: ComponentSelectorProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = ANATOMY_MODULES.length;
    let nextIdx = index;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      nextIdx = (index + 1) % count;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      nextIdx = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIdx = count - 1;
    } else {
      return;
    }

    const nextMod = ANATOMY_MODULES[nextIdx];
    onSelectModule(nextMod.id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Laptop internal components"
      className="flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0"
    >
      {ANATOMY_MODULES.map((mod, idx) => {
        const isActive = selectedModule === mod.id;
        return (
          <button
            key={mod.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${mod.id}`}
            aria-selected={isActive}
            aria-controls="anatomy-detail-panel"
            tabIndex={isActive || (selectedModule === null && idx === 0) ? 0 : -1}
            onClick={() => onSelectModule(mod.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            data-testid={`anatomy-tab-${mod.id}`}
            className={cn(
              "flex min-h-[44px] shrink-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-[background-color,border-color,color] duration-150 cursor-pointer touch-manipulation sm:shrink",
              isActive
                ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                : "border-border-dark bg-obsidian/70 text-ink-muted hover:border-cyan-bright/45 hover:text-ink-light",
            )}
          >
            <span className="truncate">{mod.shortLabel}</span>
            <span className="font-mono text-[10px] text-ink-muted">{mod.code}</span>
          </button>
        );
      })}
    </div>
  );
}
