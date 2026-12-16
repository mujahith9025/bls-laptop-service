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
      "Turn the device off immediately and unplug the charger / peripherals.",
      "Blot visible moisture gently and keep the chassis angled so liquid drains away from the board.",
      "Schedule a prompt board inspection before corrosion spreads across power rails.",
    ],
    avoid: "Do not plug the adapter back in to 'test' or apply hot air from a hair dryer.",
    prefillCategory: "laptop",
    prefillSymptom: "Broken hinge or liquid spill",
    prefillNote: "Liquid exposure — requesting board inspection.",
  },
  {
    id: "no-power",
    label: "Won't Power On",
    urgency: "Urgent",
    doFirst: [
      "Check if the charger indicator LED lights up steadily without flickering.",
      "Disconnect external USB hubs or storage drives before trying a single boot check.",
      "Note whether fans spin briefly or caps-lock blinks without display.",
    ],
    avoid: "Avoid repeatedly pressing power with a warm adapter if you notice a burning odor.",
    prefillCategory: "laptop",
    prefillSymptom: "No power / motherboard fault",
    prefillNote: "Device refuses to power on cleanly.",
  },
  {
    id: "slow-boot",
    label: "Slow Boot / Lag",
    urgency: "Upgrade Check",
    doFirst: [
      "Slow startup often improves significantly with an NVMe SSD & dual-channel RAM upgrade check.",
      "Check available drive free space (nearly full SSDs/HDDs degrade responsiveness).",
      "Combine storage/memory inspection with thermal dust clearing if fans also rev frequently.",
    ],
    avoid: "Avoid wiping or formatting drives yourself before important files are backed up.",
    prefillCategory: "laptop",
    prefillSymptom: "SSD / RAM upgrade",
    prefillNote: "Slow performance — checking SSD/RAM upgrade & health options.",
  },
  {
    id: "overheating",
    label: "Hot / Loud Fan",
    urgency: "Advisory",
    doFirst: [
      "Place the laptop on a firm, flat surface so bottom intake louvers stay unblocked.",
      "Listen for grinding fan bearing noise versus smooth high-RPM thermal throttling.",
      "Ask for an internal fin-stack clean & fresh thermal compound inspection.",
    ],
    avoid: "Avoid running heavy games or renders on bedsheets/pillows blocking rear exhaust vents.",
    prefillCategory: "laptop",
    prefillSymptom: "Overheating / loud fan",
    prefillNote: "Runs hot or fan noisy — requesting thermal maintenance check.",
  },
  {
    id: "screen-flicker",
    label: "Screen Flicker / Dark",
    urgency: "Advisory",
    doFirst: [
      "Notice if faint icons appear under a flashlight or if movement of the lid triggers flicker.",
      "Test briefly with an external HDMI/USB-C monitor if available to help distinguish panel vs board.",
      "Bring the laptop in with lid carefully supported if hinges feel stiff.",
    ],
    avoid: "Avoid forcing a stiff screen bezel open from one corner; pressure can crack LCD glass.",
    prefillCategory: "laptop",
    prefillSymptom: "Cracked or flickering display",
    prefillNote: "Display blackout or flicker issue.",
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
      className="mt-10 rounded-2xl border border-border-dark bg-slate-deep/80 p-5 sm:p-6"
      data-testid="safe-care-guide"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-border-dark pb-4 lg:flex-row lg:items-center">
        <div>
          <div className="font-mono text-xs tracking-wider text-gold-precision uppercase">
            Pre-Visit Triage &amp; Safe Care Guide
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-light sm:text-xl">
            Not sure what to do right now? Pick a symptom.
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

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        <div className="space-y-2.5 lg:col-span-8">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase">
            <span
              className={cn(
                "rounded px-2 py-0.5 font-semibold",
                current.urgency === "Urgent"
                  ? "bg-amber-500/15 text-amber-300"
                  : current.urgency === "Upgrade Check"
                    ? "bg-whatsapp/15 text-whatsapp"
                    : "bg-cyan-bright/15 text-cyan-bright",
              )}
            >
              {current.urgency}
            </span>
            <span className="text-ink-muted">Safe pre-bench steps</span>
          </div>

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

        <div className="flex flex-col items-start gap-2 lg:col-span-4 lg:items-end">
          <button
            type="button"
            onClick={handlePrefill}
            data-testid="care-prefill-btn"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-cobalt px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-action cursor-pointer touch-manipulation lg:w-auto"
          >
            <span>Prepare {current.label} Brief</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-[11px] text-ink-muted">
            Pre-fills the enquiry form cleanly without sending anything yet.
          </span>
        </div>
      </div>
    </div>
  );
}
