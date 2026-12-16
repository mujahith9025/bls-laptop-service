import { Suspense } from "react";
import { Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { EnquiryBuilder } from "@/components/sections/EnquiryBuilder";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ActionLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";
import type { DeviceCategoryId } from "@/types/business";

export const metadata = buildRouteMetadata({
  title: "Contact & Visit Workshop in Old Pallavaram | BLS Laptop Service",
  description:
    "Call or WhatsApp +91 97898 60286 / +91 84281 86305 or visit BLS Laptop Service at Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Chennai 600117.",
  path: "/contact",
});

const VALID_CATEGORIES = new Set<DeviceCategoryId>([
  "laptop",
  "desktop",
  "custom-pc",
  "mobile",
  "tablet",
]);

interface ContactPageProps {
  searchParams: Promise<{ device?: string }>;
}

async function ContactEnquirySlot({
  searchParams,
}: {
  searchParams: Promise<{ device?: string }>;
}) {
  const params = await searchParams;
  const rawDevice = params.device as DeviceCategoryId | undefined;
  const initialCategory: DeviceCategoryId =
    rawDevice && VALID_CATEGORIES.has(rawDevice) ? rawDevice : "laptop";

  return <EnquiryBuilder initialCategory={initialCategory} headingAs="h2" />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ] as const;

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ink-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <section className="border-b border-border-dark bg-obsidian precision-grid-bg py-12 sm:py-16">
          <Container>
            <Breadcrumb items={breadcrumbs} tone="dark" />
            <TechnicalLabel tone="dark">DIRECT CONTACT · OLD PALLAVARAM</TechnicalLabel>
            <h1 className="mt-3 max-w-2xl font-display text-3xl font-bold text-ink-light sm:text-5xl">
              Call, WhatsApp, or visit {BUSINESS.identity.name}.
            </h1>
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
              Reach our Old Pallavaram workshop directly by phone, start a structured WhatsApp
              enquiry below, or open turn-by-turn directions in Google Maps.
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left: Verified Address, Phones, Hours, Maps */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-2xl border border-border-dark bg-slate-deep p-6">
                  <div className="font-mono text-xs text-cyan-bright uppercase">
                    Direct Voice &amp; WhatsApp Lines
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="rounded-xl border border-border-dark bg-obsidian p-4">
                      <div className="font-mono text-[11px] text-whatsapp uppercase">
                        Primary Voice &amp; WhatsApp Business
                      </div>
                      <div className="mt-1 font-mono text-lg font-semibold text-ink-light tabular-nums">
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

                    <div className="rounded-xl border border-border-dark bg-obsidian p-4">
                      <div className="font-mono text-[11px] text-cyan-bright uppercase">
                        Secondary Voice &amp; WhatsApp
                      </div>
                      <div className="mt-1 font-mono text-lg font-semibold text-ink-light tabular-nums">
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
                          <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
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

                <div className="rounded-2xl border border-border-dark bg-slate-deep p-6">
                  <div className="font-mono text-xs text-gold-precision uppercase">
                    Workshop Location &amp; Hours
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-light">
                    {BUSINESS.location.fullAddress}
                  </p>
                  <p className="mt-1 font-mono text-xs text-cyan-bright">
                    Plus Code: {BUSINESS.location.plusCode}
                  </p>

                  <div className="mt-4 space-y-1 border-t border-border-dark pt-4 text-sm text-ink-muted tabular-nums">
                    <div className="mb-1 inline-flex items-center gap-1.5 font-mono text-xs text-ink-light">
                      <Clock className="h-3.5 w-3.5 text-cyan-bright" aria-hidden="true" />
                      <span>Operating Hours</span>
                    </div>
                    {BUSINESS.operatingHours.map((h) => (
                      <div key={h.days}>
                        {h.days}: <span className="text-ink-light">{h.hours}</span>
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
                      tone="dark"
                      testId="contact-copy-address"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-border-dark pt-3 text-xs text-ink-muted">
                    <Star className="h-3.5 w-3.5 fill-current text-gold-precision" aria-hidden="true" />
                    <span>
                      {BUSINESS.reviewSnapshot.rating}★ ({BUSINESS.reviewSnapshot.reviewCount}{" "}
                      reviews · {BUSINESS.reviewSnapshot.sourceLabel}, {BUSINESS.reviewSnapshot.snapshotDate})
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Client-Side Enquiry Builder */}
              <div className="lg:col-span-7">
                <Suspense fallback={<EnquiryBuilder initialCategory="laptop" headingAs="h2" />}>
                  <ContactEnquirySlot searchParams={searchParams} />
                </Suspense>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
