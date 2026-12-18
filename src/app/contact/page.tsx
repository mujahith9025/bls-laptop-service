import { Suspense } from "react";
import { Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { ContactEnquiryForm } from "@/components/inner/ContactEnquiryForm";
import { InnerFinalCTA } from "@/components/inner/InnerFinalCTA";
import { ServiceFaqSection } from "@/components/inner/ServiceFaqSection";
import { ServicePageHeader } from "@/components/inner/ServicePageHeader";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactEnquirySlot } from "@/components/sections/ContactEnquirySlot";
import { ActionLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { WorkshopMapEmbed } from "@/components/ui/WorkshopMapEmbed";
import { WorkshopStatusBadge } from "@/components/ui/WorkshopStatusBadge";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";
import type { FaqItem } from "@/types/business";

export const metadata = buildRouteMetadata({
  title: "Contact & Visit Workshop in Old Pallavaram | BLS Laptop Service",
  description:
    "Call or WhatsApp +91 97898 60286 / +91 84281 86305 or visit BLS Laptop Service at Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Chennai 600117.",
  path: "/contact",
});

const CONTACT_FAQS: readonly FaqItem[] = [
  {
    id: "contact-numbers",
    question: "Are both phone numbers active for voice calls and WhatsApp?",
    answer:
      "Yes. Primary (+91 97898 60286) and Secondary (+91 84281 86305) are both active for voice calls and WhatsApp messages.",
  },
  {
    id: "contact-hours",
    question: "When is the Pallava Garden workshop open?",
    answer:
      "Monday to Saturday 10:00 AM – 9:00 PM, and Sunday 10:30 AM – 9:00 PM (Indian Standard Time).",
  },
  {
    id: "contact-enquiry",
    question: "Does the enquiry form book a fixed appointment slot?",
    answer:
      "No—this client-side helper prepares a neat structured summary and opens your WhatsApp chat directly with our workshop, where we confirm timing and next steps.",
  },
];

export default function ContactPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ] as const;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1 pb-20 lg:pb-0">
        <ServicePageHeader
          breadcrumbs={breadcrumbs}
          eyebrow="DIRECT CONTACT · OLD PALLAVARAM"
          title="Let's talk about your device."
          description="Call or WhatsApp either workshop line directly, prepare a structured enquiry summary below, or open Google Maps directions to Plot No. 78 in Pallava Garden."
          whatsappCategory="General Enquiry"
          whatsappIssue="Direct contact enquiry"
          primaryCtaLabel="Message Primary WhatsApp"
          secondaryAction={{ href: getPhoneHref(false), label: "Call +91 97898 60286" }}
        />

        <section className="bg-surface py-12 sm:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Dual Phone/WhatsApp Cards + Address + Interactive Map */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-2xl border border-hairline bg-canvas p-6">
                  <div className="font-mono text-xs text-brand-link uppercase">
                    Voice &amp; WhatsApp Lines
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Both numbers support direct voice calls and WhatsApp messages.
                  </p>

                  <div className="mt-4 space-y-3.5">
                    <div className="rounded-xl border border-hairline bg-surface p-4 shadow-[var(--shadow-card)]">
                      <div className="font-mono text-[11px] font-semibold text-success-ink uppercase">
                        Primary · Voice &amp; WhatsApp Business
                      </div>
                      <div className="mt-1 font-mono text-lg font-semibold text-ink tabular-nums">
                        {BUSINESS.contacts.primary.displayNumber}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <ActionLink
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="whatsapp"
                          size="md"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </ActionLink>
                        <ActionLink href={getPhoneHref(false)} variant="secondary" size="md">
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>Call Primary</span>
                        </ActionLink>
                      </div>
                    </div>

                    <div className="rounded-xl border border-hairline bg-surface p-4 shadow-[var(--shadow-card)]">
                      <div className="font-mono text-[11px] font-semibold text-brand-link uppercase">
                        Secondary · Voice &amp; WhatsApp
                      </div>
                      <div className="mt-1 font-mono text-lg font-semibold text-ink tabular-nums">
                        {BUSINESS.contacts.secondary.displayNumber}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <ActionLink
                          href={buildWhatsAppUrl({}, true)}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                          size="md"
                        >
                          <MessageCircle className="h-4 w-4 text-whatsapp-fill" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </ActionLink>
                        <ActionLink href={getPhoneHref(true)} variant="primary" size="md">
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>Call Secondary</span>
                        </ActionLink>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Workshop Address, Operating Hours & Rating Attribution */}
                <div className="rounded-2xl border border-hairline bg-canvas p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-mono text-xs text-brand-link uppercase">
                      Workshop Location &amp; Hours
                    </div>
                    <WorkshopStatusBadge variant="pill" tone="auto" />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink">
                    {BUSINESS.location.fullAddress}
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink-muted-ui">
                    Plus Code: {BUSINESS.location.plusCode}
                  </p>

                  <div className="mt-4 space-y-1 border-t border-hairline pt-4 text-sm text-ink-secondary tabular-nums">
                    <div className="mb-1 inline-flex items-center gap-1.5 font-mono text-xs text-ink">
                      <Clock className="h-3.5 w-3.5 text-brand-link" aria-hidden="true" />
                      <span>Operating Hours</span>
                    </div>
                    {BUSINESS.operatingHours.map((h) => (
                      <div key={h.days}>
                        {h.days}: <span className="font-medium text-ink">{h.hours}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <ActionLink
                      href={getMapsDirectionsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>Open Google Maps</span>
                    </ActionLink>
                    <CopyButton
                      text={BUSINESS.location.fullAddress}
                      label="Copy Address"
                      copiedLabel="Address Copied"
                      tone="auto"
                      testId="contact-copy-address"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-hairline pt-3 text-xs text-ink-secondary">
                    <Star
                      className="h-3.5 w-3.5 fill-current text-gold"
                      aria-hidden="true"
                    />
                    <span>
                      {BUSINESS.reviewSnapshot.rating}★ ({BUSINESS.reviewSnapshot.reviewCount}{" "}
                      reviews · {BUSINESS.reviewSnapshot.sourceLabel},{" "}
                      {BUSINESS.reviewSnapshot.snapshotDate})
                    </span>
                  </div>
                </div>

                <WorkshopMapEmbed tone="auto" />
              </div>

              {/* Right Column: Accessible Client-Side WhatsApp Enquiry Builder */}
              <div className="lg:col-span-7">
                <Suspense fallback={<ContactEnquiryForm initialCategory="laptop" />}>
                  <ContactEnquirySlot />
                </Suspense>
              </div>
            </div>
          </Container>
        </section>

        <ServiceFaqSection
          headingId="contact-faq-heading"
          title="Before you message or visit."
          items={CONTACT_FAQS}
        />

        <InnerFinalCTA
          title="Prefer speaking directly?"
          description="Call +91 97898 60286 or walk in at Plot No. 78, 3rd Main Road, Pallava Garden."
          whatsappCategory="General Enquiry"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
