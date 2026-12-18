import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Layers, ShieldAlert } from "lucide-react";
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

const CATEGORY = BUSINESS.serviceCategories.find((c) => c.id === "laptop")!;

export const metadata = buildRouteMetadata({
  title: "Laptop Repair & Performance Upgrades | BLS Laptop Service",
  description:
    "All-brand laptop repair in Old Pallavaram: chip-level motherboard work, screens, keyboards, batteries, thermal repaste, SSD/RAM upgrades, hinges, liquid recovery & data recovery.",
  path: CATEGORY.routeHref,
});

const PROBLEM_GROUPS = [
  {
    title: "Won't Power On & Spill Recovery",
    items: [
      "Dead / no power light when charger plugged in",
      "Power or charging circuit faults",
      "Coffee, water, or moisture spill incidents",
    ],
  },
  {
    title: "Screen, Keyboard & Hinges",
    items: [
      "Cracked LCD/LED panels, lines, or dim display",
      "Unresponsive, stuck, or repeating keys",
      "Loose hinges or cracking corner casing",
    ],
  },
  {
    title: "Slow Speed & Cooling Noise",
    items: [
      "Loud constant blower fan & overheating",
      "Slow boot times needing an SSD upgrade",
      "Memory (RAM) bottlenecks with open apps",
    ],
  },
  {
    title: "Battery & Data Care",
    items: [
      "Rapid battery drain or swollen battery pack",
      "Data recovery options for failing drives",
      "General hardware & software troubleshooting",
    ],
  },
] as const;

const LAPTOP_FAQS: readonly FaqItem[] = [
  {
    id: "laptop-brands",
    question: "Which laptop brands do you repair?",
    answer:
      "We service all major laptop brands including Apple MacBook, Dell, HP, Lenovo, Asus, Acer, MSI, and everyday Windows laptops.",
  },
  {
    id: "laptop-approval",
    question: "Do you check my laptop before quoting repair options?",
    answer:
      "Yes. Bench inspection identifies the hardware issue first, and work only moves ahead once you confirm your preferred option.",
  },
  {
    id: "laptop-spill",
    question: "What should I do if liquid spilled on my laptop?",
    answer:
      "Turn it off immediately, unplug the charger, keep the lid open to drain away from the board, and bring it for inspection before powering back on.",
  },
];

export default function LaptopRepairPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Laptop Repair", href: CATEGORY.routeHref },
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

      <main id="main-content" className="flex-1">
        {/* Section 1 — Hero */}
        <ServicePageHeader
          breadcrumbs={breadcrumbs}
          eyebrow="All Major Laptop Brands"
          title="Laptop problems? Let’s get your device back on track."
          description="From dead motherboards and accidental liquid spills to broken screens, loud cooling fans, worn batteries, and SSD/RAM speed upgrades—handled carefully under one roof in Old Pallavaram."
          whatsappCategory={CATEGORY.title}
          whatsappIssue="Laptop repair or upgrade enquiry"
          primaryCtaLabel="WhatsApp About Laptop"
          visual={
            <figure className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full bg-surface-recessed">
                <Image
                  src="/images/workshop/motherboard-heatpipe-bench.jpg"
                  alt="Laptop logic board, copper heatpipes, and blower fan on ESD mat at BLS"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-hairline px-4 py-2.5 text-xs text-ink-secondary">
                Clean bench workspace for logic boards, thermal cooling, and modular replacements
              </figcaption>
            </figure>
          }
        />

        {/* Section 2 — Common Laptop Problems */}
        <section
          aria-labelledby="laptop-problems-heading"
          className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
        >
          <Container>
            <SectionHeading
              headingId="laptop-problems-heading"
              tone="auto"
              label="Common Issues"
              title="Laptop issues we handle every day."
              description="Confirmed capabilities spanning chip-level diagnostics, replacement parts, and upgrades."
            />

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROBLEM_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-hairline bg-canvas p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 3 — Repair & Upgrade Capabilities + Precision Reveal Link */}
        <section
          aria-labelledby="laptop-upgrades-heading"
          className="border-b border-hairline bg-canvas py-12 sm:py-16"
        >
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <SectionHeading
                  headingId="laptop-upgrades-heading"
                  tone="auto"
                  label="Confirmed Capabilities"
                  title="Repairs & upgrades covered."
                  description="Full component list from our workshop specification:"
                />
                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-ink sm:grid-cols-2">
                  {CATEGORY.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 rounded-xl border border-hairline bg-surface p-3"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 lg:col-span-6">
                {/* Interactive 3D Reveal Deep-Link */}
                <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)]">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-link uppercase">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>Interactive Guide</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    Want to see where a part lives inside?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    Explore Screen &amp; Hinges, Keyboard, Cooling Fan, Motherboard, and Battery/RAM/SSD
                    interactively in The Precision Reveal on our homepage.
                  </p>
                  <Link
                    href="/#precision-reveal"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    <span>Open The Precision Reveal</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Safe Preparation Tips (moved cleanly from old bloated homepage) */}
                <div className="rounded-2xl border border-hairline bg-warning-surface p-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-warning-ink uppercase">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    <span>Helpful Safety &amp; Check-In Tips</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-ink">
                    <li>• Share your laptop model printed on the underside label if contacting ahead.</li>
                    <li>• Do not keep plugging in chargers on a liquid-spilled or sparking machine.</li>
                    <li>• Back up important files prior to drop-off wherever the drive still powers on.</li>
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 4 & 5 — Journey + Honest Local Approach */}
        <section
          aria-labelledby="laptop-why-heading"
          className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
        >
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  headingId="laptop-why-heading"
                  tone="auto"
                  label="How Check-In Works"
                  title="Checked cleanly before work begins."
                  description="We keep check-in transparent: share your issue on WhatsApp or drop in at Plot No. 78, wait for inspection findings, and approve next steps."
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                {[
                  { step: "01", title: "Message or Call", copy: "Describe the fault or upgrade goal." },
                  { step: "02", title: "Workshop Inspection", copy: "Hardware diagnostics check what failed." },
                  { step: "03", title: "Your Approval", copy: "Work proceeds only after your go-ahead." },
                ].map((s) => (
                  <div key={s.step} className="rounded-xl border border-hairline bg-canvas p-4">
                    <div className="font-mono text-xs font-semibold text-brand-link">{s.step}</div>
                    <div className="mt-1 font-display font-semibold text-ink">{s.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{s.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <ServiceFaqSection
          headingId="laptop-faq-heading"
          title="Laptop service questions."
          items={LAPTOP_FAQS}
        />

        <RelatedServicesGrid excludeId="laptop" />

        <InnerFinalCTA
          title="Need your laptop checked today?"
          whatsappCategory={CATEGORY.title}
          whatsappIssue="Laptop repair enquiry"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
