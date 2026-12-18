"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { FieldError, TextArea, TextInput } from "@/components/ui/FormPrimitives";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, formatWhatsAppSummary, getPhoneHref } from "@/lib/contact";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

export interface HomeEnquiryPrefillDetail {
  categoryId: DeviceCategoryId;
  issueSummary?: string;
}

export function QuickEnquiry() {
  const formId = useId();
  const [categoryId, setCategoryId] = useState<DeviceCategoryId>("laptop");
  const [selectedSymptom, setSelectedSymptom] = useState<string>("");
  const [brand, setBrand] = useState("");
  const [notes, setNotes] = useState("");
  const [useSecondaryChannel, setUseSecondaryChannel] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedNotice, setPreparedNotice] = useState<string | null>(null);

  const errorRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeCategory =
    BUSINESS.serviceCategories.find((c) => c.id === categoryId) ?? BUSINESS.serviceCategories[0];

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<HomeEnquiryPrefillDetail>).detail;
      if (!detail) return;
      setCategoryId(detail.categoryId);
      setSelectedSymptom(detail.issueSummary ?? "");
      setValidationError(null);
      setPreparedNotice(
        `Pre-filled for ${detail.issueSummary ?? detail.categoryId}. Review below and send via WhatsApp.`,
      );
    };
    window.addEventListener("bls:prefill-enquiry", onPrefill);
    return () => window.removeEventListener("bls:prefill-enquiry", onPrefill);
  }, []);

  const payload = {
    deviceCategory: activeCategory.title,
    brand: brand.trim() || undefined,
    issueSummary: selectedSymptom || undefined,
    notes: notes.trim() || undefined,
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
      setValidationError("Please pick an issue above or add a short note before sending.");
      queueMicrotask(() => errorRef.current?.focus());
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
    setPreparedNotice(`Message ready in WhatsApp for ${activeChannel.displayNumber}.`);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateInputs()) return;
    setPreparedNotice(
      `Summary ready for ${activeChannel.displayNumber}. Tap "Open in WhatsApp" or "Copy Message" below.`,
    );
  };

  const previewRows = [
    { label: "To", value: BUSINESS.identity.name },
    { label: "Device", value: activeCategory.title },
    brand.trim() ? { label: "Brand / Model", value: brand.trim() } : null,
    selectedSymptom ? { label: "Need Help With", value: selectedSymptom } : null,
    notes.trim() ? { label: "Note", value: notes.trim() } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <form
      noValidate
      onSubmit={handleFormSubmit}
      data-testid="enquiry-builder"
      className="rounded-2xl border border-hairline bg-canvas p-5 shadow-[var(--shadow-card)] sm:p-7"
    >
      <div>
        <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
          Quick WhatsApp Enquiry
        </div>
        <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
          Send a quick WhatsApp message
        </h3>
        <p className="mt-1 text-sm text-ink-secondary">
          Pick your device and issue below to prepare a clean message directly in WhatsApp.
        </p>
      </div>

      {/* Step 1: 5-Device Category Selector */}
      <div className="mt-5">
        <div className="mb-2 text-sm font-semibold text-ink">1. Choose your device</div>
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
                    ? "border-brand bg-brand text-white"
                    : "border-field-border bg-surface text-ink hover:bg-surface-recessed",
                )}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Issue / Workload Selector */}
      <div
        id={`${formId}-symptoms-panel`}
        role="tabpanel"
        aria-labelledby={`${formId}-tab-${categoryId}`}
        className="mt-5"
      >
        <div className="mb-2 text-sm font-semibold text-ink">
          2. {categoryId === "custom-pc" ? "What is the PC for?" : "What do you need help with?"}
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
                  "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-sm",
                  picked
                    ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                    : "border-hairline bg-surface text-ink hover:border-field-border",
                )}
              >
                {sym}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Optional Details */}
      <div className="mt-5 grid grid-cols-1 gap-4">
        <TextInput
          id={`${formId}-brand`}
          name="brand"
          label="Brand & model"
          optionalNote="(optional)"
          autoComplete="off"
          maxLength={80}
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder={
            categoryId === "custom-pc"
              ? "e.g., Video editing / Gaming"
              : "e.g., Dell Inspiron, MacBook, iPhone"
          }
        />

        <TextArea
          id={`${formId}-notes`}
          name="notes"
          rows={2}
          label={categoryId === "custom-pc" ? "Budget or app goals" : "Describe what happened"}
          optionalNote="(optional)"
          maxLength={240}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            if (e.target.value.trim()) setValidationError(null);
          }}
          placeholder="Briefly describe the issue or preferred visit time…"
        />
      </div>

      {/* WhatsApp Channel Selector */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
        <span className="text-xs font-semibold text-ink-muted-ui uppercase">
          Send to WhatsApp line
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={!useSecondaryChannel}
            onClick={() => setUseSecondaryChannel(false)}
            className={cn(
              "min-h-[44px] rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer touch-manipulation",
              !useSecondaryChannel
                ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                : "border-hairline bg-surface text-ink-secondary hover:border-field-border",
            )}
          >
            Primary: {BUSINESS.contacts.primary.displayNumber}
          </button>
          <button
            type="button"
            aria-pressed={useSecondaryChannel}
            onClick={() => setUseSecondaryChannel(true)}
            className={cn(
              "min-h-[44px] rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer touch-manipulation",
              useSecondaryChannel
                ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                : "border-hairline bg-surface text-ink-secondary hover:border-field-border",
            )}
          >
            Secondary: {BUSINESS.contacts.secondary.displayNumber}
          </button>
        </div>
      </div>

      {/* Readable Bold Summary Preview (Zero raw markdown asterisks shown) */}
      <div className="mt-4 rounded-xl border border-hairline bg-surface-recessed p-4">
        <div className="text-xs font-semibold text-brand-link uppercase">
          Message preview
        </div>
        <dl
          data-testid="enquiry-preview-text"
          className="mt-2 space-y-1 text-sm text-ink"
        >
          {previewRows.map((row) => (
            <div key={row.label} className="flex flex-wrap gap-1.5">
              <dt className="font-semibold text-ink">{row.label}:</dt>
              <dd className="text-ink-secondary">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {validationError && (
        <div ref={errorRef} tabIndex={-1} data-testid="enquiry-validation-error">
          <FieldError>{validationError}</FieldError>
        </div>
      )}

      {preparedNotice && (
        <p
          role="status"
          aria-live="polite"
          data-testid="enquiry-prepared-status"
          className="mt-3 rounded-lg bg-success-surface px-3.5 py-2 text-xs font-medium text-success-ink"
        >
          {preparedNotice}
        </p>
      )}

      {/* Primary Action Buttons */}
      <button type="submit" className="sr-only">
        Prepare Enquiry
      </button>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppLaunch}
          data-testid="enquiry-whatsapp-submit"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp-fill px-5 py-3 text-sm font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover touch-manipulation"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Open in WhatsApp</span>
        </a>

        <CopyButton
          text={formattedSummary}
          label="Copy Message"
          copiedLabel="Copied"
          tone="auto"
          testId="enquiry-copy-summary"
          className="min-h-[48px]"
        />

        <a
          href={phoneHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-field-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-recessed touch-manipulation"
        >
          <Phone className="h-4 w-4 text-brand-link" aria-hidden="true" />
          <span className="font-mono tabular-nums">{activeChannel.displayNumber}</span>
        </a>
      </div>

      <p className="mt-3 text-xs text-ink-muted-ui">
        Prepared in your browser—opens directly in WhatsApp with nothing stored on any server.
      </p>
    </form>
  );
}
