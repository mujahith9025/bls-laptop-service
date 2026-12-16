"use client";

import { useId, useState } from "react";
import { Cpu, MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

const WORKLOADS = [
  "Gaming Build",
  "Video Editing / 3D Rendering",
  "Programming & AI Local Dev",
  "Office / Multi-Monitor Desk",
] as const;

const DISPLAY_TARGETS = [
  "1080p High-Refresh",
  "1440p Studio / Gaming",
  "4K / Multi-Monitor",
  "Existing Monitor",
] as const;

const FORM_FACTORS = [
  "Compact Micro-ATX",
  "Balanced Mid-Tower Airflow",
  "Whisper Quiet Workstation",
] as const;

export function CustomPcConfigurator() {
  const formId = useId();
  const [workload, setWorkload] = useState<string>(WORKLOADS[0]);
  const [displayTarget, setDisplayTarget] = useState<string>(DISPLAY_TARGETS[1]);
  const [formFactor, setFormFactor] = useState<string>(FORM_FACTORS[1]);
  const [budgetNote, setBudgetNote] = useState("");
  const [appsNote, setAppsNote] = useState("");
  const [useSecondary, setUseSecondary] = useState(false);

  const combinedNotes = [
    `Display Target: ${displayTarget}`,
    `Chassis / Cooling: ${formFactor}`,
    budgetNote.trim() ? `Budget Range: ${budgetNote.trim()}` : null,
    appsNote.trim() ? `Apps / Games: ${appsNote.trim()}` : null,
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

  const summaryText = [
    "Custom PC Build Brief",
    `Workload: ${workload}`,
    `Display Target: ${displayTarget}`,
    `Chassis / Cooling: ${formFactor}`,
    budgetNote.trim() ? `Comfortable Budget: ${budgetNote.trim()}` : null,
    appsNote.trim() ? `Primary Apps / Games: ${appsNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      aria-labelledby="custom-pc-configurator-heading"
      data-testid="custom-pc-configurator"
      className="border-b border-border-dark bg-obsidian py-14 text-ink-light sm:py-18"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-gold-precision uppercase">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Bespoke Build Planner</span>
            </div>
            <h2
              id="custom-pc-configurator-heading"
              className="mt-3 font-display text-2xl font-bold text-ink-light sm:text-3xl"
            >
              Configure your custom PC requirement brief.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              We assemble systems matched to your exact software, thermal expectations, and budget
              rather than forcing fixed retail bundles. Select your targets to generate a clean
              workshop brief.
            </p>
            <div className="mt-6 rounded-xl border border-border-dark bg-slate-deep p-4">
              <div className="font-mono text-[10px] tracking-wider text-cyan-bright uppercase">
                Live Build Spec Preview
              </div>
              <pre
                data-testid="custom-pc-preview"
                className="mt-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink-light/90"
              >
                {summaryText}
              </pre>
            </div>
          </div>

          <div className="space-y-5 rounded-2xl border border-border-dark bg-slate-deep p-5 sm:p-6 lg:col-span-7">
            <div>
              <div className="mb-2 font-mono text-[11px] text-ink-muted uppercase">
                1. Primary Workload
              </div>
              <div className="flex flex-wrap gap-2">
                {WORKLOADS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={workload === item}
                    onClick={() => setWorkload(item)}
                    className={cn(
                      "min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-[13px]",
                      workload === item
                        ? "border-gold-precision bg-gold-precision/15 text-gold-precision"
                        : "border-border-dark bg-obsidian text-ink-light hover:border-cyan-bright/50",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] text-ink-muted uppercase">
                2. Target Monitor / Resolution
              </div>
              <div className="flex flex-wrap gap-2">
                {DISPLAY_TARGETS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={displayTarget === item}
                    onClick={() => setDisplayTarget(item)}
                    className={cn(
                      "min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer touch-manipulation",
                      displayTarget === item
                        ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                        : "border-border-dark bg-obsidian text-ink-muted hover:border-cyan-bright/45 hover:text-ink-light",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] text-ink-muted uppercase">
                3. Chassis &amp; Acoustic Preference
              </div>
              <div className="flex flex-wrap gap-2">
                {FORM_FACTORS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={formFactor === item}
                    onClick={() => setFormFactor(item)}
                    className={cn(
                      "min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer touch-manipulation",
                      formFactor === item
                        ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                        : "border-border-dark bg-obsidian text-ink-muted hover:border-cyan-bright/45 hover:text-ink-light",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${formId}-budget`}
                  className="block font-mono text-[11px] text-ink-muted uppercase"
                >
                  Comfortable Budget (Optional)
                </label>
                <input
                  id={`${formId}-budget`}
                  name="budgetNote"
                  type="text"
                  autoComplete="off"
                  maxLength={60}
                  value={budgetNote}
                  onChange={(e) => setBudgetNote(e.target.value)}
                  placeholder="Share your comfortable target range"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-dark bg-obsidian px-3.5 py-2 text-sm text-ink-light placeholder:text-ink-muted/60 focus:border-cyan-bright"
                />
              </div>

              <div>
                <label
                  htmlFor={`${formId}-apps`}
                  className="block font-mono text-[11px] text-ink-muted uppercase"
                >
                  Key Software / Games (Optional)
                </label>
                <input
                  id={`${formId}-apps`}
                  name="appsNote"
                  type="text"
                  autoComplete="off"
                  maxLength={80}
                  value={appsNote}
                  onChange={(e) => setAppsNote(e.target.value)}
                  placeholder="e.g., Premiere, Blender, AutoCAD, Valorant"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-dark bg-obsidian px-3.5 py-2 text-sm text-ink-light placeholder:text-ink-muted/60 focus:border-cyan-bright"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-dark pt-4">
              <span className="font-mono text-[11px] text-ink-muted uppercase">
                Contact Line:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setUseSecondary(false)}
                  aria-pressed={!useSecondary}
                  className={cn(
                    "min-h-[44px] rounded-md border px-3 py-1.5 font-mono text-xs tabular-nums cursor-pointer",
                    !useSecondary
                      ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                      : "border-border-dark bg-obsidian text-ink-muted",
                  )}
                >
                  {BUSINESS.contacts.primary.displayNumber}
                </button>
                <button
                  type="button"
                  onClick={() => setUseSecondary(true)}
                  aria-pressed={useSecondary}
                  className={cn(
                    "min-h-[44px] rounded-md border px-3 py-1.5 font-mono text-xs tabular-nums cursor-pointer",
                    useSecondary
                      ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                      : "border-border-dark bg-obsidian text-ink-muted",
                  )}
                >
                  {BUSINESS.contacts.secondary.displayNumber}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="custom-pc-whatsapp-submit"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-whatsapp bg-whatsapp px-5 py-3 text-sm font-semibold text-obsidian transition-opacity hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Build Brief via WhatsApp</span>
              </a>
              <CopyButton
                text={summaryText}
                label="Copy Spec"
                copiedLabel="Spec Copied"
                tone="dark"
                className="min-h-[48px]"
              />
              <a
                href={getPhoneHref(useSecondary)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-border-dark bg-obsidian px-4 py-3 text-sm font-medium text-ink-light hover:border-cyan-bright"
              >
                <Phone className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
                <span className="font-mono tabular-nums">{activeChannel.displayNumber}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
