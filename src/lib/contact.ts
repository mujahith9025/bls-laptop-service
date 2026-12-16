import { BUSINESS } from "@/data/business";
import type { ContactChannel } from "@/types/business";

export interface WhatsAppEnquiryPayload {
  deviceCategory?: string;
  brand?: string;
  issueSummary?: string;
  notes?: string;
  customerName?: string;
}

export function getContactChannel(useSecondary = false): ContactChannel {
  return useSecondary ? BUSINESS.contacts.secondary : BUSINESS.contacts.primary;
}

export function getPhoneHref(useSecondary = false): string {
  return getContactChannel(useSecondary).telHref;
}

export function getMapsDirectionsUrl(): string {
  return BUSINESS.location.googleMapsUrl;
}

export function formatWhatsAppSummary(payload: WhatsAppEnquiryPayload = {}): string {
  const lines = [
    `Hello ${BUSINESS.identity.name},`,
    payload.deviceCategory ? `Device: ${payload.deviceCategory}` : null,
    payload.brand ? `Brand / Model: ${payload.brand}` : null,
    payload.issueSummary ? `Requirement / Issue: ${payload.issueSummary}` : null,
    payload.notes ? `Notes: ${payload.notes}` : null,
    payload.customerName ? `Name: ${payload.customerName}` : null,
    !payload.deviceCategory && !payload.issueSummary
      ? "I would like to enquire about a device repair or custom PC build."
      : null,
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildWhatsAppUrl(
  payload: WhatsAppEnquiryPayload = {},
  useSecondary = false,
): string {
  const channel = getContactChannel(useSecondary);
  const text = formatWhatsAppSummary(payload);
  return `https://wa.me/${channel.whatsappDigits}?text=${encodeURIComponent(text)}`;
}
