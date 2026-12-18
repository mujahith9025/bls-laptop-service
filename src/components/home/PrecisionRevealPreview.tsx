"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Layers, MessageCircle, RotateCcw } from "lucide-react";
import { PrecisionRevealFallback } from "@/components/home/PrecisionRevealFallback";
import { REVEAL_ZONES, type RevealZoneId } from "@/components/home/precision-reveal-zones";
import type { HomeEnquiryPrefillDetail } from "@/components/home/QuickEnquiry";
import { ActionLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buildWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

const LazyPrecisionReveal3D = dynamic(
  () => import("@/components/three/PrecisionReveal3D").then((mod) => mod.PrecisionReveal3D),
  { ssr: false },
);

export function PrecisionRevealPreview() {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [insideView, setInsideView] = useState(true);
  const [activeId, setActiveId] = useState<RevealZoneId>("motherboard");
  const [resetCounter, setResetCounter] = useState(0);

  const [isInView, setIsInView] = useState(false);
  const [isDesktopWidth, setIsDesktopWidth] = useState(false);
  const [userPrefers3D, setUserPrefers3D] = useState<boolean | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Detect desktop/tablet width cleanly post-mount without hydration mismatch
  useEffect(() => {
    const updateWidth = () => setIsDesktopWidth(window.innerWidth >= 768);
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Lazy mount 3D only when user scrolls close to Section 05
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: "220px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const canRender3D = !reducedMotion && !webglFailed;
  const shouldRender3D =
    canRender3D && (userPrefers3D !== null ? userPrefers3D : isDesktopWidth) && isInView;

  const activeZone = REVEAL_ZONES.find((z) => z.id === activeId) ?? REVEAL_ZONES[3];

  const handlePrefill = () => {
    const detail: HomeEnquiryPrefillDetail = {
      categoryId: "laptop",
      issueSummary: activeZone.enquirySymptom,
    };
    window.dispatchEvent(
      new CustomEvent<HomeEnquiryPrefillDetail>("bls:prefill-enquiry", { detail }),
    );
    document.getElementById("triage")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const handleSelectZone = (zoneId: RevealZoneId) => {
    setActiveId(zoneId);
    if (!insideView && zoneId !== "screen-hinges") {
      setInsideView(true);
    }
  };

  const directWhatsApp = buildWhatsAppUrl({
    deviceCategory: "Laptop Services",
    issueSummary: `${activeZone.label} — ${activeZone.enquirySymptom}`,
  });

  return (
    <div id="precision-reveal" ref={rootRef} data-testid="precision-reveal-preview">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          headingId="precision-reveal-heading"
          tone="auto"
          label="Inside Your Machine"
          title="The Precision Reveal — Interactive Hardware View."
          description="Explore five key laptop zones in 3D or schematic cutaway to understand what might need care."
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={insideView}
            data-testid="reveal-mode-toggle"
            onClick={() => setInsideView((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-field-border bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-recessed cursor-pointer touch-manipulation"
          >
            <Layers className="h-4 w-4 text-brand-link" aria-hidden="true" />
            <span>{insideView ? "View Closed Shell" : "View Inside Layers"}</span>
          </button>
          <button
            type="button"
            data-testid="reveal-reset-btn"
            onClick={() => {
              setInsideView(true);
              setActiveId("motherboard");
              setResetCounter((c) => c + 1);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink cursor-pointer touch-manipulation"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Studio Showcase Container: Theme-neutral Obsidian hardware stage + Adaptive Right Panel */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {shouldRender3D ? (
          <LazyPrecisionReveal3D
            activeId={activeId}
            insideView={insideView}
            resetCounter={resetCounter}
            isVisible={isInView}
            onSelectZone={handleSelectZone}
            onWebGLError={() => setWebglFailed(true)}
            onSwitchToStatic={() => setUserPrefers3D(false)}
          />
        ) : (
          <PrecisionRevealFallback
            activeId={activeId}
            insideView={insideView}
            reducedMotion={reducedMotion}
            onSelectZone={handleSelectZone}
            canLaunch3D={canRender3D}
            onLaunch3D={() => setUserPrefers3D(true)}
            statusNote={
              webglFailed
                ? "Showing accessible layer diagram (3D hardware acceleration unavailable on this browser)."
                : reducedMotion
                  ? "Showing reduced-motion layer diagram based on your system preferences."
                  : undefined
            }
          />
        )}

        {/* Right Theme-Adaptive Inspector Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
              Inspect hardware zone
            </div>

            {/* Accessible Keyboard Tablist */}
            <div
              role="tablist"
              aria-label="Select laptop hardware zone"
              className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1"
            >
              {REVEAL_ZONES.map((zone, idx) => {
                const selected = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls="precision-reveal-detail"
                    data-testid={`reveal-tab-${zone.id}`}
                    onClick={() => handleSelectZone(zone.id)}
                    onKeyDown={(e) => {
                      const total = REVEAL_ZONES.length;
                      let nextIdx: number | null = null;
                      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                        nextIdx = (idx + 1) % total;
                      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                        nextIdx = (idx - 1 + total) % total;
                      } else if (e.key === "Home") nextIdx = 0;
                      else if (e.key === "End") nextIdx = total - 1;
                      if (nextIdx !== null) {
                        e.preventDefault();
                        handleSelectZone(REVEAL_ZONES[nextIdx].id);
                        tabRefs.current[nextIdx]?.focus();
                      }
                    }}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between rounded-lg border px-3.5 py-2 text-left text-sm font-medium cursor-pointer touch-manipulation",
                      selected
                        ? "border-brand bg-brand text-white"
                        : "border-hairline bg-surface-recessed/70 text-ink hover:border-field-border",
                    )}
                  >
                    <span>
                      <span className="mr-2 font-mono text-xs opacity-80">{zone.num}</span>
                      {zone.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id="precision-reveal-detail"
              role="tabpanel"
              aria-live="polite"
              className="mt-5 border-t border-hairline pt-5"
            >
              <h3 className="font-display text-xl font-semibold text-ink">
                {activeZone.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {activeZone.summary}
              </p>

              <div className="mt-4 rounded-xl border border-hairline bg-surface-recessed p-3.5">
                <div className="text-xs font-semibold text-brand-link uppercase">
                  How BLS helps
                </div>
                <div className="mt-1 text-sm font-medium text-ink">{activeZone.service}</div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-hairline pt-4 sm:flex-row">
            <button
              type="button"
              onClick={handlePrefill}
              data-testid="reveal-prefill-enquiry"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-field-border bg-surface-recessed px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-link cursor-pointer touch-manipulation"
            >
              <span>Pre-fill Enquiry</span>
              <ArrowDownRight className="h-4 w-4 text-brand-link" aria-hidden="true" />
            </button>

            <ActionLink
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="md"
              className="flex-1"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </ActionLink>
          </div>
        </div>
      </div>
    </div>
  );
}
