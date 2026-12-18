import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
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

const CATEGORY = BUSINESS.serviceCategories.find((c) => c.id === "desktop")!;

export const metadata = buildRouteMetadata({
  title: "Desktop Computer Repair & Upgrades | BLS Laptop Service",
  description:
    "Desktop hardware diagnostics, motherboard & PSU component repair, GPU/RAM/SSD upgrades, thermal cleaning, and display troubleshooting in Old Pallavaram.",
  path: CATEGORY.routeHref,
});

const DESKTOP_FAULTS = [
  "Desktop turns on fans but shows no display",
  "Random restarts, PSU dropouts, or power faults",
  "Loud processor/case fans or overheating under load",
  "Slow Windows or software startup issues",
] as const;

const DESKTOP_UPGRADES = [
  "NVMe / SATA SSD storage upgrades",
  "Memory (RAM) capacity expansions",
  "Graphics card (GPU) & PSU compatibility upgrades",
  "Thermal repasting & full internal dust cleanup",
] as const;

const DESKTOP_FAQS: readonly FaqItem[] = [
  {
    id: "desktop-systems",
    question: "Do you handle both branded desktops and assembled towers?",
    answer:
      "Yes. All branded home/office desktops, all-in-ones, Apple iMacs, and custom-assembled desktop towers are supported.",
  },
  {
    id: "desktop-precheck",
    question: "Should I message before bringing a heavy desktop tower?",
    answer:
      "Yes—quick WhatsApp or voice confirmation lets you share symptoms ahead and check timing before transporting a bulky cabinet.",
  },
  {
    id: "desktop-upgrades",
    question: "Can you check whether my existing power supply supports a GPU upgrade?",
    answer:
      "Yes. Bench inspection verifies physical cabinet clearance, motherboard compatibility, and power supply headroom before upgrading parts.",
  },
];

export default function DesktopRepairPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Desktop Repair", href: CATEGORY.routeHref },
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
          eyebrow="Desktops, Towers & All-in-Ones"
          title="Reliable desktop support for the work that matters."
          description="Practical fault diagnostics, board-level repairs, cooling cleanup, and targeted component upgrades for branded desktops, workstations, and assembled PCs."
          whatsappCategory={CATEGORY.title}
          whatsappIssue="Desktop diagnostics or upgrade"
          primaryCtaLabel="WhatsApp About Desktop"
          secondaryAction={{ href: "/contact?device=desktop", label: "Quick Enquiry Brief" }}
          visual={
            <figure className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-recessed">
                <Image
                  src="/images/workshop/imac-disassembly-bench.jpg"
                  alt="Apple iMac disassembled internal logic board and thermal heatsink on BLS bench"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-[50%_54%] scale-[1.15]"
                />
              </div>
              <figcaption className="border-t border-hairline px-4 py-2.5 text-xs text-ink-secondary">
                Workstation &amp; all-in-one desktop servicing at our Old Pallavaram studio
              </figcaption>
            </figure>
          }
        />

        {/* Section 2 & 3 — Side-by-Side Tower Diagnostics vs Maintenance/Upgrades Split */}
        <section
          aria-labelledby="desktop-split-heading"
          className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
        >
          <Container>
            <SectionHeading
              headingId="desktop-split-heading"
              tone="auto"
              label="Two Paths Under One Roof"
              title="Diagnose faults or upgrade performance."
            />

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-hairline bg-canvas p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
                  Hardware Faults &amp; Power Issues
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  When your desktop refuses to boot properly
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                  {DESKTOP_FAULTS.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-hairline bg-canvas p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div className="text-xs font-semibold tracking-wider text-gold-text uppercase">
                  Thermal Cleaning &amp; Hardware Upgrades
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  Keep a good desktop running fast and cool
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                  {DESKTOP_UPGRADES.map((u) => (
                    <li key={u} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 4 — Before Transporting a Heavy Tower Note */}
        <section
          aria-labelledby="desktop-journey-heading"
          className="border-b border-hairline bg-canvas py-12 sm:py-16"
        >
          <Container>
            <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-link uppercase">
                    <Info className="h-4 w-4" aria-hidden="true" />
                    <span>Save Yourself an Extra Trip</span>
                  </div>
                  <h2
                    id="desktop-journey-heading"
                    className="mt-2 font-display text-2xl font-semibold text-ink"
                  >
                    Before bringing your desktop tower to Plot No. 78
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    Message or call first to let us know whether the monitor, power cable, or GPU is
                    suspected—our bench has test peripherals, so you usually only need to bring the
                    main desktop cabinet unless asked otherwise.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                  <Link
                    href="/contact?device=desktop"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    <span>Send Desktop Symptoms</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/services/custom-pc-builds"
                    className="inline-flex min-h-[48px] items-center rounded-lg border border-field-border bg-canvas px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-recessed"
                  >
                    Looking to Build New?
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <ServiceFaqSection
          headingId="desktop-faq-heading"
          title="Desktop service questions."
          items={DESKTOP_FAQS}
        />

        <RelatedServicesGrid
          excludeId="desktop"
          featuredIds={["custom-pc", "laptop", "mobile", "tablet"]}
          heading="Related desktop & computing options."
        />

        <InnerFinalCTA
          title="Get your desktop checked without guesswork."
          whatsappCategory={CATEGORY.title}
          whatsappIssue="Desktop service enquiry"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
