import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { WorkshopStatusBadge } from "@/components/ui/WorkshopStatusBadge";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

export function HomeHero() {
  const whatsappHref = buildWhatsAppUrl();
  const primaryTel = getPhoneHref(false);
  const mapsUrl = getMapsDirectionsUrl();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      data-testid="home-hero"
      className="border-b border-hairline bg-canvas py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel tone="auto">Old Pallavaram · Chennai</TechnicalLabel>
              <WorkshopStatusBadge variant="pill" tone="auto" />
            </div>

            <h1
              id="hero-heading"
              className="mt-5 max-w-[15ch] font-display text-[2.125rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem] lg:text-[3.5rem]"
            >
              Your technology. Our precision.
            </h1>

            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-secondary sm:text-[1.125rem]">
              Professional device repair, computer upgrades and technology care — all under one
              roof.
            </p>

            {/* Primary & Secondary Conversion Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="#services"
                data-testid="hero-explore-cta"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-brand-hover touch-manipulation"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <ActionLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                data-testid="hero-whatsapp-cta"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </ActionLink>
            </div>

            {/* Ergonomic >=44px Quick Reachability Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-hairline pt-4 text-sm">
              <a
                href={primaryTel}
                data-testid="hero-phone-link"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-1 font-mono font-medium text-ink tabular-nums transition-colors hover:text-brand-link"
              >
                <Phone className="h-3.5 w-3.5 text-brand-link" aria-hidden="true" />
                <span>{BUSINESS.contacts.primary.displayNumber}</span>
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-1 text-ink-secondary transition-colors hover:text-ink"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                <span>Pallava Garden</span>
              </a>
              <a
                href="#trust"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-1 font-mono text-ink-secondary tabular-nums transition-colors hover:text-ink"
              >
                <Star className="h-3.5 w-3.5 fill-current text-gold-text" aria-hidden="true" />
                <span>
                  {BUSINESS.reviewSnapshot.rating} ({BUSINESS.reviewSnapshot.reviewCount})
                </span>
              </a>
            </div>
          </div>

          {/* Right Studio Frame: Precision Hardware Presentation + Genuine Bench Proof */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-surface p-4 shadow-[var(--shadow-elevated)] sm:p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-stretch">
                {/* Clean Vector Studio Silhouette */}
                <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface-recessed/70 p-4 sm:col-span-7">
                  <div className="flex items-center justify-between text-xs font-medium text-ink-muted-ui">
                    <span>Five platforms serviced</span>
                    <span className="font-mono text-brand-link">All Brands</span>
                  </div>

                  <svg
                    viewBox="0 0 320 190"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Clean precision laptop silhouette showing display lid, keyboard deck, cooling path and internal care zones"
                    className="my-3 h-auto w-full"
                  >
                    {/* Display Lid */}
                    <rect
                      x="54"
                      y="18"
                      width="212"
                      height="92"
                      rx="8"
                      className="fill-[#101827] stroke-[#35BDEB]/45"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="64"
                      y="28"
                      width="192"
                      height="72"
                      rx="4"
                      className="fill-[#162238]"
                    />
                    {/* Minimal Signal Horizon Line */}
                    <path
                      d="M84 72 C122 50, 198 50, 236 72"
                      stroke="#35BDEB"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="160" cy="46" r="2.5" fill="#D6AD63" />

                    {/* Twin Hinge Barrels */}
                    <rect x="78" y="110" width="28" height="6" rx="2" fill="#878379" />
                    <rect x="214" y="110" width="28" height="6" rx="2" fill="#878379" />

                    {/* Anodized Chassis Base */}
                    <path
                      d="M42 117 H278 L296 154 C298 159 294 164 288 164 H32 C26 164 22 159 24 154 L42 117 Z"
                      className="fill-[#182235] stroke-[#5F6E87]"
                      strokeWidth="1.5"
                    />
                    {/* Cooling & Logic Internal Line Accent */}
                    <circle cx="102" cy="136" r="9" stroke="#35BDEB" strokeWidth="1.5" />
                    <path
                      d="M112 136 H162 L174 130 H212"
                      stroke="#D6AD63"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                    <rect
                      x="130"
                      y="146"
                      width="60"
                      height="11"
                      rx="3"
                      className="fill-[#101827] stroke-[#5F6E87]"
                      strokeWidth="1"
                    />
                    {/* Ground Studio Shadow */}
                    <ellipse cx="160" cy="176" rx="126" ry="5" fill="#182235" fillOpacity="0.14" />
                  </svg>

                  <div className="flex flex-wrap gap-1.5">
                    {["Laptops", "Desktops", "Custom PCs", "Phones", "Tablets"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-hairline bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Genuine Workshop Macro Benchmark Card */}
                <div className="overflow-hidden rounded-xl border border-hairline bg-surface-recessed sm:col-span-5">
                  <div className="relative aspect-[4/3] w-full sm:h-full sm:min-h-[210px]">
                    <Image
                      src="/images/workshop/motherboard-heatpipe-bench.jpg"
                      alt="Laptop logic board, dual copper heatpipes, and cooling fan on BLS ESD workshop mat"
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Frame Footer Link */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3 text-xs text-ink-secondary">
                <span>Logic board, copper cooling &amp; hardware bench in Old Pallavaram</span>
                <a
                  href="#precision-reveal"
                  className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-brand-link hover:underline"
                >
                  <span>Preview laptop anatomy</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
