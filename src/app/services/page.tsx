import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, MessageCircle, Phone } from "lucide-react";
import { ServiceDiagram } from "@/components/brand/ServiceDiagram";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ActionLink } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "All Computer, Laptop, Mobile, Tablet & Custom PC Services | Old Pallavaram",
  description:
    "Explore all confirmed repair and custom PC build categories at BLS Laptop Service in Old Pallavaram, Chennai.",
  path: "/services",
  keywords: [
    "Laptop repair in Pallavaram",
    "Desktop service in Old Pallavaram",
    "Custom PC builds in Chennai",
    "Mobile service in Old Pallavaram",
    "Tablet service in Chennai",
  ],
});

export default function ServicesDirectoryPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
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
            <TechnicalLabel tone="dark">FIVE DEVICE PLATFORMS · ALL BRANDS</TechnicalLabel>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-ink-light sm:text-5xl">
              Confirmed hardware service &amp; custom build capabilities.
            </h1>
            <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
              Choose a dedicated service guide below for subsystem details, symptom notes, and
              direct WhatsApp enquiry options, or explore the interactive Hardware Layer Bench on
              our homepage.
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
                <span>WhatsApp Workshop</span>
              </ActionLink>
              <Link
                href="/#anatomy"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-border-dark bg-slate-deep px-5 py-3 text-sm font-semibold text-ink-light transition-colors hover:border-cyan-bright"
              >
                <Layers className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
                <span>Inspect Hardware Layers</span>
              </Link>
            </div>
          </Container>
        </section>

        <section className="bg-alabaster py-14 text-ink-dark sm:py-18">
          <Container>
            {/* Quick Category Jump Bar */}
            <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-border-light pb-5">
              <span className="mr-2 font-mono text-[11px] font-medium text-ink-dark-muted uppercase">
                Jump to Category:
              </span>
              {BUSINESS.serviceCategories.map((cat, idx) => (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border-light bg-surface-white px-3.5 py-2 text-xs font-semibold text-ink-dark transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  0{idx + 1} · {cat.title}
                </a>
              ))}
            </div>

            <div className="space-y-6">
              {BUSINESS.serviceCategories.map((cat, index) => {
                const isCustomPc = cat.id === "custom-pc";
                return (
                  <article
                    id={`cat-${cat.id}`}
                    key={cat.id}
                    className={
                      isCustomPc
                        ? "grid grid-cols-1 gap-6 rounded-2xl border border-cobalt/50 bg-obsidian p-6 text-ink-light lg:grid-cols-12 lg:items-center lg:p-7"
                        : "grid grid-cols-1 gap-6 rounded-2xl border border-border-light bg-surface-white p-6 lg:grid-cols-12 lg:items-center lg:p-7"
                    }
                  >
                    <div className="lg:col-span-7">
                      <span
                        className={
                          isCustomPc
                            ? "font-mono text-xs font-medium text-gold-precision uppercase"
                            : "font-mono text-xs font-medium text-cobalt uppercase"
                        }
                      >
                        0{index + 1} · {cat.brandsNote}
                      </span>
                      <h2
                        className={
                          isCustomPc
                            ? "mt-2 font-display text-2xl font-semibold text-ink-light"
                            : "mt-2 font-display text-2xl font-semibold text-ink-dark"
                        }
                      >
                        {cat.title}
                      </h2>
                      <p
                        className={
                          isCustomPc
                            ? "mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]"
                            : "mt-2 text-sm leading-relaxed text-ink-dark-muted sm:text-[0.9375rem]"
                        }
                      >
                        {cat.summary}
                      </p>
                      <ul
                        className={
                          isCustomPc
                            ? "mt-4 grid grid-cols-1 gap-1.5 text-sm text-ink-light sm:grid-cols-2"
                            : "mt-4 grid grid-cols-1 gap-1.5 text-sm text-ink-dark sm:grid-cols-2"
                        }
                      >
                        {cat.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <CheckCircle2
                              className={
                                isCustomPc
                                  ? "mt-0.5 h-4 w-4 shrink-0 text-cyan-bright"
                                  : "mt-0.5 h-4 w-4 shrink-0 text-cobalt"
                              }
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                          href={cat.routeHref}
                          data-testid={`directory-link-${cat.id}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cobalt px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cobalt-action"
                        >
                          <span>View {cat.shortLabel} Guide</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/contact?device=${cat.id}`}
                          className={
                            isCustomPc
                              ? "inline-flex min-h-[44px] items-center rounded-lg border border-border-dark bg-slate-deep px-4 py-2 text-sm font-medium text-ink-light hover:border-cyan-bright"
                              : "inline-flex min-h-[44px] items-center rounded-lg border border-border-light px-4 py-2 text-sm font-medium text-ink-dark hover:border-cobalt"
                          }
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <ServiceDiagram category={cat.id} title={`${cat.title} technical schematic`} />
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="bg-obsidian py-12 text-ink-light">
          <Container>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border-dark bg-slate-deep p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink-light">
                  Not sure which category fits?
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Call {BUSINESS.contacts.primary.displayNumber} or share a brief message from the
                  Contact page.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <ActionLink href={getPhoneHref(false)} variant="primary" size="md">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </ActionLink>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border-dark bg-obsidian px-4 py-2 text-sm font-medium text-ink-light hover:border-cyan-bright"
                >
                  Open Enquiry Builder
                </Link>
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
