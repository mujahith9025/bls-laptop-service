import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BlsLogo } from "@/components/brand/BlsLogo";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WorkshopGallery } from "@/components/sections/WorkshopGallery";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ActionLink } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "About BLS Laptop Service | Old Pallavaram, Chennai",
  description:
    "Learn about BLS Laptop Service in Pallava Garden, Old Pallavaram — serving laptops, desktops, custom PC builds, smartphones, and tablets across all brands.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About BLS", href: "/about" },
  ] as const;

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ink-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <section className="border-b border-border-dark bg-obsidian precision-grid-bg py-12 sm:py-16 lg:py-20">
          <Container>
            <Breadcrumb items={breadcrumbs} tone="dark" />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <TechnicalLabel tone="dark">BLS — THE PRECISION BENCH</TechnicalLabel>
                <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-ink-light sm:text-5xl">
                  A dedicated place for technology service.
                </h1>
                <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
                  BLS Laptop Service operates from Pallava Garden in Old Pallavaram, Chennai—bringing
                  practical multi-device diagnostics, chip-level laptop &amp; desktop capability,
                  tailored custom PC assembly, and all-brand mobile &amp; tablet care together in one
                  accessible neighborhood workshop.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <ActionLink
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="lg"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message BLS on WhatsApp</span>
                  </ActionLink>
                  <ActionLink href={getMapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Visit Pallava Garden</span>
                  </ActionLink>
                </div>
              </div>

              <div className="rounded-2xl border border-border-dark bg-slate-deep p-6 lg:col-span-5">
                <BlsLogo variant="stacked" tone="dark" />
                <div className="mt-6 space-y-3 border-t border-border-dark pt-5 text-sm">
                  <div className="flex items-start gap-2.5 text-ink-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-precision" aria-hidden="true" />
                    <span>{BUSINESS.location.fullAddress}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-ink-muted">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-bright" aria-hidden="true" />
                    <div className="space-y-0.5 tabular-nums">
                      {BUSINESS.operatingHours.map((h) => (
                        <div key={h.days}>
                          {h.days}: {h.hours}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-ink-light">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono tabular-nums">
                      <a href={getPhoneHref(false)} className="hover:text-cyan-bright hover:underline">
                        {BUSINESS.contacts.primary.displayNumber}
                      </a>
                      <span aria-hidden="true" className="text-ink-muted">/</span>
                      <a href={getPhoneHref(true)} className="hover:text-cyan-bright hover:underline">
                        {BUSINESS.contacts.secondary.displayNumber}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="border-b border-border-light bg-alabaster py-14 text-ink-dark sm:py-18">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-border-light bg-surface-white p-6">
                <span className="inline-block rounded-md bg-cobalt/10 px-2.5 py-1 font-mono text-xs font-semibold text-cobalt">
                  01 · WORKBENCH SCOPE
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-ink-dark">
                  Multi-Device Scope
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-dark-muted">
                  Though named BLS Laptop Service, our workshop supports all major brands across
                  laptops, desktop towers, custom PC builds, smartphones, and tablets.
                </p>
              </div>

              <div className="rounded-2xl border border-border-light bg-surface-white p-6">
                <span className="inline-block rounded-md bg-cyan-signal/15 px-2.5 py-1 font-mono text-xs font-semibold text-cobalt">
                  02 · INSPECTION POLICY
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-ink-dark">
                  Confirmation Before Work
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-dark-muted">
                  Devices undergo check-in inspection first so diagnostic options are communicated
                  clearly with you before repairs or upgrades proceed.
                </p>
              </div>

              <div className="rounded-2xl border border-border-light bg-surface-white p-6">
                <span className="inline-block rounded-md bg-gold-precision/20 px-2.5 py-1 font-mono text-xs font-semibold text-gold-deep">
                  03 · NEIGHBORHOOD ACCESS
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-ink-dark">
                  Open Local Access
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-dark-muted">
                  Directly reachable by voice call, WhatsApp Business, or walk-in along 3rd Main
                  Road in Pallava Garden, serving Old Pallavaram and surrounding Tambaram/Chromepet
                  neighborhoods.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-action"
              >
                Explore All 5 Service Categories
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-border-light bg-surface-white px-5 py-2.5 text-sm font-medium text-ink-dark hover:border-cobalt"
              >
                Go to Contact &amp; Directions
              </Link>
            </div>
          </Container>
        </section>

        <section className="border-b border-border-dark bg-slate-deep py-12 text-ink-light sm:py-16">
          <Container>
            <WorkshopGallery variant="grid-4" className="mt-0" />
          </Container>
        </section>
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
