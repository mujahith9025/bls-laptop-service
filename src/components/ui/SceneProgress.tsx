"use client";

import { STORY_SCENES } from "@/data/laptop-components";
import { cn } from "@/lib/utils";

interface SceneProgressProps {
  activeSceneIndex: number;
  reducedMotion: boolean;
}

export function SceneProgress({ activeSceneIndex, reducedMotion }: SceneProgressProps) {
  const current = STORY_SCENES[activeSceneIndex] ?? STORY_SCENES[0];

  return (
    <div
      className="flex items-center justify-between gap-3 rounded-xl border border-border-dark bg-slate-deep/80 px-3 py-2"
      aria-label="Story progress"
    >
      <div className="flex items-center gap-2 font-mono text-[11px]">
        <span className="text-cyan-bright" data-testid="active-scene-code">
          {current.code}
        </span>
        <span className="text-ink-muted truncate max-w-[200px] sm:max-w-none">
          {current.headline}
        </span>
      </div>

      <nav className="flex items-center" aria-label="Jump to story chapter">
        {STORY_SCENES.map((scene) => {
          const active = scene.index === activeSceneIndex;
          return (
            <a
              key={scene.id}
              href={`#${scene.anchor}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(scene.anchor)?.scrollIntoView({
                  behavior: reducedMotion ? "auto" : "smooth",
                });
              }}
              aria-label={`Go to ${scene.code}`}
              aria-current={active ? "step" : undefined}
              className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-full"
            >
              <span
                className={cn(
                  "h-2 rounded-full transition-[width,background-color] duration-200",
                  active ? "w-6 bg-cyan-bright" : "w-2 bg-border-dark hover:bg-ink-muted",
                )}
              />
            </a>
          );
        })}
      </nav>
    </div>
  );
}
