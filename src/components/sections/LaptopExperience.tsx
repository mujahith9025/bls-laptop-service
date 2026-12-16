"use client";

import dynamic from "next/dynamic";
import { useRef, useSyncExternalStore } from "react";
import { ArrowDownRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LaptopScrollTimeline } from "@/components/motion/LaptopScrollTimeline";
import { LaptopFallback } from "@/components/three/LaptopFallback";
import { ActionLink } from "@/components/ui/Button";
import { CameraPresetControls } from "@/components/ui/CameraPresetControls";
import { InspectionPanel } from "@/components/ui/InspectionPanel";
import { SceneProgress } from "@/components/ui/SceneProgress";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { BUSINESS } from "@/data/business";
import { STORY_SCENES } from "@/data/laptop-components";
import { useLaptopInteraction } from "@/hooks/useLaptopInteraction";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

const LaptopScene = dynamic(
  () => import("@/components/three/LaptopScene").then((m) => m.LaptopScene),
  {
    ssr: false,
    loading: () => <LaptopFallback selectedModule={null} reason="loading" />,
  },
);

const subscribeMedia = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeMedia,
    () => (typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : false),
    () => false,
  );
}

export function LaptopExperience() {
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const {
    state,
    syncScrollScene,
    selectComponent,
    exitInspection,
    selectCameraPreset,
    markCameraSettled,
    toggleExplode,
    toggleLid,
    stepZoom,
    onOrbitStart,
    resetAll,
  } = useLaptopInteraction();

  const whatsappHref = buildWhatsAppUrl();
  const primaryTel = getPhoneHref(false);
  const mapsUrl = getMapsDirectionsUrl();

  const scene1 = STORY_SCENES[0];
  const scene2 = STORY_SCENES[1];
  const scene3 = STORY_SCENES[2];
  const scene4 = STORY_SCENES[3];
  const scene5 = STORY_SCENES[4];
  const scene6 = STORY_SCENES[5];

  return (
    <div
      ref={storyContainerRef}
      className="relative border-b border-border-dark bg-obsidian precision-grid-bg"
    >
      <LaptopScrollTimeline
        containerRef={storyContainerRef}
        reducedMotion={reducedMotion}
        onSceneChange={syncScrollScene}
      />

      <Container>
        <div className="grid grid-cols-1 gap-6 py-4 sm:py-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-10">
          {/* Sticky 3D Studio Stage: sticky at top on mobile/tablet inside container, right 7 cols on desktop */}
          <div className="sticky top-[64px] z-30 bg-obsidian/95 pb-2 pt-1 backdrop-blur-sm lg:order-2 lg:col-span-7 lg:top-[84px] lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <LaptopScene
              selectedModule={state.selectedModule}
              cameraPreset={state.cameraPreset}
              activeSceneIndex={state.activeSceneIndex}
              explodedAmount={state.explodedAmount}
              lidAngle={state.lidAngle}
              zoomStep={state.zoomStep}
              allowOrbit={true}
              onSelectModule={selectComponent}
              onOrbitStart={onOrbitStart}
              onCameraSettled={markCameraSettled}
            />

            <div className="hidden lg:block lg:min-h-[144px]">
              {isDesktop && (
                <>
                  <div className="mt-2.5">
                    <CameraPresetControls
                      cameraPreset={state.cameraPreset}
                      controlOwner={state.controlOwner}
                      phase={state.phase}
                      isExploded={state.explodedAmount > 0.2}
                      isClosed={state.lidAngle < 0.2}
                      zoomStep={state.zoomStep}
                      onSelectPreset={selectCameraPreset}
                      onToggleExplode={toggleExplode}
                      onToggleLid={toggleLid}
                      onStepZoom={stepZoom}
                      onResumeStory={exitInspection}
                      onReset={resetAll}
                    />
                  </div>

                  <div className="mt-2">
                    <SceneProgress
                      activeSceneIndex={state.activeSceneIndex}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Left 5-Column 6-Scene Story Narrative */}
          <div className="min-w-0 space-y-10 sm:space-y-16 lg:order-1 lg:col-span-5 lg:space-y-24">
            {/* SCENE 1 — THE PRECISION REVEAL (Hero, above-the-fold at 1280x800 & 390x844) */}
            <section
              id={scene1.anchor}
              data-story-scene
              data-scene-index={scene1.index}
              className="pt-1 lg:min-h-[540px] lg:pt-6"
            >
              <TechnicalLabel tone="dark">
                BLS / THE PRECISION BENCH · {scene1.code}
              </TechnicalLabel>

              <h1 className="mt-3 max-w-[15ch] font-display text-[1.85rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink-light min-[375px]:text-[2.125rem] sm:text-5xl lg:text-[3.25rem]">
                {scene1.headline}
              </h1>

              <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
                {scene1.copy}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <ActionLink
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="lg"
                  data-testid="hero-whatsapp-cta"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp BLS</span>
                </ActionLink>

                <ActionLink
                  href="#services"
                  variant="secondary"
                  size="lg"
                  data-testid="hero-explore-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("services")?.scrollIntoView({
                      behavior: reducedMotion ? "auto" : "smooth",
                    });
                  }}
                >
                  <span>Explore Our Services</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-dark pt-3.5 text-xs sm:text-sm">
                <a
                  href={primaryTel}
                  className="inline-flex items-center gap-1.5 font-mono text-ink-light tabular-nums hover:text-cyan-bright"
                >
                  <Phone className="h-3.5 w-3.5 text-cyan-bright" aria-hidden="true" />
                  <span>{BUSINESS.contacts.primary.displayNumber}</span>
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink-light"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold-precision" aria-hidden="true" />
                  <span>Old Pallavaram, Chennai</span>
                </a>
              </div>
            </section>

            {/* SCENE 2 — BUILT FROM PRECISION */}
            <section
              id={scene2.anchor}
              data-story-scene
              data-scene-index={scene2.index}
              data-story-reveal
              className={cn(
                "rounded-2xl border p-5 transition-colors sm:p-6 lg:min-h-[400px]",
                state.activeSceneIndex === 1
                  ? "border-cyan-bright/60 bg-slate-deep"
                  : "border-border-dark bg-slate-deep/60",
              )}
            >
              <span className="font-mono text-xs text-cyan-bright">{scene2.code}</span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink-light sm:text-3xl">
                {scene2.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {scene2.copy}
              </p>
              <p className="mt-4 font-mono text-[11px] text-ink-muted">
                Illustrative layered chassis separation: Display → Input Deck → Cooling → Memory &amp; Storage → Logic Board &amp; Battery.
              </p>
            </section>

            {/* SCENE 3 — THE COOLING SYSTEM */}
            <section
              id={scene3.anchor}
              data-story-scene
              data-scene-index={scene3.index}
              data-story-reveal
              className={cn(
                "rounded-2xl border p-5 transition-colors sm:p-6 lg:min-h-[400px]",
                state.activeSceneIndex === 2
                  ? "border-cyan-bright/60 bg-slate-deep"
                  : "border-border-dark bg-slate-deep/60",
              )}
            >
              <span className="font-mono text-xs text-gold-precision">{scene3.code}</span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink-light sm:text-3xl">
                {scene3.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {scene3.copy}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-ink-muted">
                <span className="rounded-md border border-border-dark bg-obsidian px-2.5 py-1">
                  Radial Blower Fan
                </span>
                <span className="rounded-md border border-border-dark bg-obsidian px-2.5 py-1">
                  Dual Copper Heatpipes
                </span>
                <span className="rounded-md border border-border-dark bg-obsidian px-2.5 py-1">
                  Rear Exhaust Fin Stack
                </span>
              </div>
            </section>

            {/* SCENE 4 — THE LOGIC BOARD */}
            <section
              id={scene4.anchor}
              data-story-scene
              data-scene-index={scene4.index}
              data-story-reveal
              className={cn(
                "rounded-2xl border p-5 transition-colors sm:p-6 lg:min-h-[400px]",
                state.activeSceneIndex === 3
                  ? "border-cyan-bright/60 bg-slate-deep"
                  : "border-border-dark bg-slate-deep/60",
              )}
            >
              <span className="font-mono text-xs text-cyan-bright">{scene4.code}</span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink-light sm:text-3xl">
                {scene4.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {scene4.copy}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-ink-muted">
                <span className="rounded-md border border-border-dark bg-obsidian px-2.5 py-1">
                  CPU / GPU Silicon
                </span>
                <span className="rounded-md border border-border-dark bg-obsidian px-2.5 py-1">
                  VRM Power Stages
                </span>
                <span className="rounded-md border border-border-dark bg-obsidian px-2.5 py-1">
                  SO-DIMM &amp; NVMe Slots
                </span>
              </div>
            </section>

            {/* SCENE 5 — THE COMPONENTS THAT MATTER (Interactive Inspection Hub) */}
            <section
              id={scene5.anchor}
              data-story-scene
              data-scene-index={scene5.index}
              className="space-y-4"
            >
              <div>
                <span className="font-mono text-xs text-cyan-bright">{scene5.code}</span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink-light sm:text-3xl">
                  {scene5.headline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {scene5.copy}
                </p>
              </div>

              {/* Mobile/Tablet Preset & Explode Controls sit right above the Inspector */}
              {!isDesktop && (
                <div>
                  <CameraPresetControls
                    cameraPreset={state.cameraPreset}
                    controlOwner={state.controlOwner}
                    phase={state.phase}
                    isExploded={state.explodedAmount > 0.2}
                    isClosed={state.lidAngle < 0.2}
                    zoomStep={state.zoomStep}
                    onSelectPreset={selectCameraPreset}
                    onToggleExplode={toggleExplode}
                    onToggleLid={toggleLid}
                    onStepZoom={stepZoom}
                    onResumeStory={exitInspection}
                    onReset={resetAll}
                  />
                </div>
              )}

              <InspectionPanel
                selectedModule={state.selectedModule}
                onSelectModule={selectComponent}
                onExitInspection={exitInspection}
              />
            </section>

            {/* SCENE 6 — RETURN TO THE COMPLETE MACHINE */}
            <section
              id={scene6.anchor}
              data-story-scene
              data-scene-index={scene6.index}
              data-story-reveal
              className={cn(
                "rounded-2xl border p-5 transition-colors sm:p-6",
                state.activeSceneIndex === 5
                  ? "border-cobalt-hover bg-slate-deep"
                  : "border-border-dark bg-slate-deep/75",
              )}
            >
              <span className="font-mono text-xs text-gold-precision">{scene6.code}</span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink-light sm:text-3xl">
                {scene6.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {scene6.copy}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <ActionLink
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="md"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message {BUSINESS.contacts.primary.displayNumber}</span>
                </ActionLink>
                <ActionLink href={mapsUrl} target="_blank" rel="noopener noreferrer" variant="secondary" size="md">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Directions</span>
                </ActionLink>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
