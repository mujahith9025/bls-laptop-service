import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, MapPin, MessageCircle, Phone } from "lucide-react";
import { ServiceDiagram } from "@/components/brand/ServiceDiagram";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CustomPcConfigurator } from "@/components/sections/CustomPcConfigurator";
import { WORKSHOP_PHOTOS } from "@/components/sections/WorkshopGallery";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ActionLink } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import { buildBreadcrumbJsonLd, getConfiguredSiteUrl } from "@/lib/seo";
import type { ServiceCategorySpec, ServiceDetailSpec } from "@/types/business";

interface ServiceCategoryViewProps {
  category: ServiceCategorySpec;
  detail: ServiceDetailSpec;
}

export function ServiceCategoryView({ category, detail }: ServiceCategoryViewProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: category.title, href: category.routeHref },
  ] as const;

  const siteUrl = getConfiguredSiteUrl();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: category.title,
    provider: {
      "@type": "ComputerRepair",
      name: BUSINESS.identity.name,
      telephone: BUSINESS.contacts.primary.e164,
      ...(siteUrl ? { url: siteUrl } : {}),
    },
    areaServed: BUSINESS.location.surroundingAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    description: detail.seoDescription,
  };

  const whatsappHref = buildWhatsAppUrl({
    deviceCategory: category.title,
    issueSummary: `Enquiry from ${category.title} page`,
  });

  const isLaptop = category.id === "laptop";
  const otherCategories = BUSINESS.serviceCategories.filter((c) => c.id !== category.id);
  const categoryPhoto =
    category.id === "laptop"
      ? WORKSHOP_PHOTOS[1]
      : category.id === "desktop"
        ? WORKSHOP_PHOTOS[3]
        : category.id === "mobile"
          ? WORKSHOP_PHOTOS[4]
          : null;

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ink-light">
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
        {/* Dark Hero Band */}
        <section className="border-b border-border-dark bg-obsidian precision-grid-bg py-12 sm:py-16 lg:py-20">
          <Container>
            <Breadcrumb items={breadcrumbs} tone="dark" />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-6">
                <TechnicalLabel tone="dark">{detail.eyebrow}</TechnicalLabel>
                <h1 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink-light sm:text-4xl lg:text-[3rem]">
                  {detail.headline}
                </h1>
                <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
                  {detail.intro}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <ActionLink
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="lg"
                    data-testid="service-whatsapp-cta"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp About {category.shortLabel}</span>
                  </ActionLink>
                  <ActionLink href={getPhoneHref(false)} variant="secondary" size="lg">
                    <Phone className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
                    <span>Call {BUSINESS.contacts.primary.displayNumber}</span>
                  </ActionLink>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                  <Link
                    href={`/contact?device=${category.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 py-2 font-medium text-cyan-bright hover:underline"
                  >
                    <span>Prepare detailed enquiry brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {isLaptop && (
                    <Link
                      href="/#anatomy"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 py-2 font-medium text-gold-precision hover:underline"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{detail.explore3dPrompt}</span>
                    </Link>
                  )}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-6">
                <div className="rounded-2xl border border-border-dark bg-slate-deep p-4 sm:p-5">
                  <ServiceDiagram category={category.id} title={detail.diagramTitle} />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="font-mono text-xs text-cyan-bright">
                      {detail.diagramTitle}
                    </span>
                    <span className="text-xs text-ink-muted">{detail.diagramSubtitle}</span>
                  </div>
                </div>
                {categoryPhoto && (
                  <figure className="overflow-hidden rounded-2xl border border-border-dark bg-slate-deep">
                    <div className="relative aspect-[16/9] w-full bg-obsidian">
                      <Image
                        src={categoryPhoto.src}
                        alt={categoryPhoto.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`object-cover ${categoryPhoto.objectPosition ?? "object-center"}`}
                      />
                    </div>
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs">
                      <span className="font-medium text-ink-light">{categoryPhoto.title}</span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        BLS Google Maps Workshop Photo
                      </span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* Light Scope & Subsystem Breakdown Band */}
        <section className="border-b border-border-light bg-alabaster py-14 text-ink-dark sm:py-18">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Confirmed Capabilities */}
              <div className="rounded-2xl border border-border-light bg-surface-white p-6 sm:p-7 lg:col-span-5">
                <div className="font-mono text-xs font-medium text-cobalt uppercase">
                  Confirmed Capabilities · {category.brandsNote}
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink-dark">
                  {category.title}
                </h2>
                <ul className="mt-5 space-y-2.5 text-sm text-ink-dark sm:text-[0.9375rem]">
                  {category.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cobalt"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-border-light pt-4">
                  <div className="font-mono text-[11px] text-ink-dark-muted uppercase">
                    Typical Enquiry Symptoms
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {category.triageSymptoms.map((sym) => (
                      <span
                        key={sym}
                        className="rounded-md border border-border-light bg-alabaster px-2.5 py-1 text-xs text-ink-dark"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Focus Grid */}
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink-dark">
                    {detail.focusHeading}
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {detail.focusPoints.map((point) => (
                      <div
                        key={point.label}
                        className="rounded-2xl border border-border-light bg-surface-white p-5"
                      >
                        <h3 className="font-display text-base font-semibold text-ink-dark">
                          {point.label}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-dark-muted">
                          {point.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Laptop-Exclusive: Link 8 Interactive Anatomy Subsystems */}
                {isLaptop && (
                  <div className="rounded-2xl border border-cobalt/30 bg-surface-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-cobalt uppercase">
                        Illustrative Internal Subsystems
                      </span>
                      <Link
                        href="/#anatomy"
                        className="text-xs font-semibold text-cobalt hover:underline"
                      >
                        Open Hardware Layer Bench →
                      </Link>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {BUSINESS.anatomyModules.map((mod) => (
                        <Link
                          key={mod.id}
                          href={`/?module=${mod.id}#anatomy`}
                          data-testid={`laptop-module-link-${mod.id}`}
                          className="group rounded-lg border border-border-light bg-alabaster px-3 py-2.5 transition-colors hover:border-cobalt"
                        >
                          <div className="font-mono text-[10px] text-cobalt">{mod.code}</div>
                          <div className="mt-0.5 text-xs font-semibold text-ink-dark group-hover:text-cobalt">
                            {mod.shortLabel}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preparation Notes */}
                <div className="rounded-2xl border border-border-light bg-surface-white p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-ink-dark">
                    {detail.whenToEnquireHeading}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-dark-muted">
                    {detail.enquiryPreparation.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Bespoke Configurator on Custom PC Builds page */}
        {category.id === "custom-pc" && <CustomPcConfigurator />}

        {/* Other Services Cross-Links + Direct Workshop Banner */}
        <section className="bg-slate-deep py-12 text-ink-light sm:py-14">
          <Container>
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border-dark bg-obsidian p-6 sm:flex-row sm:items-center">
              <div>
                <div className="font-mono text-xs text-cyan-bright uppercase">
                  Old Pallavaram Workshop
                </div>
                <div className="mt-1 font-display text-xl font-semibold text-ink-light">
                  Ready to enquire about {category.shortLabel}?
                </div>
                <p className="mt-1 text-sm text-ink-muted">{BUSINESS.location.fullAddress}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <ActionLink href={whatsappHref} target="_blank" rel="noopener noreferrer" variant="whatsapp" size="md">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </ActionLink>
                <ActionLink href={getMapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" variant="secondary" size="md">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Maps</span>
                </ActionLink>
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-3 font-mono text-xs text-ink-muted uppercase">
                Other Confirmed Categories ·{" "}
                <Link href="/services" className="text-cyan-bright underline underline-offset-4 hover:text-ink-light">
                  View All Services
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {otherCategories.map((other) => (
                  <Link
                    key={other.id}
                    href={other.routeHref}
                    className="rounded-xl border border-border-dark bg-obsidian/70 p-4 transition-colors hover:border-cyan-bright/60"
                  >
                    <div className="font-display text-base font-semibold text-ink-light">
                      {other.title}
                    </div>
                    <div className="mt-1 text-xs text-ink-muted line-clamp-2">{other.summary}</div>
                  </Link>
                ))}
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
