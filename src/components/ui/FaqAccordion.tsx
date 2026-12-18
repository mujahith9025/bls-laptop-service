"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/business";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: readonly FaqItem[];
  tone?: "auto" | "light" | "dark";
}

export function FaqAccordion({ items, tone = "auto" }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const wrapperClass =
    tone === "light"
      ? "divide-y divide-border-light rounded-2xl border border-border-light bg-surface-white"
      : tone === "dark"
        ? "divide-y divide-border-dark rounded-2xl border border-border-dark bg-slate-deep text-ink-light"
        : "divide-y divide-hairline rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-card)]";

  const triggerClass =
    tone === "light"
      ? "text-ink-dark hover:bg-alabaster/70"
      : tone === "dark"
        ? "text-ink-light hover:bg-charcoal-elevated/60"
        : "text-ink hover:bg-surface-recessed/50";

  const answerClass =
    tone === "light"
      ? "text-ink-dark-muted"
      : tone === "dark"
        ? "text-ink-muted"
        : "text-ink-secondary";

  const chevronClass =
    tone === "light"
      ? "text-cobalt"
      : tone === "dark"
        ? "text-cyan-bright"
        : "text-brand-link";

  return (
    <div className={wrapperClass}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-testid={`faq-trigger-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  "flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold transition-colors sm:px-6 sm:text-lg cursor-pointer touch-manipulation",
                  triggerClass,
                )}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200",
                    isOpen && "rotate-180",
                    chevronClass,
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6"
            >
              <p className={cn("max-w-[64ch] text-sm leading-relaxed sm:text-[0.9375rem]", answerClass)}>
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
