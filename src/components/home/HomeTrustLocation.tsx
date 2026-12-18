import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkshopMapEmbed } from "@/components/ui/WorkshopMapEmbed";
import { WorkshopStatusBadge } from "@/components/ui/WorkshopStatusBadge";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

export function HomeTrustLocation() {
  return (
    <section
      id="visit"
      aria-labelledby="location-heading"
      data-testid="home-trust-location"
      className="border-b border-hairline bg-canvas-alt py-14 sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Location, Hours, Address Copy & Maps CTA */}
          <div className="lg:col-span-6">
            <SectionHeading
              headingId="location-heading"
              tone="auto"
              label="Visit Old Pallavaram"
              title="Find our workshop easily."
              description="Drop in during workshop hours or message ahead on WhatsApp before visiting."
            />

            <div className="mt-6 space-y-5 rounded-2xl border border-hairline bg-canvas p-5 shadow-[var(--shadow-card)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-display text-lg font-semibold text-ink">
                  {BUSINESS.identity.name}
                </div>
                <WorkshopStatusBadge variant="pill" tone="auto" />
              </div>

              <div className="space-y-1">
                <div className="text-xs font-semibold text-ink-muted-ui uppercase">
                  Workshop Address
                </div>
                <p className="text-sm leading-relaxed font-medium text-ink sm:text-base">
                  {BUSINESS.location.fullAddress}
                </p>
                <div className="font-mono text-xs text-brand-link">
                  Plus Code: {BUSINESS.location.plusCode}
                </div>
              </div>

              <div className="border-t border-hairline pt-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted-ui uppercase">
                  <Clock className="h-3.5 w-3.5 text-brand-link" aria-hidden="true" />
                  <span>Workshop Hours</span>
                </div>
                <div className="mt-2 space-y-1 text-sm text-ink tabular-nums">
                  {BUSINESS.operatingHours.map((h) => (
                    <div key={h.days}>
                      <span className="font-medium">{h.days}:</span>{" "}
                      <span className="font-mono text-ink-secondary">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <ActionLink
                  href={getMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  data-testid="visit-directions-cta"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Google Maps</span>
                </ActionLink>
                <CopyButton
                  text={BUSINESS.location.fullAddress}
                  label="Copy Address"
                  copiedLabel="Address Copied"
                  tone="auto"
                  testId="copy-address-btn"
                />
                <CopyButton
                  text={BUSINESS.contacts.primary.displayNumber}
                  label="Copy Number"
                  copiedLabel="Number Copied"
                  tone="auto"
                  testId="copy-phone-btn"
                />
              </div>
            </div>
          </div>

          {/* Right: Google Maps Snapshot + Both Verified Contact Numbers + Interactive Map */}
          <div className="space-y-4 lg:col-span-6">
            {/* Dated Maps Listing Snapshot Card */}
            <div
              id="trust"
              data-testid="section-trust"
              className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-canvas p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-center"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-text uppercase">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Google Maps Listing Snapshot</span>
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
                  {BUSINESS.reviewSnapshot.rating} / 5 ({BUSINESS.reviewSnapshot.reviewCount})
                </div>
                <p className="mt-1 text-xs text-ink-secondary">
                  {BUSINESS.reviewSnapshot.attributionNote} ({BUSINESS.reviewSnapshot.snapshotDate})
                </p>
              </div>
              <a
                href={getMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-field-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-recessed"
              >
                <span>View Listing</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Dual Voice & WhatsApp Business Channels */}
            <div className="rounded-2xl border border-hairline bg-canvas p-5 shadow-[var(--shadow-card)]">
              <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
                Call or WhatsApp BLS directly
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-hairline bg-surface p-4">
                  <div className="text-xs font-semibold text-success-ink uppercase">
                    Primary Line
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">
                    {BUSINESS.contacts.primary.displayNumber}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <ActionLink
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      size="md"
                      data-testid="visit-whatsapp-cta"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </ActionLink>
                    <ActionLink href={getPhoneHref(false)} variant="secondary" size="md">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call</span>
                    </ActionLink>
                  </div>
                </div>

                <div className="rounded-xl border border-hairline bg-surface p-4">
                  <div className="text-xs font-semibold text-brand-link uppercase">
                    Secondary Line
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">
                    {BUSINESS.contacts.secondary.displayNumber}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <ActionLink
                      href={buildWhatsAppUrl({}, true)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="md"
                      data-testid="visit-secondary-whatsapp"
                    >
                      <MessageCircle className="h-4 w-4 text-success-ink" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </ActionLink>
                    <ActionLink
                      href={getPhoneHref(true)}
                      variant="primary"
                      size="md"
                      data-testid="visit-secondary-call"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call</span>
                    </ActionLink>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-hairline pt-3">
                <div className="text-xs font-semibold text-ink-muted-ui uppercase">
                  Nearby Areas Served
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {BUSINESS.location.surroundingAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-hairline bg-surface-recessed px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <WorkshopMapEmbed tone="auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}
