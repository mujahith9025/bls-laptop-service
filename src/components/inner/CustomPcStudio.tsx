"use client";

import { useId, useState } from "react";
import { Cpu, MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { TextInput } from "@/components/ui/FormPrimitives";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

const WORKLOADS = [
  "Everyday Computing & Browse",
  "Office / Productivity Multi-Screen",
  "Photo, Video & 3D Editing",
  "Gaming Build",
  "Software Engineering & High-Load Compute",
] as const;

const DISPLAY_TARGETS = [
  "1080p Everyday / High Refresh",
  "1440p Studio / Gaming",
  "4K / Multi-Monitor",
  "Using Existing Monitor",
] as const;

const FORM_FACTORS = [
  "Compact Micro-ATX",
  "Balanced Mid-Tower Airflow",
  "Quiet Focus Workstation",
] as const;

export function CustomPcStudio() {
  const formId = useId();
  const [workload, setWorkload] = useState<string>(WORKLOADS[0]);
  const [displayTarget, setDisplayTarget] = useState<string>(DISPLAY_TARGETS[1]);
  const [formFactor, setFormFactor] = useState<string>(FORM_FACTORS[1]);
  const [budgetNote, setBudgetNote] = useState("");
  const [appsNote, setAppsNote] = useState("");
  const [existingPartsNote, setExistingPartsNote] = useState("");
  const [useSecondary, setUseSecondary] = useState(false);

  const combinedNotes = [
    `Display Target: ${displayTarget}`,
    `Chassis / Cooling: ${formFactor}`,
    budgetNote.trim() ? `Budget Range: ${budgetNote.trim()}` : null,
    appsNote.trim() ? `Primary Apps / Games: ${appsNote.trim()}` : null,
    existingPartsNote.trim() ? `Existing Components: ${existingPartsNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const payload = {
    deviceCategory: "Custom PC Builds",
    issueSummary: workload,
    notes: combinedNotes,
  };

  const whatsappUrl = buildWhatsAppUrl(payload, useSecondary);
  const activeChannel = useSecondary ? BUSINESS.contacts.secondary : BUSINESS.contacts.primary;

  const summaryRows = [
    { label: "Intended Use", value: workload },
    { label: "Display Target", value: displayTarget },
    { label: "Chassis / Cooling", value: formFactor },
    budgetNote.trim() ? { label: "Approximate Budget", value: budgetNote.trim() } : null,
    appsNote.trim() ? { label: "Apps / Software", value: appsNote.trim() } : null,
    existingPartsNote.trim() ? { label: "Existing Parts", value: existingPartsNote.trim() } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const copyText = summaryRows.map((r) => `${r.label}: ${r.value}`).join("\n");

  return (
    <section
      id="build-enquiry"
      aria-labelledby="custom-pc-configurator-heading"
      data-testid="custom-pc-configurator"
      className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-link uppercase">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Interactive Build Brief</span>
            </div>
            <h2
              id="custom-pc-configurator-heading"
              className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl"
            >
              Share your build requirements.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Pick what fits your workload—optional details only, zero fixed retail lock-ins. Your
              selections prepare a clean WhatsApp message to discuss options directly with BLS.
            </p>

            <div className="mt-6 rounded-2xl border border-hairline bg-surface-recessed p-5">
              <div className="text-xs font-semibold text-brand-link uppercase">
                Live Build Summary
              </div>
              <dl data-testid="custom-pc-preview" className="mt-3 space-y-1.5 text-sm">
                {summaryRows.map((row) => (
                  <div key={row.label} className="flex flex-wrap gap-1.5">
                    <dt className="font-semibold text-ink">{row.label}:</dt>
                    <dd className="text-ink-secondary">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-5 rounded-2xl border border-hairline bg-canvas p-5 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-7">
            <div>
              <div className="mb-2 text-sm font-semibold text-ink">1. Intended Use</div>
              <div className="flex flex-wrap gap-2">
                {WORKLOADS.map((item) => {
                  const picked = workload === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => setWorkload(item)}
                      className={cn(
                        "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-sm",
                        picked
                          ? "border-brand bg-brand text-white"
                          : "border-field-border bg-surface text-ink hover:bg-surface-recessed",
                      )}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-ink">
                2. Target Monitor or Resolution
              </div>
              <div className="flex flex-wrap gap-2">
                {DISPLAY_TARGETS.map((item) => {
                  const picked = displayTarget === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => setDisplayTarget(item)}
                      className={cn(
                        "min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-sm",
                        picked
                          ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                          : "border-hairline bg-surface text-ink-secondary hover:border-field-border",
                      )}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-ink">
                3. Case Size &amp; Noise Focus
              </div>
              <div className="flex flex-wrap gap-2">
                {FORM_FACTORS.map((item) => {
                  const picked = formFactor === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => setFormFactor(item)}
                      className={cn(
                        "min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-sm",
                        picked
                          ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                          : "border-hairline bg-surface text-ink-secondary hover:border-field-border",
                      )}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextInput
                id={`${formId}-budget`}
                label="Approximate budget"
                optionalNote="(optional)"
                maxLength={60}
                value={budgetNote}
                onChange={(e) => setBudgetNote(e.target.value)}
                placeholder="e.g., ₹55,000 – ₹75,000"
              />
              <TextInput
                id={`${formId}-apps`}
                label="Primary apps or workloads"
                optionalNote="(optional)"
                maxLength={100}
                value={appsNote}
                onChange={(e) => setAppsNote(e.target.value)}
                placeholder="e.g., Premiere, VS Code, AutoCAD"
              />
            </div>

            <TextInput
              id={`${formId}-existing`}
              label="Any existing components to reuse"
              optionalNote="(optional)"
              maxLength={120}
              value={existingPartsNote}
              onChange={(e) => setExistingPartsNote(e.target.value)}
              placeholder="e.g., Already own monitor, SSD, or keyboard"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
              <span className="text-xs font-semibold text-ink-muted-ui uppercase">
                WhatsApp Line
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={!useSecondary}
                  onClick={() => setUseSecondary(false)}
                  className={cn(
                    "min-h-[44px] rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums cursor-pointer",
                    !useSecondary
                      ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                      : "border-hairline bg-surface text-ink-secondary",
                  )}
                >
                  {BUSINESS.contacts.primary.displayNumber}
                </button>
                <button
                  type="button"
                  aria-pressed={useSecondary}
                  onClick={() => setUseSecondary(true)}
                  className={cn(
                    "min-h-[44px] rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums cursor-pointer",
                    useSecondary
                      ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                      : "border-hairline bg-surface text-ink-secondary",
                  )}
                >
                  {BUSINESS.contacts.secondary.displayNumber}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="custom-pc-whatsapp-submit"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp-fill px-5 py-3 text-sm font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open Build Brief in WhatsApp</span>
              </a>
              <CopyButton
                text={copyText}
                label="Copy Build Brief"
                copiedLabel="Brief Copied"
                tone="auto"
                className="min-h-[48px]"
              />
              <a
                href={getPhoneHref(useSecondary)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-field-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-recessed"
              >
                <Phone className="h-4 w-4 text-brand-link" aria-hidden="true" />
                <span className="font-mono tabular-nums">{activeChannel.displayNumber}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
