import Image from "next/image";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { InnerFinalCTA } from "@/components/inner/InnerFinalCTA";
import { RelatedServicesGrid } from "@/components/inner/RelatedServicesGrid";
import { ServiceFaqSection } from "@/components/inner/ServiceFaqSection";
import { ServicePageHeader } from "@/components/inner/ServicePageHeader";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ActionLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";
import type { FaqItem } from "@/types/business";

const CATEGORY = BUSINESS.serviceCategories.find((c) => c.id === "mobile")!;

export const metadata = buildRouteMetadata({
  title: "All-Brand Mobile Phone Repair | BLS Laptop Service",
  description:
    "Smartphone repair across all brands in Old Pallavaram: cracked screens, battery swaps, USB-C/Lightning charging ports, audio faults & software troubleshooting.",
  path: CATEGORY.routeHref,
});

const MOBILE_ISSUES = [
  {
    code: "01",
    title: "Screen & Touch Replacement",
    summary:
      "Cracked glass, dead touch areas, vertical lines, or dim OLED/LCD panels across popular smartphone models.",
  },
  {
    code: "02",
    title: "Battery & Rapid Drain",
    summary:
      "Degraded cells that drop quickly, shut down unpredictably, or show early swelling pressure.",
  },
  {
    code: "03",
    title: "Charging Port & Power",
    summary:
      "Loose USB-C or Lightning ports, slow charging, cable wobble, or moisture alerts.",
  },
  {
    code: "04",
    title: "Audio, Mic & Cameras",
    summary:
      "Muffled earpiece calls, loudspeaker crackle, microphone drop-offs, and lens glass or focus faults.",
  },
  {
    code: "05",
    title: "Software & Foldable Hinges",
    summary:
      "OS boot loops, update hangs, data transfer preparation, and careful hinge chassis diagnostics.",
  },
] as const;

const MOBILE_FAQS: readonly FaqItem[] = [
  {
    id: "mobile-brands",
    question: "Which mobile brands do you support?",
    answer:
      "We service all major smartphone brands—Apple iPhone, Samsung, OnePlus, Xiaomi, Redmi, Vivo, Oppo, Realme, Motorola, Google Pixel, and more.",
  },
  {
    id: "mobile-backup",
    question: "Should I back up my phone before bringing it in?",
    answer:
      "Yes—if your phone screen still turns on, creating a quick cloud or computer backup beforehand is always good practice before any hardware disassembly.",
  },
  {
    id: "mobile-inspection",
    question: "Can I check parts availability on WhatsApp first?",
    answer:
      "Yes. Message us your phone model and the problem on WhatsApp and we will confirm check-in details before you visit Old Pallavaram.",
  },
];

export default function MobileRepairPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Mobile Repair", href: CATEGORY.routeHref },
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
          eyebrow="ALL-BRAND SMARTPHONE SERVICE"
          title="Your everyday device deserves careful attention."
          description="Practical smartphone repair across all brands in Old Pallavaram—covering cracked displays, weak batteries, charging ports, audio faults, and software troubleshooting."
          whatsappCategory="Mobile Service"
          whatsappIssue="Smartphone screen / battery / charging check"
          primaryCtaLabel="Message on WhatsApp"
          secondaryAction={{ href: "/contact?device=mobile", label: "Prepare Enquiry" }}
          visual={
            <div className="overflow-hidden rounded-2xl border border-hairline bg-surface p-2 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/workshop/mobile-foldable-repair.jpg"
                  alt="Opened smartphone chassis and hinge assembly carefully serviced at BLS Pallava Garden bench"
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  priority
                  className="object-cover object-center scale-[1.08]"
                />
              </div>
              <div className="flex items-center justify-between px-3 pt-2.5 pb-1 text-xs text-ink-secondary">
                <span className="font-mono uppercase">BLS MOBILE BENCH</span>
                <span>All Major Brands</span>
              </div>
            </div>
          }
        />

        {/* Common Mobile Issues */}
        <section className="bg-surface py-14 sm:py-16">
          <Container>
            <SectionHeading
              headingId="mobile-issues-heading"
              tone="auto"
              label="What We Fix"
              title="Common mobile phone faults handled."
              description="Clear bench inspection for Apple iPhone, Android flagships, and everyday models."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {MOBILE_ISSUES.map((issue) => (
                <article
                  key={issue.code}
                  className="rounded-xl border border-hairline bg-canvas p-5"
                >
                  <div className="font-mono text-xs text-brand-link uppercase">{issue.code}</div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-ink">
                    {issue.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {issue.summary}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* Check-In & Backup Guidance */}
        <section className="border-t border-hairline bg-canvas py-14 sm:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionHeading
                  headingId="mobile-checklist-heading"
                  tone="auto"
                  label="Before You Drop Off"
                  title="Simple check-in guidance for faster testing."
                  description="A few sensible checks help us test your phone accurately right from check-in."
                />
                <ul className="mt-6 space-y-3 text-sm text-ink-secondary">
                  {[
                    "Back up important photos and chats if your touchscreen still responds.",
                    "Confirm you know your screen passcode when display/mic testing is required.",
                    "Mention any recent moisture exposure or third-party charging cable issue.",
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-link"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)] lg:col-span-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-canvas text-brand-link">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  Check availability before visiting
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Send your exact phone brand and model number on WhatsApp so we can confirm
                  inspection availability right away.
                </p>
                <div className="mt-5">
                  <ActionLink
                    href={buildWhatsAppUrl({
                      deviceCategory: "Mobile Service",
                      issueSummary: "Model check & repair enquiry",
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="md"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Your Phone Model</span>
                  </ActionLink>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <ServiceFaqSection
          headingId="mobile-faq-heading"
          title="Mobile service questions."
          items={MOBILE_FAQS}
        />

        <RelatedServicesGrid
          excludeId="mobile"
          featuredIds={["tablet", "laptop", "desktop"]}
          heading="Need help with another device?"
        />

        <InnerFinalCTA
          title="Ready to check your smartphone?"
          description="Call or message BLS Laptop Service in Old Pallavaram with your phone model and fault."
          whatsappCategory="Mobile Service"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
