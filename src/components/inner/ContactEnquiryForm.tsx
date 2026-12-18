"use client";

import { useId, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { FieldError, SelectInput, TextArea, TextInput } from "@/components/ui/FormPrimitives";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, formatWhatsAppSummary, getPhoneHref } from "@/lib/contact";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

interface ContactEnquiryFormProps {
  initialCategory?: DeviceCategoryId;
}

export function ContactEnquiryForm({ initialCategory = "laptop" }: ContactEnquiryFormProps) {
  const formId = useId();
  const [categoryId, setCategoryId] = useState<DeviceCategoryId>(initialCategory);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [requirement, setRequirement] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [useSecondary, setUseSecondary] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedNotice, setPreparedNotice] = useState<string | null>(null);

  const errorRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeCategory =
    BUSINESS.serviceCategories.find((c) => c.id === categoryId) ?? BUSINESS.serviceCategories[0];

  const handleCategorySwitch = (nextId: DeviceCategoryId) => {
    setCategoryId(nextId);
    setRequirement("");
    setValidationError(null);
    setPreparedNotice(null);
  };

  const combinedNotes = [
    issueDescription.trim(),
    customerPhone.trim() ? `Callback phone: ${customerPhone.trim()}` : null,
    additionalDetails.trim() ? `Extra details: ${additionalDetails.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const payload = {
    deviceCategory: activeCategory.title,
    issueSummary: requirement || undefined,
    notes: combinedNotes || undefined,
    customerName: customerName.trim() || undefined,
  };

  const formattedText = formatWhatsAppSummary(payload);
  const whatsappUrl = buildWhatsAppUrl(payload, useSecondary);
  const phoneHref = getPhoneHref(useSecondary);
  const activeChannel = useSecondary
    ? BUSINESS.contacts.secondary
    : BUSINESS.contacts.primary;

  const validate = () => {
    const trimmedPhone = customerPhone.trim();
    if (trimmedPhone && !/^[+\d\s()-]{7,20}$/.test(trimmedPhone)) {
      setValidationError(
        "Please enter a valid callback phone number (7–20 digits) or leave the phone field blank.",
      );
      queueMicrotask(() => errorRef.current?.focus());
      return false;
    }
    if (!requirement && !issueDescription.trim()) {
      setValidationError(
        "Please pick a service requirement above or write a brief description of your device issue.",
      );
      queueMicrotask(() => errorRef.current?.focus());
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validate()) {
      e.preventDefault();
      return;
    }
    setPreparedNotice(
      `Your enquiry summary is ready and opening WhatsApp for ${activeChannel.displayNumber}.`,
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setPreparedNotice(
      `Message summary prepared for ${activeChannel.displayNumber}. Tap "Open in WhatsApp" below to send it directly.`,
    );
  };

  const requirementOptions = [
    { value: "", label: "Choose a common issue or requirement (optional if described below)" },
    ...activeCategory.triageSymptoms.map((sym) => ({ value: sym, label: sym })),
    { value: "General check-up or question", label: "General check-up or question" },
  ];

  const previewRows = [
    { label: "To", value: BUSINESS.identity.name },
    customerName.trim() ? { label: "Name", value: customerName.trim() } : null,
    customerPhone.trim() ? { label: "Phone", value: customerPhone.trim() } : null,
    { label: "Device", value: activeCategory.title },
    requirement ? { label: "Requirement", value: requirement } : null,
    issueDescription.trim() ? { label: "Issue", value: issueDescription.trim() } : null,
    additionalDetails.trim() ? { label: "Additional notes", value: additionalDetails.trim() } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      data-testid="enquiry-builder"
      className="rounded-2xl border border-hairline bg-surface p-5 shadow-[var(--shadow-card)] sm:p-7"
    >
      <div>
        <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
          WhatsApp Enquiry Builder
        </div>
        <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
          Prepare your message in seconds
        </h2>
        <p className="mt-1 text-sm text-ink-secondary">
          Fill only what helps. Selecting “Open in WhatsApp” launches WhatsApp directly with your
          message—no data is saved to any server or database.
        </p>
      </div>

      {/* Category Tabs (Accessible Roving Tabindex) */}
      <div className="mt-6">
        <div className="mb-2 text-sm font-semibold text-ink">1. Device category</div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Device category selector">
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
                    : "border-field-border bg-canvas text-ink hover:bg-surface-recessed",
                )}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Common Symptom Quick Chips + Select Dropdown */}
      <div className="mt-5">
        <div className="mb-2 text-sm font-semibold text-ink">2. Quick symptom tags</div>
        <div className="flex flex-wrap gap-2">
          {activeCategory.triageSymptoms.map((sym) => {
            const picked = requirement === sym;
            return (
              <button
                key={sym}
                type="button"
                aria-pressed={picked}
                data-testid={`triage-chip-${sym.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                onClick={() => {
                  setRequirement(picked ? "" : sym);
                  setValidationError(null);
                }}
                className={cn(
                  "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer touch-manipulation sm:text-sm",
                  picked
                    ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                    : "border-hairline bg-canvas text-ink hover:border-field-border",
                )}
              >
                {sym}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <SelectInput
            id={`${formId}-requirement`}
            name="requirement"
            label="Service requirement"
            optionalNote="(choose or type issue below)"
            value={requirement}
            onChange={(e) => {
              setRequirement(e.target.value);
              if (e.target.value) setValidationError(null);
            }}
            options={requirementOptions}
          />
        </div>
      </div>

      {/* Contact Person & Device Issue Inputs */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextInput
          id={`${formId}-name`}
          name="customerName"
          type="text"
          autoComplete="name"
          label="Customer name"
          optionalNote="(optional)"
          maxLength={60}
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Your name"
        />
        <TextInput
          id={`${formId}-phone`}
          name="customerPhone"
          type="tel"
          autoComplete="tel"
          label="Phone number"
          optionalNote="(optional callback)"
          maxLength={24}
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          placeholder="+91 ..."
        />
      </div>

      <div className="mt-4 space-y-4">
        <TextArea
          id={`${formId}-issue`}
          name="issueDescription"
          rows={2}
          label="Description of the issue"
          optionalNote="(required if no tag selected)"
          maxLength={240}
          value={issueDescription}
          onChange={(e) => {
            setIssueDescription(e.target.value);
            if (e.target.value.trim()) setValidationError(null);
          }}
          placeholder="Briefly explain what happened, or model details..."
        />

        <TextInput
          id={`${formId}-extra`}
          name="additionalDetails"
          type="text"
          label="Optional additional details"
          optionalNote="(preferred day or budget)"
          maxLength={140}
          value={additionalDetails}
          onChange={(e) => setAdditionalDetails(e.target.value)}
          placeholder="e.g., Planning to visit Saturday afternoon"
        />
      </div>

      {/* Target Line Choice */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
        <span className="text-xs font-semibold text-ink-muted-ui uppercase">
          Send to workshop number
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
                : "border-hairline bg-canvas text-ink-secondary",
            )}
          >
            Primary: {BUSINESS.contacts.primary.displayNumber}
          </button>
          <button
            type="button"
            aria-pressed={useSecondary}
            onClick={() => setUseSecondary(true)}
            className={cn(
              "min-h-[44px] rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums cursor-pointer",
              useSecondary
                ? "border-brand-link bg-surface-recessed text-brand-link font-semibold"
                : "border-hairline bg-canvas text-ink-secondary",
            )}
          >
            Secondary: {BUSINESS.contacts.secondary.displayNumber}
          </button>
        </div>
      </div>

      {/* Clean Preview */}
      <div className="mt-4 rounded-xl border border-hairline bg-surface-recessed p-4">
        <div className="text-xs font-semibold text-brand-link uppercase">
          WhatsApp message preview
        </div>
        <dl data-testid="enquiry-preview-text" className="mt-2 space-y-1 text-sm text-ink">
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

      <button type="submit" className="sr-only">
        Validate Enquiry
      </button>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppClick}
          data-testid="enquiry-whatsapp-submit"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp-fill px-5 py-3 text-sm font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Open in WhatsApp</span>
        </a>
        <CopyButton
          text={formattedText}
          label="Copy Summary"
          copiedLabel="Copied"
          tone="auto"
          className="min-h-[48px]"
        />
        <a
          href={phoneHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-field-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-recessed"
        >
          <Phone className="h-4 w-4 text-brand-link" aria-hidden="true" />
          <span className="font-mono tabular-nums">{activeChannel.displayNumber}</span>
        </a>
      </div>

      <p className="mt-3 text-xs text-ink-muted-ui">
        Client-side message formatter only: clicking above opens WhatsApp with your prepared text;
        no information is uploaded to a web server.
      </p>
    </form>
  );
}
