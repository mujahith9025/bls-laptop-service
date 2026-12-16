"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, formatWhatsAppSummary, getPhoneHref } from "@/lib/contact";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

export interface EnquiryPrefillDetail {
  categoryId: DeviceCategoryId;
  symptom?: string;
  note?: string;
}

interface EnquiryBuilderProps {
  initialCategory?: DeviceCategoryId;
  showHeading?: boolean;
  headingAs?: "h2" | "h3";
}

export function EnquiryBuilder({
  initialCategory = "laptop",
  showHeading = true,
  headingAs = "h3",
}: EnquiryBuilderProps) {
  const formId = useId();
  const alertRef = useRef<HTMLParagraphElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [categoryId, setCategoryId] = useState<DeviceCategoryId>(initialCategory);
  const [selectedSymptom, setSelectedSymptom] = useState<string>("");
  const [brand, setBrand] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");
  const [useSecondaryChannel, setUseSecondaryChannel] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedNotice, setPreparedNotice] = useState<string | null>(null);

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<EnquiryPrefillDetail>).detail;
      if (!detail) return;
      setCategoryId(detail.categoryId);
      setSelectedSymptom(detail.symptom ?? "");
      if (detail.note) {
        setNotes(detail.note);
      }
      setValidationError(null);
      setPreparedNotice("Subsystem details added to your enquiry brief below.");
    };

    window.addEventListener("bls:prefill-enquiry", onPrefill);
    return () => window.removeEventListener("bls:prefill-enquiry", onPrefill);
  }, []);

  const activeCategory =
    BUSINESS.serviceCategories.find((cat) => cat.id === categoryId) ??
    BUSINESS.serviceCategories[0];

  const payload = {
    deviceCategory: activeCategory.title,
    brand: brand.trim() || undefined,
    issueSummary: selectedSymptom || undefined,
    notes: notes.trim() || undefined,
    customerName: customerName.trim() || undefined,
  };

  const formattedSummary = formatWhatsAppSummary(payload);
  const whatsappUrl = buildWhatsAppUrl(payload, useSecondaryChannel);
  const phoneHref = getPhoneHref(useSecondaryChannel);
  const activeChannel = useSecondaryChannel
    ? BUSINESS.contacts.secondary
    : BUSINESS.contacts.primary;

  const handleCategorySwitch = (nextId: DeviceCategoryId) => {
    setCategoryId(nextId);
    setSelectedSymptom("");
    setValidationError(null);
    setPreparedNotice(null);
  };

  const validateInputs = () => {
    if (!selectedSymptom && !notes.trim()) {
      setValidationError(
        "Please pick an issue / requirement chip above or type a short note first.",
      );
      queueMicrotask(() => alertRef.current?.focus());
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleWhatsAppLaunch = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateInputs()) {
      e.preventDefault();
      return;
    }
    setPreparedNotice(
      `WhatsApp summary prepared for ${activeChannel.displayNumber} in your browser.`,
    );
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateInputs()) return;
    setPreparedNotice(
      `WhatsApp summary ready for ${activeChannel.displayNumber}. Tap "Send via WhatsApp" or "Copy Summary" below.`,
    );
  };

  const previewLines = formattedSummary.split("\n");

  return (
    <form
      noValidate
      onSubmit={handleFormSubmit}
      className="rounded-2xl border border-border-dark bg-slate-deep p-5 sm:p-6"
      data-testid="enquiry-builder"
    >
      {showHeading && (
        <div className="mb-5">
          <div className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
            Client-Side Enquiry Summary Builder
          </div>
          {headingAs === "h2" ? (
            <h2 className="mt-1.5 font-display text-xl font-semibold text-ink-light sm:text-2xl">
              Prepare your repair or custom PC brief
            </h2>
          ) : (
            <h3 className="mt-1.5 font-display text-xl font-semibold text-ink-light sm:text-2xl">
              Prepare your repair or custom PC brief
            </h3>
          )}
          <p className="mt-1 text-sm text-ink-muted">
            Select your device category and symptom below to format a direct WhatsApp message for
            our Old Pallavaram workshop.
          </p>
        </div>
      )}

      {/* 5-Device Category Selector */}
      <div>
        <div className="mb-2 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
          1. Select Device or Build Category
        </div>
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Device category selector"
        >
          {BUSINESS.serviceCategories.map((cat, idx) => {
            const active = cat.id === categoryId;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`${formId}-tab-${cat.id}`}
                type="button"
                role="tab"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                aria-controls={`${formId}-symptoms-panel`}
                data-testid={`triage-tab-${cat.id}`}
                onClick={() => handleCategorySwitch(cat.id)}
                onKeyDown={(e) => {
                  const total = BUSINESS.serviceCategories.length;
                  let nextIdx: number | null = null;
                  if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
                  else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
                  else if (e.key === "Home") nextIdx = 0;
                  else if (e.key === "End") nextIdx = total - 1;
                  if (nextIdx !== null) {
                    e.preventDefault();
                    handleCategorySwitch(BUSINESS.serviceCategories[nextIdx].id);
                    tabRefs.current[nextIdx]?.focus();
                  }
                }}
                className={cn(
                  "min-h-[44px] rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer touch-manipulation",
                  active
                    ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                    : "border-border-dark bg-obsidian text-ink-muted hover:border-cyan-bright/50 hover:text-ink-light",
                )}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Symptom / Workload Chips */}
      <div
        id={`${formId}-symptoms-panel`}
        role="tabpanel"
        aria-labelledby={`${formId}-tab-${categoryId}`}
        className="mt-5"
      >
        <div className="mb-2 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
          2. Common {activeCategory.shortLabel}{" "}
          {categoryId === "custom-pc" ? "Workload" : "Issue"}
        </div>
        <div className="flex flex-wrap gap-2">
          {activeCategory.triageSymptoms.map((sym) => {
            const picked = selectedSymptom === sym;
            return (
              <button
                key={sym}
                type="button"
                aria-pressed={picked}
                data-testid={`triage-chip-${sym.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                onClick={() => {
                  setSelectedSymptom(picked ? "" : sym);
                  setValidationError(null);
                }}
                className={cn(
                  "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-[13px]",
                  picked
                    ? "border-gold-precision bg-gold-precision/15 text-gold-precision"
                    : "border-border-dark bg-obsidian/70 text-ink-light/90 hover:border-cyan-bright/40",
                )}
              >
                {sym}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Brand / Model + Name */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-brand`}
            className="block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
          >
            Brand / Model (Optional)
          </label>
          <input
            id={`${formId}-brand`}
            name="brand"
            type="text"
            autoComplete="off"
            maxLength={80}
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder={
              categoryId === "custom-pc"
                ? "e.g., Gaming / Blender / Coding"
                : "e.g., Dell, HP, Lenovo, Apple, Samsung"
            }
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-dark bg-obsidian px-3.5 py-2 text-sm text-ink-light placeholder:text-ink-muted/60 focus:border-cyan-bright"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
          >
            Your Name (Optional)
          </label>
          <input
            id={`${formId}-name`}
            name="customerName"
            type="text"
            autoComplete="name"
            maxLength={60}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name for WhatsApp reply"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-dark bg-obsidian px-3.5 py-2 text-sm text-ink-light placeholder:text-ink-muted/60 focus:border-cyan-bright"
          />
        </div>
      </div>

      {/* Additional Issue / Budget Notes */}
      <div className="mt-3.5">
        <label
          htmlFor={`${formId}-notes`}
          className="block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
        >
          {categoryId === "custom-pc"
            ? "Target Specs or Comfortable Budget Note (Optional)"
            : "Symptom Details or Visit Note (Optional)"}
        </label>
        <textarea
          id={`${formId}-notes`}
          name="notes"
          rows={2}
          maxLength={240}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            if (e.target.value.trim()) setValidationError(null);
          }}
          placeholder="Describe what happened, or share preferred visit timing…"
          className="mt-1.5 w-full rounded-lg border border-border-dark bg-obsidian px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-muted/60 focus:border-cyan-bright"
        />
      </div>

      {/* Target Contact Line Selector */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-dark pt-4">
        <span className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
          Target WhatsApp &amp; Voice Line:
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={!useSecondaryChannel}
            onClick={() => setUseSecondaryChannel(false)}
            className={cn(
              "min-h-[44px] rounded-md border px-3 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer touch-manipulation",
              !useSecondaryChannel
                ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                : "border-border-dark bg-obsidian text-ink-muted hover:text-ink-light",
            )}
          >
            Primary: {BUSINESS.contacts.primary.displayNumber}
          </button>
          <button
            type="button"
            aria-pressed={useSecondaryChannel}
            onClick={() => setUseSecondaryChannel(true)}
            className={cn(
              "min-h-[44px] rounded-md border px-3 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer touch-manipulation",
              useSecondaryChannel
                ? "border-cyan-bright bg-cobalt/40 text-ink-light"
                : "border-border-dark bg-obsidian text-ink-muted hover:text-ink-light",
            )}
          >
            Secondary: {BUSINESS.contacts.secondary.displayNumber}
          </button>
        </div>
      </div>

      {/* Live Preview */}
      <div className="mt-4 rounded-xl border border-border-dark bg-obsidian p-4">
        <div className="font-mono text-[10px] tracking-wider text-cyan-bright uppercase">
          Live Formatted Message Preview
        </div>
        <div
          data-testid="enquiry-preview-text"
          className="mt-1.5 space-y-0.5 font-mono text-xs leading-relaxed text-ink-light/90"
        >
          {previewLines.map((line, i) => {
            const isBoldLine = line.startsWith("*") && line.endsWith("*");
            if (isBoldLine) {
              return (
                <div key={i} className="font-semibold text-ink-light">
                  {line.slice(1, -1)}
                </div>
              );
            }
            return <div key={i}>{line}</div>;
          })}
        </div>
      </div>

      {validationError && (
        <p
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          data-testid="enquiry-validation-error"
          className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-300"
        >
          {validationError}
        </p>
      )}

      {preparedNotice && (
        <p
          role="status"
          aria-live="polite"
          data-testid="enquiry-prepared-status"
          className="mt-3 rounded-lg border border-whatsapp/40 bg-whatsapp/10 px-3.5 py-2 text-xs text-whatsapp"
        >
          {preparedNotice}
        </p>
      )}

      {/* Actions */}
      <button type="submit" className="sr-only">
        Prepare Enquiry Brief
      </button>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppLaunch}
          data-testid="enquiry-whatsapp-submit"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-whatsapp bg-whatsapp px-5 py-3 text-sm font-semibold text-obsidian transition-opacity hover:brightness-105"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Send via WhatsApp</span>
        </a>

        <CopyButton
          text={formattedSummary}
          label="Copy Summary"
          copiedLabel="Summary Copied"
          tone="dark"
          testId="enquiry-copy-summary"
          className="min-h-[48px]"
        />

        <a
          href={phoneHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-border-dark bg-obsidian px-4 py-3 text-sm font-medium text-ink-light transition-colors hover:border-cyan-bright/60"
        >
          <Phone className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
          <span className="font-mono tabular-nums">{activeChannel.displayNumber}</span>
        </a>
      </div>

      <p className="mt-3 text-[11px] text-ink-muted">
        Client-side message formatter only: no personal data is stored on a server.
      </p>
    </form>
  );
}
