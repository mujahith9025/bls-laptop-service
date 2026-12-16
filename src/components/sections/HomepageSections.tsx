import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Laptop,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  ShieldCheck,
  Smartphone,
  Star,
  Tablet,
} from "lucide-react";
import { ServiceDiagram } from "@/components/brand/ServiceDiagram";
import { Container } from "@/components/layout/Container";
import { EnquiryBuilder } from "@/components/sections/EnquiryBuilder";
import { ActionLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkshopGallery } from "@/components/sections/WorkshopGallery";
import { WorkshopMapEmbed } from "@/components/ui/WorkshopMapEmbed";
import { WorkshopStatusBadge } from "@/components/ui/WorkshopStatusBadge";
import { BUSINESS } from "@/data/business";
import { BLS_FAQS } from "@/data/faq";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

const CATEGORY_ICON = {
  laptop: Laptop,
  desktop: Monitor,
  "custom-pc": Cpu,
  mobile: Smartphone,
  tablet: Tablet,
} as const;

export function ServicesShowcaseSection() {
  const [laptop, desktop, customPc, mobile, tablet] = BUSINESS.serviceCategories;
  const LaptopIcon = CATEGORY_ICON[laptop.id];
  const DesktopIcon = CATEGORY_ICON[desktop.id];
  const CustomPcIcon = CATEGORY_ICON[customPc.id];
  const MobileIcon = CATEGORY_ICON[mobile.id];
  const TabletIcon = CATEGORY_ICON[tablet.id];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      data-testid="section-services"
      className="border-b border-border-light bg-alabaster py-16 text-ink-dark sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            headingId="services-heading"
            tone="light"
            label="CONFIRMED SERVICE SCOPE · ALL BRANDS"
            title="Technology deserves precision care."
            description="Every major personal device platform—from chip-level laptop & desktop repairs to bespoke custom PCs, smartphones, and tablets—handled cleanly under one roof."
          />
          <Link
            href="/services"
            data-testid="view-all-services-link"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-cobalt bg-cobalt px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-action"
          >
            <span>All Service Pages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Varied Asymmetric Precision Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured Wide Panel: Laptop Repair */}
          <article className="flex flex-col justify-between rounded-2xl border border-border-light bg-surface-white p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cobalt uppercase">
                  <LaptopIcon className="h-4 w-4" aria-hidden="true" />
                  <span>01 · {laptop.brandsNote}</span>
                </span>
                <span className="rounded-md bg-alabaster px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted">
                  10 Confirmed Capabilities
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-ink-dark sm:text-[1.75rem]">
                {laptop.title}
              </h3>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-dark-muted sm:text-[0.9375rem]">
                {laptop.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
                <ul className="grid grid-cols-1 gap-1.5 text-sm text-ink-dark sm:col-span-7 sm:grid-cols-2">
                  {laptop.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cobalt"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="sm:col-span-5">
                  <ServiceDiagram
                    category="laptop"
                    title="Illustrative internal laptop diagram"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-light pt-5">
              <Link
                href={laptop.routeHref}
                data-testid="service-link-laptop"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cobalt px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cobalt-action"
              >
                <span>Explore Laptop Repair</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#anatomy"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-light px-4 py-2 text-sm font-medium text-ink-dark transition-colors hover:border-cobalt"
              >
                <span>Inspect Hardware Layers</span>
              </a>
            </div>
          </article>

          {/* Right Column Stack: Desktop + Custom PC Builds */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <article className="flex flex-1 flex-col justify-between rounded-2xl border border-border-light bg-surface-white p-6">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs font-medium text-cobalt uppercase">
                  <span className="inline-flex items-center gap-2">
                    <DesktopIcon className="h-4 w-4" aria-hidden="true" />
                    <span>02 · Desktops &amp; Workstations</span>
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-semibold text-ink-dark">
                  {desktop.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-dark-muted">
                  {desktop.summary}
                </p>
                <ul className="mt-3 space-y-1 text-sm text-ink-dark">
                  {desktop.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3">
                <Link
                  href={desktop.routeHref}
                  data-testid="service-link-desktop"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                >
                  <span>Explore Desktop Repair</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="flex flex-1 flex-col justify-between rounded-2xl border border-border-dark bg-obsidian p-6 text-ink-light">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-gold-precision uppercase">
                  <CustomPcIcon className="h-4 w-4" aria-hidden="true" />
                  <span>03 · Custom Architecture</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-semibold text-ink-light">
                  {customPc.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {customPc.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {customPc.triageSymptoms.map((work) => (
                    <span
                      key={work}
                      className="rounded-md border border-border-dark bg-slate-deep px-2.5 py-1 font-mono text-[11px] text-ink-light/90"
                    >
                      {work}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={customPc.routeHref}
                  data-testid="service-link-custom-pc"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-cyan-bright hover:underline"
                >
                  <span>Explore Custom PC Builds</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Bottom Pair: Mobile + Tablet Services */}
          <article className="flex flex-col justify-between rounded-2xl border border-border-light bg-surface-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cobalt uppercase">
                  <MobileIcon className="h-4 w-4" aria-hidden="true" />
                  <span>04 · {mobile.brandsNote}</span>
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-xl font-semibold text-ink-dark">
                {mobile.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-dark-muted">
                {mobile.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {mobile.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-md border border-border-light bg-alabaster px-2.5 py-1 text-xs font-medium text-ink-dark"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 pt-2">
              <Link
                href={mobile.routeHref}
                data-testid="service-link-mobile"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
              >
                <span>Explore Mobile Repair</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-border-light bg-surface-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cobalt uppercase">
                  <TabletIcon className="h-4 w-4" aria-hidden="true" />
                  <span>05 · {tablet.brandsNote}</span>
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-xl font-semibold text-ink-dark">
                {tablet.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-dark-muted">
                {tablet.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tablet.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-md border border-border-light bg-alabaster px-2.5 py-1 text-xs font-medium text-ink-dark"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 pt-2">
              <Link
                href={tablet.routeHref}
                data-testid="service-link-tablet"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
              >
                <span>Explore Tablet Repair</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

export function HardwareBridgeAndTriageSection() {
  return (
    <section
      id="triage"
      aria-labelledby="triage-heading"
      data-testid="section-triage"
      className="border-b border-border-dark bg-slate-deep py-16 text-ink-light sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Hardware Bridge + Why BLS (Factual) */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <SectionHeading
                headingId="triage-heading"
                tone="dark"
                label="INSIDE YOUR MACHINE & MULTI-DEVICE TRIAGE"
                title="Share your issue in seconds."
                description="Inspect hardware layers above or pick any device category here to format a clear, structured WhatsApp summary with zero guesswork."
              />
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#anatomy"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-cyan-bright/50 bg-obsidian px-4 py-2 text-sm font-semibold text-cyan-bright transition-colors hover:bg-cobalt/30"
                >
                  <span>Revisit Hardware Layer X-Ray</span>
                </a>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-dark px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink-light"
                >
                  <span>About BLS Workshop</span>
                </Link>
              </div>
            </div>

            {/* Why BLS — Grounded Exclusively in Verified Facts */}
            <div className="rounded-2xl border border-border-dark bg-slate-deep/80 p-5 sm:p-6">
              <div className="font-mono text-xs tracking-wider text-gold-precision uppercase">
                Why Choose BLS Laptop Service
              </div>
              <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-bright"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink-light">Five Device Platforms, One Workshop:</strong>{" "}
                    Laptops, desktops, custom PC builds, smartphones, and tablets across all
                    brands.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-bright"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink-light">From Logic Boards to Upgrades:</strong>{" "}
                    Confirmed laptop chip-level motherboard work, cooling maintenance, SSD/RAM
                    expansions, and data recovery consultations.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-bright"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink-light">Direct Old Pallavaram Reachability:</strong>{" "}
                    Speak directly with BLS on {BUSINESS.contacts.primary.displayNumber} or{" "}
                    {BUSINESS.contacts.secondary.displayNumber}, or walk into Pallava Garden 7 days
                    a week.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive 5-Device Triage & Enquiry Summary Builder */}
          <div className="lg:col-span-7">
            <EnquiryBuilder initialCategory="laptop" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ProcessAndTrustSection() {
  const enquirySteps = [
    {
      num: "01",
      title: "Choose Device Category",
      copy: "Select Laptop, Desktop, Custom PC Build, Mobile, or Tablet—and optionally note the symptom or workload.",
    },
    {
      num: "02",
      title: "Message or Call BLS",
      copy: `Send your formatted WhatsApp summary or call ${BUSINESS.contacts.primary.displayNumber} directly.`,
    },
    {
      num: "03",
      title: "Diagnostic Check-in",
      copy: "Visit our Old Pallavaram bench so inspection identifies the issue and shares clear options before work proceeds.",
    },
    {
      num: "04",
      title: "Confirmation & Handover",
      copy: "Approved repair or build work is completed and verified across relevant subsystems prior to handover.",
    },
  ] as const;

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      data-testid="section-process"
      className="border-b border-border-light bg-surface-white py-16 text-ink-dark sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          headingId="process-heading"
          tone="light"
          label="HOW THE ENQUIRY WORKFLOW WORKS"
          title="Direct workshop communication—zero guesswork."
          description="This flow prepares your enquiry directly with BLS Laptop Service; inspection findings and repair approvals are confirmed with you in person or over phone/WhatsApp."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {enquirySteps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-border-light bg-alabaster p-5 sm:p-6"
            >
              <div className="font-mono text-xs font-semibold text-cobalt">STEP {step.num}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink-dark">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-dark-muted">{step.copy}</p>
            </div>
          ))}
        </div>

        {/* Standard Terms Note */}
        <div className="mt-6 rounded-xl border border-border-light bg-alabaster/70 p-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
            {BUSINESS.standardProcess.standardTerms[0]}{" "}
            {BUSINESS.standardProcess.standardTerms[2]}
          </p>
          <span className="mt-2 block shrink-0 font-mono text-[11px] text-cobalt sm:mt-0">
            Standard workshop policy
          </span>
        </div>

        {/* Verified Local Trust Snapshot */}
        <div
          id="trust"
          data-testid="section-trust"
          className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-border-light bg-alabaster p-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-dark uppercase">
              <Star className="h-3.5 w-3.5 fill-current text-gold-deep" aria-hidden="true" />
              <span>Maps Snapshot</span>
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-ink-dark tabular-nums">
              {BUSINESS.reviewSnapshot.rating} / 5 ({BUSINESS.reviewSnapshot.reviewCount})
            </div>
            <p className="mt-1 text-xs text-ink-dark-muted">
              {BUSINESS.reviewSnapshot.attributionNote} ({BUSINESS.reviewSnapshot.snapshotDate})
            </p>
            <a
              href={getMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline"
            >
              <span>View Google Maps Listing</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt uppercase">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Workshop Hours</span>
            </div>
            <div className="mt-2 space-y-1 text-sm font-medium text-ink-dark tabular-nums">
              {BUSINESS.operatingHours.map((h) => (
                <div key={h.days}>
                  {h.days}: <span className="font-mono text-xs">{h.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Workshop Address</span>
            </div>
            <p className="mt-2 text-sm text-ink-dark">
              {BUSINESS.location.addressLine1}, {BUSINESS.location.addressLine2}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-dark-muted">
              {BUSINESS.location.plusCode}
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-cobalt uppercase">
              Brand Coverage
            </div>
            <div className="mt-2 font-display text-lg font-semibold text-ink-dark">
              All Brands Serviced
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-dark-muted">
              Apple MacBook, Dell, HP, Lenovo, Asus, Acer, MSI, iPhone, Samsung, OnePlus, iPad &amp; custom towers.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function LocationSection() {
  return (
    <section
      id="visit"
      aria-labelledby="location-heading"
      data-testid="section-location"
      className="border-b border-border-dark bg-slate-deep py-16 text-ink-light sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              headingId="location-heading"
              tone="dark"
              label="WORKSHOP LOCATION · CHENNAI 600117"
              title="Visit BLS Laptop Service in Old Pallavaram."
              description="Walk in with your device during workshop hours or contact us ahead to confirm check-in."
            />

            <div className="mt-6 space-y-3 rounded-2xl border border-border-dark bg-obsidian p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-display text-base font-semibold text-ink-light">
                  {BUSINESS.identity.name}
                </div>
                <WorkshopStatusBadge variant="pill" />
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                {BUSINESS.location.fullAddress}
              </p>
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-cyan-bright">
                <span>Plus Code: {BUSINESS.location.plusCode}</span>
                <span>
                  GPS: {BUSINESS.location.coordinates.lat}, {BUSINESS.location.coordinates.lng}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <ActionLink
                  href={getMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  data-testid="visit-directions-cta"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Google Maps</span>
                </ActionLink>
                <CopyButton
                  text={BUSINESS.location.fullAddress}
                  label="Copy Address"
                  copiedLabel="Address Copied"
                  tone="dark"
                  testId="copy-address-btn"
                />
                <CopyButton
                  text={BUSINESS.contacts.primary.displayNumber}
                  label="Copy Number"
                  copiedLabel="Number Copied"
                  tone="dark"
                  testId="copy-phone-btn"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Direct Phone & WhatsApp Panel + On-Demand Map */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl border border-border-dark bg-obsidian p-6">
              <div className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
                Voice &amp; WhatsApp Channels
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border-dark bg-slate-deep p-4">
                  <div className="font-mono text-[11px] text-whatsapp uppercase">
                    Primary Line
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-ink-light tabular-nums">
                    {BUSINESS.contacts.primary.displayNumber}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <ActionLink
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      size="md"
                      data-testid="visit-whatsapp-cta"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </ActionLink>
                    <ActionLink href={getPhoneHref(false)} variant="secondary" size="md">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call</span>
                    </ActionLink>
                  </div>
                </div>

                <div className="rounded-xl border border-border-dark bg-slate-deep p-4">
                  <div className="font-mono text-[11px] text-cyan-bright uppercase">
                    Secondary Line
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-ink-light tabular-nums">
                    {BUSINESS.contacts.secondary.displayNumber}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <ActionLink
                      href={buildWhatsAppUrl({}, true)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="md"
                      data-testid="visit-secondary-whatsapp"
                    >
                      <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </ActionLink>
                    <ActionLink
                      href={getPhoneHref(true)}
                      variant="primary"
                      size="md"
                      data-testid="visit-secondary-call"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call</span>
                    </ActionLink>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-border-dark pt-4">
                <div className="font-mono text-[11px] text-ink-muted uppercase">
                  Nearby Areas Served Around Old Pallavaram
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {BUSINESS.location.surroundingAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-border-dark bg-slate-deep px-2.5 py-1 text-xs text-ink-light/90"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <WorkshopMapEmbed />
          </div>
        </div>

        <WorkshopGallery variant="strip-3" className="mt-10 border-t border-border-dark pt-8" />
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      data-testid="section-faq"
      className="border-b border-border-light bg-alabaster py-16 text-ink-dark sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              headingId="faq-heading"
              tone="light"
              label="FREQUENTLY ASKED QUESTIONS"
              title="Clear answers before you visit or call."
              description="Verified details on supported devices, enquiry preparation, workshop address, and direct contact lines."
            />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={BLS_FAQS} tone="light" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      data-testid="section-final-cta"
      className="bg-obsidian py-16 text-ink-light sm:py-20"
    >
      <Container>
        <div className="rounded-2xl border border-cobalt/50 bg-slate-deep px-6 py-10 text-center sm:px-10 sm:py-14">
          <div className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
            BLS Laptop Service · Old Pallavaram
          </div>
          <h2
            id="final-cta-heading"
            className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold text-ink-light sm:text-4xl"
          >
            Let’s get your technology moving.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Contact BLS Laptop Service in Old Pallavaram for laptop, desktop, custom PC, mobile and
            tablet service enquiries.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <ActionLink
              href={getPhoneHref(false)}
              variant="primary"
              size="lg"
              data-testid="final-call-cta"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS.contacts.primary.displayNumber}</span>
            </ActionLink>
            <ActionLink
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
              data-testid="final-whatsapp-cta"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Business</span>
            </ActionLink>
            <ActionLink
              href={getMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              data-testid="final-maps-cta"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions</span>
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
