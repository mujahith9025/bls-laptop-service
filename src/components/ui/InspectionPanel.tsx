"use client";

import { ArrowDownRight, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { ActionLink } from "@/components/ui/Button";
import { ComponentSelector } from "@/components/ui/ComponentSelector";
import type { EnquiryPrefillDetail } from "@/components/sections/EnquiryBuilder";
import { BUSINESS } from "@/data/business";
import { ANATOMY_MODULES, getAnatomyModule } from "@/data/laptop-components";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import type { AnatomyModuleId } from "@/types/business";

const MODULE_SYMPTOM_MAP: Record<AnatomyModuleId, string> = {
  display: "Cracked or flickering display",
  keyboard: "Keyboard or battery issue",
  battery: "Keyboard or battery issue",
  cooling: "Overheating / loud fan",
  motherboard: "No power / motherboard fault",
  storage: "SSD / RAM upgrade",
  ram: "SSD / RAM upgrade",
  hinge: "Broken hinge or liquid spill",
};

interface InspectionPanelProps {
  selectedModule: AnatomyModuleId | null;
  onSelectModule: (id: AnatomyModuleId) => void;
  onExitInspection: () => void;
  reducedMotion?: boolean;
}

export function InspectionPanel({
  selectedModule,
  onSelectModule,
  onExitInspection,
  reducedMotion = false,
}: InspectionPanelProps) {
  const activeSpec = getAnatomyModule(selectedModule) ?? ANATOMY_MODULES[4];

  const whatsappHref = buildWhatsAppUrl({
    deviceCategory: "Laptop",
    issueSummary: `${activeSpec.name} (${activeSpec.confirmedService})`,
  });

  return (
    <aside
      className="rounded-2xl border border-border-dark bg-slate-deep p-5"
      aria-label="Laptop component inspector"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
          Interactive Component Inspection
        </span>
        {selectedModule && (
          <button
            type="button"
            onClick={onExitInspection}
            data-testid="exit-inspection"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-dark bg-obsidian px-3 py-1.5 font-mono text-[11px] text-ink-muted hover:border-cyan-bright/50 hover:text-ink-light cursor-pointer touch-manipulation"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Exit Inspection</span>
          </button>
        )}
      </div>

      <div className="mt-3">
        <ComponentSelector
          selectedModule={selectedModule}
          onSelectModule={onSelectModule}
        />
      </div>

      <div
        id="anatomy-detail-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeSpec.id}`}
        aria-live="polite"
        className="mt-4 border-t border-border-dark pt-4"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-gold-precision">{activeSpec.code}</span>
          <span className="font-mono text-[11px] text-ink-muted">
            Illustrative architecture
          </span>
        </div>

        <h3 className="mt-1 font-display text-xl font-semibold text-ink-light">
          {activeSpec.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {activeSpec.functionSummary}
        </p>

        <ul className="mt-3 space-y-1 text-sm text-ink-light/90">
          {activeSpec.commonSymptoms.map((sym) => (
            <li key={sym} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-bright"
                aria-hidden="true"
              />
              <span>{sym}</span>
            </li>
          ))}
        </ul>

        <div className="mt-3.5 rounded-xl border border-cobalt/50 bg-cobalt/15 px-3.5 py-2.5">
          <div className="font-mono text-[10px] tracking-wider text-cyan-bright uppercase">
            Related Confirmed Service
          </div>
          <div className="mt-0.5 text-sm font-medium text-ink-light">
            {activeSpec.confirmedService}
          </div>
        </div>

        <p className="mt-2.5 text-[11px] text-ink-muted">
          Illustrative internal hardware architecture: exact component layout varies by laptop
          brand and model.
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          data-testid="anatomy-prefill-enquiry"
          onClick={() => {
            const detail: EnquiryPrefillDetail = {
              categoryId: "laptop",
              symptom: MODULE_SYMPTOM_MAP[activeSpec.id],
              note: `Inspecting ${activeSpec.name} (${activeSpec.confirmedService}).`,
            };
            window.dispatchEvent(new CustomEvent<EnquiryPrefillDetail>("bls:prefill-enquiry", { detail }));
            document.getElementById("triage")?.scrollIntoView({
              behavior: reducedMotion ? "auto" : "smooth",
            });
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-cyan-bright/60 bg-obsidian px-4 py-2 text-sm font-semibold text-cyan-bright transition-colors hover:bg-cobalt/30 cursor-pointer touch-manipulation"
        >
          <span>Add to Enquiry Brief</span>
          <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <ActionLink
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          size="md"
          className="flex-1"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Ask on WhatsApp</span>
        </ActionLink>
        <ActionLink
          href={getPhoneHref(false)}
          variant="secondary"
          size="md"
          aria-label={`Call ${BUSINESS.contacts.primary.displayNumber}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </ActionLink>
      </div>
    </aside>
  );
}
