"use client";

import { useState } from "react";
import { AlertTriangle, ArrowDownRight, CheckCircle2 } from "lucide-react";
import type { EnquiryPrefillDetail } from "@/components/sections/EnquiryBuilder";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

interface CareScenario {
  id: string;
  label: string;
  urgency: "Urgent" | "Advisory" | "Upgrade Check";
  doFirst: readonly string[];
  avoid: string;
  prefillCategory: DeviceCategoryId;
  prefillSymptom: string;
  prefillNote: string;
}

const SCENARIOS: readonly CareScenario[] = [
  {
    id: "liquid-spill",
    label: "Liquid Spill",
    urgency: "Urgent",
    doFirst: [
      "Power off and unplug the charger right away.",
      "Blot gently and bring it in promptly before board corrosion starts.",
    ],
    avoid: "Do not plug the charger back in or use a hair dryer.",
    prefillCategory: "laptop",
    prefillSymptom: "Broken hinge or liquid spill",
    prefillNote: "Liquid spill — requesting board inspection.",
  },
  {
    id: "no-power",
    label: "Won't Turn On",
    urgency: "Urgent",
    doFirst: [
      "Check if the charger LED turns on steadily without flickering.",
      "Unplug USB devices and try powering on once cleanly.",
    ],
    avoid: "Stop pressing power repeatedly if the charger feels hot or smells burnt.",
    prefillCategory: "laptop",
    prefillSymptom: "No power / motherboard fault",
    prefillNote: "Laptop/device not turning on.",
  },
  {
    id: "slow-boot",
    label: "Very Slow",
    urgency: "Upgrade Check",
    doFirst: [
      "An SSD or RAM upgrade check can make older laptops feel fast again.",
      "Pair it with fan cleaning if your laptop heats up quickly.",
    ],
    avoid: "Do not reset or format drives before your important files are backed up.",
    prefillCategory: "laptop",
    prefillSymptom: "SSD / RAM upgrade",
    prefillNote: "Slow speed — looking for SSD/RAM upgrade check.",
  },
  {
    id: "overheating",
    label: "Hot / Loud Fan",
    urgency: "Advisory",
    doFirst: [
      "Keep the laptop on a flat desk so bottom vents stay open.",
      "Bring it in for fan dust cleaning and fresh thermal paste.",
    ],
    avoid: "Avoid using heavy apps while on a bed or pillow blocking air vents.",
    prefillCategory: "laptop",
    prefillSymptom: "Overheating / loud fan",
    prefillNote: "Overheating or loud fan noise.",
  },
  {
    id: "screen-flicker",
    label: "Screen Issue",
    urgency: "Advisory",
    doFirst: [
      "Check if connecting an external monitor/TV still shows your desktop.",
      "Support loose or tight hinges cleanly while closing the lid.",
    ],
    avoid: "Do not push hard on corners of a stiff screen lid.",
    prefillCategory: "laptop",
    prefillSymptom: "Cracked or flickering display",
    prefillNote: "Display dark, cracked, or flickering.",
  },
];

export function SafeCareGuide() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  const handlePrefill = () => {
    const detail: EnquiryPrefillDetail = {
      categoryId: current.prefillCategory,
      symptom: current.prefillSymptom,
      note: current.prefillNote,
    };
    window.dispatchEvent(new CustomEvent<EnquiryPrefillDetail>("bls:prefill-enquiry", { detail }));
    document.getElementById("triage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="mt-8 rounded-2xl border border-border-dark bg-slate-deep/80 p-5"
      data-testid="safe-care-guide"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-border-dark pb-4 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-display text-base font-semibold text-ink-light sm:text-lg">
            Quick safety tips before you visit
          </h3>
        </div>
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Urgent symptom safe care scenarios"
        >
          {SCENARIOS.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`care-tab-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer touch-manipulation",
                  active
                    ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                    : "border-border-dark bg-obsidian text-ink-muted hover:border-cyan-bright/45 hover:text-ink-light",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
        <div className="space-y-2 lg:col-span-8">
          <ul className="space-y-1.5 text-sm text-ink-light/90">
            {current.doFirst.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-bright" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <p className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
            <span>{current.avoid}</span>
          </p>
        </div>

        <div className="flex flex-col items-start gap-1.5 lg:col-span-4 lg:items-end">
          <button
            type="button"
            onClick={handlePrefill}
            data-testid="care-prefill-btn"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-cobalt px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-action cursor-pointer touch-manipulation lg:w-auto"
          >
            <span>Enquire About {current.label}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
