import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { InnerFinalCTA } from "@/components/inner/InnerFinalCTA";
import { ServicePageHeader } from "@/components/inner/ServicePageHeader";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ActionLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkshopStatusBadge } from "@/components/ui/WorkshopStatusBadge";
import { BUSINESS } from "@/data/business";
import { getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "About BLS Laptop Service | Old Pallavaram, Chennai",
  description:
    "Learn about BLS Laptop Service in Pallava Garden, Old Pallavaram—serving laptops, desktops, custom PC builds, smartphones, and tablets across all brands.",
  path: "/about",
});

const APPROACH_PRINCIPLES = [
  {
    code: "01",
    title: "Inspected before anything begins",
    body: "We check your machine on our bench first and walk you through what needs attention before work moves forward.",
  },
  {
    code: "02",
    title: "Clear answers in plain language",
    body: "No confusing repair jargon. You get a practical explanation of the fault, options, and sensible next steps.",
  },
  {
    code: "03",
    title: "All major device types under one roof",
    body: "From chip-level laptop logic boards and thermal repastes to custom PCs, mobile phones, and tablets.",
  },
] as const;

const CURATED_BENCH_PHOTOS = [
  {
    src: "/images/workshop/motherboard-heatpipe-bench.jpg",
    alt: "Laptop motherboard with dual copper heatpipes and radial cooling fan on BLS workshop mat",
    title: "Laptop Logic Board Bench",
    caption: "Component-level troubleshooting, copper heatpipes, and fan cleaning.",
    className: "object-cover object-center",
  },
  {
    src: "/images/workshop/imac-disassembly-bench.jpg",
    alt: "Disassembled Apple iMac internal logic board and thermal module on BLS bench",
    title: "All-in-One & Desktop Care",
    caption: "Internal cooling, power, and logic assembly work for desktops.",
    className: "object-cover object-[50%_54%] scale-[1.15]",
  },
  {
    src: "/images/workshop/mobile-foldable-repair.jpg",
    alt: "Opened foldable smartphone chassis at BLS mobile repair bench",
    title: "Mobile & Tablet Disassembly",
    caption: "Careful display, battery, charging port, and hinge handling.",
    className: "object-cover object-center scale-[1.08]",
  },
] as const;

export default function AboutPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About BLS", href: "/about" },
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
          eyebrow="ABOUT BLS · OLD PALLAVARAM"
          title="Technology deserves a second life."
          description="BLS Laptop Service is a dedicated hardware repair and custom PC studio in Pallava Garden, Old Pallavaram—built around honest bench diagnostics and careful workmanship."
          whatsappCategory="General Enquiry"
          whatsappIssue="About BLS / device enquiry"
          primaryCtaLabel="Message on WhatsApp"
          secondaryAction={{ href: getMapsDirectionsUrl(), label: "Visit Pallava Garden" }}
        />

        {/* Brand Story & Practical Approach */}
        <section className="bg-surface py-14 sm:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  headingId="about-story-heading"
                  tone="auto"
                  label="How We Work"
                  title="Practical diagnostics without unnecessary hype."
                  description="When a work laptop won't power on or a family computer slows down, you shouldn't have to guess what's going on inside."
                />
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  At {BUSINESS.identity.name}, we inspect devices directly at our{" "}
                  {BUSINESS.location.addressLine2} workshop across laptops, desktops, custom PC
                  builds, smartphones, and tablets—giving you a straightforward path forward.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:col-span-7">
                {APPROACH_PRINCIPLES.map((item) => (
                  <article
                    key={item.code}
                    className="flex flex-col gap-1.5 rounded-xl border border-hairline bg-canvas p-5 sm:flex-row sm:items-start sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-brand-link">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {item.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Curated Real Workshop Bench Gallery */}
        <section className="border-t border-hairline bg-canvas py-14 sm:py-16">
          <Container>
            <SectionHeading
              headingId="about-gallery-heading"
              tone="auto"
              label="Real Hardware Work"
              title="Inside our Old Pallavaram bench."
              description="Selected authentic bench photos from our workshop—cleanly presented without stock photos."
            />

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CURATED_BENCH_PHOTOS.map((photo) => (
                <article
                  key={photo.title}
                  className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-card)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={photo.className}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-semibold text-ink">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {photo.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* Five Services Under One Roof */}
        <section className="border-t border-hairline bg-surface py-14 sm:py-16">
          <Container>
            <SectionHeading
              headingId="about-services-heading"
              tone="auto"
              label="Service Scope"
              title="Five ways we help your technology."
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {BUSINESS.serviceCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.routeHref}
                  className="group flex flex-col justify-between rounded-xl border border-hairline bg-canvas p-4 transition-colors hover:border-brand"
                >
                  <div>
                    <div className="font-mono text-[11px] text-ink-muted-ui uppercase">
                      {cat.shortLabel}
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-ink group-hover:text-brand-link">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-link">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Verified Location & Contact Card */}
            <div className="mt-10 rounded-2xl border border-hairline bg-canvas p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="space-y-2 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-brand-link uppercase">
                      Workshop Address &amp; Hours
                    </span>
                    <WorkshopStatusBadge variant="pill" tone="auto" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink">
                    {BUSINESS.location.fullAddress}
                  </p>
                  <p className="font-mono text-xs text-ink-muted-ui">
                    Plus Code: {BUSINESS.location.plusCode}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-2 text-xs text-ink-secondary tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand-link" aria-hidden="true" />
                      {BUSINESS.operatingHours.map((h) => `${h.days}: ${h.hours}`).join(" · ")}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 lg:col-span-5 lg:justify-end">
                  <ActionLink href={getPhoneHref(false)} variant="secondary" size="md">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{BUSINESS.contacts.primary.displayNumber}</span>
                  </ActionLink>
                  <ActionLink
                    href={getMapsDirectionsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Directions</span>
                  </ActionLink>
                  <ActionLink href="/contact" variant="secondary" size="md">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Contact Page</span>
                  </ActionLink>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <InnerFinalCTA
          title="Have a device that needs checking?"
          description="Reach out on WhatsApp or drop by Plot No. 78 in Old Pallavaram."
          whatsappCategory="General Enquiry"
        />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
