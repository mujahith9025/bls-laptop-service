"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDownRight, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { HardwareLayerBench } from "@/components/bench/HardwareLayerBench";
import { PrecisionWorkbenchHero } from "@/components/bench/PrecisionWorkbenchHero";
import { Container } from "@/components/layout/Container";
import { SafeCareGuide } from "@/components/sections/SafeCareGuide";
import { ActionLink } from "@/components/ui/Button";
import { InspectionPanel } from "@/components/ui/InspectionPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { WorkshopStatusBadge } from "@/components/ui/WorkshopStatusBadge";
import { BUSINESS } from "@/data/business";
import { ANATOMY_MODULES } from "@/data/laptop-components";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import type { AnatomyModuleId } from "@/types/business";

export function PrecisionHeroSection() {
  const reducedMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl();
  const primaryTel = getPhoneHref(false);
  const mapsUrl = getMapsDirectionsUrl();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="border-b border-border-dark bg-obsidian precision-grid-bg py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Minimal Editorial Hierarchy & Conversion Actions */}
          <div className="lg:col-span-5">
            <TechnicalLabel tone="dark">
              BLS / THE PRECISION BENCH · OLD PALLAVARAM
            </TechnicalLabel>

            <h1
              id="hero-heading"
              className="mt-4 max-w-[14ch] font-display text-[2rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink-light sm:text-5xl lg:text-[3.35rem]"
            >
              Precision begins beneath the surface.
            </h1>

            <p className="mt-4 max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
              All-brand laptop &amp; desktop repair, bespoke custom PC builds, and mobile &amp;
              tablet service at Pallava Garden, Old Pallavaram.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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
                <span>Explore Services</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-dark pt-4 text-xs sm:text-sm">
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
                <span>Old Pallavaram</span>
              </a>
              <span className="inline-flex items-center gap-1 font-mono text-ink-muted tabular-nums">
                <Star className="h-3.5 w-3.5 fill-current text-gold-precision" aria-hidden="true" />
                <span>
                  {BUSINESS.reviewSnapshot.rating} ({BUSINESS.reviewSnapshot.reviewCount})
                </span>
              </span>
              <WorkshopStatusBadge variant="inline" />
            </div>
          </div>

          {/* Right Interactive Architectural Workbench */}
          <div className="min-w-0 lg:col-span-7">
            <PrecisionWorkbenchHero reducedMotion={reducedMotion} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HardwareAnatomySection() {
  const reducedMotion = useReducedMotion();
  const [selectedModule, setSelectedModule] = useState<AnatomyModuleId | null>(null);
  const [exploded, setExploded] = useState(true);

  useEffect(() => {
    const rawModule = new URLSearchParams(window.location.search).get("module");
    if (!rawModule) return;
    const isValid = ANATOMY_MODULES.some((m) => m.id === rawModule);
    if (isValid) {
      queueMicrotask(() => {
        setSelectedModule(rawModule as AnatomyModuleId);
        setExploded(true);
      });
    }
  }, []);

  const handleSelectModule = useCallback((id: AnatomyModuleId) => {
    setSelectedModule(id);
    setExploded(true);
  }, []);

  const handleResetOverview = useCallback(() => {
    setSelectedModule(null);
  }, []);

  return (
    <section
      id="anatomy"
      aria-labelledby="anatomy-heading"
      className="border-b border-border-dark bg-obsidian py-16 text-ink-light sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          headingId="anatomy-heading"
          tone="dark"
          label="INTERACTIVE HARDWARE LAYER X-RAY"
          title="Explore what’s inside."
          description="Inspect our illustrative multi-plane laptop architecture to see how core subsystems connect—and pre-fill any component directly into your enquiry brief."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <HardwareLayerBench
              selectedModule={selectedModule}
              exploded={exploded}
              onSelectModule={handleSelectModule}
              onToggleExploded={() => setExploded((prev) => !prev)}
              onResetOverview={handleResetOverview}
            />
          </div>

          <div className="lg:col-span-5">
            <InspectionPanel
              selectedModule={selectedModule}
              onSelectModule={handleSelectModule}
              onExitInspection={handleResetOverview}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        <SafeCareGuide />
      </Container>
    </section>
  );
}
