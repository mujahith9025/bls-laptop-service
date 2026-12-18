import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Cpu, HelpCircle, Laptop, Monitor, Smartphone, Tablet } from "lucide-react";
import { InnerFinalCTA } from "@/components/inner/InnerFinalCTA";
import { ServiceFaqSection } from "@/components/inner/ServiceFaqSection";
import { ServicePageHeader } from "@/components/inner/ServicePageHeader";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";
import { BLS_FAQS } from "@/data/faq";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";
import type { DeviceCategoryId } from "@/types/business";

export const metadata = buildRouteMetadata({
  title: "All Device Repair & Custom PC Services | BLS Laptop Service",
  description:
    "Explore all-brand laptop repair, desktop repair, custom PC builds, mobile phone repair, and tablet care in Old Pallavaram, Chennai.",
  path: "/services",
});

const CATEGORY_ICONS: Record<DeviceCategoryId, typeof Laptop> = {
  laptop: Laptop,
  desktop: Monitor,
  "custom-pc": Cpu,
  mobile: Smartphone,
  tablet: Tablet,
};

const QUICK_PROBLEMS = [
  { label: "Laptop won't turn on or spilled liquid", href: "/services/laptop-repair" },
  { label: "Slow laptop needing SSD or RAM upgrade", href: "/services/laptop-repair" },
  { label: "Desktop tower no-display or upgrade", href: "/services/desktop-repair" },
  { label: "Planning a tailored Custom PC build", href: "/services/custom-pc-builds" },
  { label: "Phone screen, battery or charging issue", href: "/services/mobile-repair" },
  { label: "Tablet glass, touch or charging fault", href: "/services/tablet-repair" },
] as const;

const HELP_STEPS = [
  {
    num: "01",
    title: "Tell us about your device",
    body: "Share the device type and brand—whether it is a laptop, desktop, phone, tablet, or custom PC inquiry.",
  },
  {
    num: "02",
    title: "Explain the problem or goal",
    body: "Mention what happened (won't power on, cracked screen, overheating, slow performance, or new build needs).",
  },
  {
    num: "03",
    title: "Contact BLS directly",
    body: `Message us on WhatsApp or call ${BUSINESS.contacts.primary.displayNumber} before visiting Plot No. 78.`,
  },
  {
    num: "04",
    title: "Discuss the next steps",
    body: "Bench inspection identifies the issue clearly so you confirm options before any repair proceeds.",
  },
] as const;

export default function ServicesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
  ] as const;

  const [laptop, desktop, customPc, mobile, tablet] = BUSINESS.serviceCategories;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Section 1 — Hero */}
        <ServicePageHeader
          breadcrumbs={breadcrumbs}
          eyebrow="Five Platforms · All Brands"
          title="Technology care, built around your needs."
          description="BLS Laptop Service handles chip-level laptop and desktop repairs, performance upgrades, bespoke custom PC builds, and all-brand mobile and tablet servicing in Old Pallavaram."
          whatsappCategory="Device Service"
          whatsappIssue="General service enquiry"
          primaryCtaLabel="Message on WhatsApp"
          secondaryAction={{ href: "/contact", label: "Prepare Enquiry" }}
          visual={
            <figure className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full bg-surface-recessed">
                <Image
                  src="/images/workshop/motherboard-heatpipe-bench.jpg"
                  alt="Laptop logic board and copper heatpipes being checked on BLS ESD bench"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-hairline px-4 py-2.5 text-xs text-ink-secondary">
                All major brands serviced at Plot No. 78, Pallava Garden
              </figcaption>
            </figure>
          }
        />

        {/* Quick Symptom Router */}
        <section className="border-b border-hairline bg-canvas-alt py-8">
          <Container>
            <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
              Find your service quickly
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_PROBLEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-brand-link hover:text-brand-link sm:text-sm"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 2 — Asymmetric 5-Category Discovery Grid */}
        <section
          aria-labelledby="services-catalog-heading"
          className="border-b border-hairline bg-canvas py-12 sm:py-16"
        >
          <Container>
            <SectionHeading
              headingId="services-catalog-heading"
              tone="auto"
              label="Confirmed Service Categories"
              title="Choose a device to see full details."
              description="Each platform page covers common issues, hardware care capabilities, preparation notes, and direct WhatsApp options."
            />

            <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Featured Laptop Panel */}
              <article className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)] lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface-recessed text-brand-link">
                      <Laptop className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-ink-muted-ui">{laptop.brandsNote}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {laptop.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {laptop.summary}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-hairline pt-4 text-sm text-ink sm:grid-cols-2">
                    {laptop.capabilities.slice(0, 6).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-hairline pt-4">
                  <Link
                    href={laptop.routeHref}
                    data-testid={`directory-link-${laptop.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    <span>Explore Laptop Guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?device=${laptop.id}`}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-field-border bg-canvas px-4 py-2 text-sm font-medium text-ink hover:bg-surface-recessed"
                  >
                    Enquire Now
                  </Link>
                </div>
              </article>

              {/* Stacked Desktop + Custom PC */}
              <div className="flex flex-col gap-6 lg:col-span-5">
                {[desktop, customPc].map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id];
                  return (
                    <article
                      key={cat.id}
                      className="flex flex-1 flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="h-5 w-5 text-brand-link" aria-hidden="true" />
                          <span className="text-xs font-medium text-ink-muted-ui">
                            {cat.brandsNote}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                          {cat.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {cat.summary}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-3 pt-2">
                        <Link
                          href={cat.routeHref}
                          data-testid={`directory-link-${cat.id}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-link hover:underline"
                        >
                          <span>View {cat.shortLabel} Guide</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Bottom Pair: Mobile + Tablet */}
              {[mobile, tablet].map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                return (
                  <article
                    key={cat.id}
                    className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)] lg:col-span-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Icon className="h-5 w-5 text-brand-link" aria-hidden="true" />
                        <span className="text-xs font-medium text-ink-muted-ui">
                          {cat.brandsNote}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                        {cat.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {cat.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3 pt-2">
                      <Link
                        href={cat.routeHref}
                        data-testid={`directory-link-${cat.id}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-link hover:underline"
                      >
                        <span>View {cat.shortLabel} Guide</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Section 3 — How BLS Helps */}
        <section
          aria-labelledby="services-how-heading"
          className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
        >
          <Container>
            <SectionHeading
              headingId="services-how-heading"
              tone="auto"
              label="How We Help"
              title="From first message to clear next steps."
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HELP_STEPS.map((s) => (
                <div
                  key={s.num}
                  className="rounded-2xl border border-hairline bg-canvas p-5"
                >
                  <div className="font-mono text-xs font-semibold text-gold-text">{s.num}</div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{s.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 4 — Unsure Helper */}
        <section className="border-b border-hairline bg-canvas py-10 sm:py-12">
          <Container>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-surface-recessed p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-link" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Not sure what’s wrong with your device?
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Describe what you noticed in plain words on our Contact page or call us directly
                    before making the trip.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>

        {/* Section 5 — FAQ */}
        <ServiceFaqSection
          headingId="services-faq-heading"
          title="Service questions answered."
          items={BLS_FAQS}
        />

        {/* Section 6 — Final CTA */}
        <InnerFinalCTA />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
