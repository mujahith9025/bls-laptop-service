import { Check } from "lucide-react";
import { ServiceDiagram } from "@/components/brand/ServiceDiagram";
import { CustomPcStudio } from "@/components/inner/CustomPcStudio";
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

const CATEGORY = BUSINESS.serviceCategories.find((c) => c.id === "custom-pc")!;

export const metadata = buildRouteMetadata({
  title: "Custom PC Builds in Chennai | BLS Laptop Service",
  description:
    "Custom desktop PCs configured and assembled cleanly around your gaming, editing, programming, or office workload and budget in Old Pallavaram.",
  path: CATEGORY.routeHref,
});

const USE_CATEGORIES = [
  {
    name: "Everyday Computing",
    summary: "Snappy web browsing, study tools, streaming, and smooth day-to-day responsiveness.",
  },
  {
    name: "Office & Productivity",
    summary: "Quiet multi-screen desks built for spreadsheets, browser tabs, billing, and business tools.",
  },
  {
    name: "Creative & 3D Work",
    summary: "Memory capacity, fast scratch SSDs, and compute power tuned for photo, video, and CAD work.",
  },
  {
    name: "PC Gaming",
    summary: "Balanced CPU, graphics, monitor matching, and airflow so games run steadily without thermal bottlenecks.",
  },
  {
    name: "Developer & High Load",
    summary: "Virtualization, coding compiles, local databases, and multi-thread workstation headroom.",
  },
] as const;

const BUILD_CONSIDERATIONS = [
  { part: "Processor (CPU)", note: "Controls overall compute speed across multitasking, code builds, and frames." },
  { part: "Graphics (GPU)", note: "Essential for modern games, 3D rendering, and GPU-accelerated video timelines." },
  { part: "Memory (RAM)", note: "Right capacity prevents sluggishness when juggling heavy software tabs." },
  { part: "Storage (NVMe SSD)", note: "Fast startup and rapid read/write transfers for OS, games, and scratch projects." },
  { part: "Motherboard Match", note: "Provides the VRM stability, USB ports, and PCIe lanes the build relies on." },
  { part: "Power Supply (PSU)", note: "Clean, reliable power delivery with headroom for long-term stability." },
  { part: "Cooling", note: "Matched air or liquid cooling keeps sustained loads quieter and cooler." },
  { part: "Case & Airflow", note: "Clean cable routing and front-to-back intake clearance make future upgrades easy." },
] as const;

const CUSTOM_PC_FAQS: readonly FaqItem[] = [
  {
    id: "custom-pc-packages",
    question: "Do you sell fixed pre-packaged PC bundles?",
    answer:
      "No. Rather than forcing fixed bundles, we plan each custom PC around the apps or games you run and your comfortable budget.",
  },
  {
    id: "custom-pc-parts",
    question: "Can I reuse parts I already own, like my monitor or SSD?",
    answer:
      "Yes. Note your existing parts in the build brief below so compatibility can be checked cleanly during consultation.",
  },
  {
    id: "custom-pc-quote",
    question: "How do I start a build consultation?",
    answer:
      "Use the interactive brief builder below or message your workload and comfortable budget directly on WhatsApp.",
  },
];

export default function CustomPcBuildsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Custom PC Builds", href: CATEGORY.routeHref },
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
          eyebrow="Bespoke Desktop Systems"
          title="A PC built around what you need."
          description="Every workload demands a different balance of processor, graphics, memory, storage, and cooling. Tell us what you plan to run—we help configure and assemble a clean system aligned to your budget."
          whatsappCategory={CATEGORY.title}
          whatsappIssue="Custom PC consultation"
          primaryCtaLabel="WhatsApp About Build"
          secondaryAction={{ href: "#build-enquiry", label: "Build Spec Helper ↓" }}
          visual={
            <div className="rounded-2xl border border-hairline bg-surface p-4 shadow-[var(--shadow-card)]">
              <ServiceDiagram
                category="custom-pc"
                title="Workload-driven custom PC planning architecture"
              />
            </div>
          }
        />

        {/* Section 2 — Intended-Use Archetypes */}
        <section
          aria-labelledby="use-cases-heading"
          className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
        >
          <Container>
            <SectionHeading
              headingId="use-cases-heading"
              tone="auto"
              label="Intended Use"
              title="Tailored around real daily work and play."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {USE_CATEGORIES.map((uc) => (
                <div key={uc.name} className="rounded-2xl border border-hairline bg-canvas p-5">
                  <h3 className="font-display text-base font-semibold text-ink">{uc.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {uc.summary}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 3 — Educational 8 Build Considerations */}
        <section
          aria-labelledby="considerations-heading"
          className="border-b border-hairline bg-canvas py-12 sm:py-16"
        >
          <Container>
            <SectionHeading
              headingId="considerations-heading"
              tone="auto"
              label="Component Balance"
              title="Why balanced part planning matters."
              description="Eight key parts we balance cleanly so your PC doesn't waste budget or bottleneck."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BUILD_CONSIDERATIONS.map((c) => (
                <div key={c.part} className="rounded-2xl border border-hairline bg-surface p-5">
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-link">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{c.part}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{c.note}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 4 — Build Enquiry Interactive Studio */}
        <CustomPcStudio />

        <ServiceFaqSection
          headingId="custom-pc-faq-heading"
          title="Custom PC questions."
          items={CUSTOM_PC_FAQS}
        />

        <RelatedServicesGrid excludeId="custom-pc" featuredIds={["desktop", "laptop", "mobile"]} />

        <InnerFinalCTA
          title="Ready to plan your custom PC?"
          whatsappCategory={CATEGORY.title}
          whatsappIssue="Custom PC consultation"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
