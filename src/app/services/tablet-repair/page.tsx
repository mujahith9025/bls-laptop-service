import { Check, Cpu, MonitorSmartphone } from "lucide-react";
import { ServiceDiagram } from "@/components/brand/ServiceDiagram";
import { InnerFinalCTA } from "@/components/inner/InnerFinalCTA";
import { RelatedServicesGrid } from "@/components/inner/RelatedServicesGrid";
import { ServiceFaqSection } from "@/components/inner/ServiceFaqSection";
import { ServicePageHeader } from "@/components/inner/ServicePageHeader";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";
import type { FaqItem } from "@/types/business";

const CATEGORY = BUSINESS.serviceCategories.find((c) => c.id === "tablet")!;

export const metadata = buildRouteMetadata({
  title: "All-Brand Tablet Repair | BLS Laptop Service",
  description:
    "Tablet repair and troubleshooting in Old Pallavaram: iPad, Samsung Galaxy Tab & Android tablets—cracked glass, battery swaps, charging faults & OS fixes.",
  path: CATEGORY.routeHref,
});

const TABLET_FOCUS_AREAS = [
  {
    icon: MonitorSmartphone,
    title: "Screen, Glass & Touch Response",
    body: "Cracked digitizer glass, phantom touches, dead spots, and faded LCD panels across family, student, and work tablets.",
  },
  {
    icon: Cpu,
    title: "Battery, Charging & Software",
    body: "Failing batteries, loose USB-C/Lightning charging ports, speaker faults, and tablet OS recovery.",
  },
] as const;

const TABLET_FAQS: readonly FaqItem[] = [
  {
    id: "tablet-brands",
    question: "Which tablet brands do you repair?",
    answer:
      "We service all tablet brands including Apple iPad, Samsung Galaxy Tab, Lenovo Tab, Xiaomi Pad, Realme Pad, and everyday Android slates.",
  },
  {
    id: "tablet-cases",
    question: "Should I bring my tablet charger along?",
    answer:
      "If you are experiencing charging problems, bringing the adapter and cable helps us test whether the issue lies in the charger or the tablet charging port.",
  },
  {
    id: "tablet-approval",
    question: "Do you proceed only after I approve the option?",
    answer:
      "Yes. We inspect the tablet first, explain the condition clearly, and begin repair work only once you confirm.",
  },
];

export default function TabletRepairPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Tablet Repair", href: CATEGORY.routeHref },
  ] as const;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: CATEGORY.title,
    provider: { "@type": "ComputerRepair", name: BUSINESS.identity.name },
    areaServed: BUSINESS.location.surroundingAreas.map((name) => ({ "@type": "Place", name })),
    description: CATEGORY.summary,
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1 pb-20 lg:pb-0">
        <ServicePageHeader
          breadcrumbs={breadcrumbs}
          eyebrow="IPAD & ANDROID TABLET SERVICE"
          title="Care for the devices that keep you connected."
          description="Practical tablet diagnostics and repair across Apple iPad, Samsung Galaxy Tab, Lenovo, and Android slates—screens, batteries, charging ports, and software troubleshooting."
          whatsappCategory="Tablet Service"
          whatsappIssue="Tablet display / battery / charging check"
          primaryCtaLabel="Message on WhatsApp"
          secondaryAction={{ href: "/contact?device=tablet", label: "Prepare Enquiry" }}
          centered
        />

        {/* Tablet Diagram Studio Panel + Two-Pillar Breakdown */}
        <section className="bg-surface py-14 sm:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="overflow-hidden rounded-2xl border border-hairline bg-[#101827] p-3 shadow-[var(--shadow-card)] lg:col-span-6">
                <ServiceDiagram
                  category="tablet"
                  title="Tablet display panel, digitizer flex, battery cell, and charging port overview"
                />
              </div>

              <div className="space-y-5 lg:col-span-6">
                <SectionHeading
                  headingId="tablet-areas-heading"
                  tone="auto"
                  label="Core Capabilities"
                  title="Focused care for larger glass & thin chassis."
                  description="Tablets combine wide adhesive displays with tightly packed batteries—handled carefully on our bench."
                />

                <div className="space-y-4">
                  {TABLET_FOCUS_AREAS.map((area) => {
                    const Icon = area.icon;
                    return (
                      <div
                        key={area.title}
                        className="rounded-xl border border-hairline bg-canvas p-5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-brand-link">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="font-display text-base font-semibold text-ink">
                              {area.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                              {area.body}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* How We Check */}
        <section className="border-t border-hairline bg-canvas py-14 sm:py-16">
          <Container>
            <SectionHeading
              headingId="tablet-capabilities-heading"
              tone="auto"
              label="Confirmed Scope"
              title="All tablet faults we inspect."
            />
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORY.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 rounded-xl border border-hairline bg-surface p-4 text-sm text-ink"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <ServiceFaqSection
          headingId="tablet-faq-heading"
          title="Tablet service questions."
          items={TABLET_FAQS}
        />

        <RelatedServicesGrid
          excludeId="tablet"
          featuredIds={["mobile", "laptop", "desktop"]}
          heading="Also available at BLS"
        />

        <InnerFinalCTA
          title="Bring your tablet back into daily use."
          description="Send your tablet brand and issue on WhatsApp or visit Pallava Garden during workshop hours."
          whatsappCategory="Tablet Service"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
