"use client";

import { MessageCircle, Phone, RotateCcw } from "lucide-react";
import { ActionLink } from "@/components/ui/Button";
import { ComponentSelector } from "@/components/ui/ComponentSelector";
import { BUSINESS } from "@/data/business";
import { ANATOMY_MODULES, getAnatomyModule } from "@/data/laptop-components";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import type { AnatomyModuleId } from "@/types/business";

interface InspectionPanelProps {
  selectedModule: AnatomyModuleId | null;
  onSelectModule: (id: AnatomyModuleId) => void;
  onExitInspection: () => void;
}

export function InspectionPanel({
  selectedModule,
  onSelectModule,
  onExitInspection,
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
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-border-dark bg-obsidian px-2.5 py-1 font-mono text-[11px] text-ink-muted hover:border-cyan-bright/50 hover:text-ink-light cursor-pointer"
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
          Illustrative internal hardware architecture — exact component layout varies by laptop
          brand and model.
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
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
