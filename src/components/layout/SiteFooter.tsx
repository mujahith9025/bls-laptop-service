import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BlsLogo } from "@/components/brand/BlsLogo";
import { Container } from "@/components/layout/Container";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-surface-footer pt-12 pb-24 text-[#B8C5D8] md:py-14">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-4">
            <BlsLogo variant="stacked" tone="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-[#B8C5D8]">
              {BUSINESS.identity.tagline}
            </p>
            <p className="text-xs leading-relaxed text-[#94A3B8]">
              Serving: {BUSINESS.location.surroundingAreas.join(" · ")}
            </p>
          </div>

          {/* Navigation + Services */}
          <div className="grid grid-cols-2 gap-6 md:col-span-4">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#35BDEB] uppercase">
                Navigation
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                <li>
                  <Link href="/" className="inline-flex min-h-[36px] items-center hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="inline-flex min-h-[36px] items-center hover:text-white"
                  >
                    All Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[36px] items-center hover:text-white"
                  >
                    About BLS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#how-it-works"
                    className="inline-flex min-h-[36px] items-center hover:text-white"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[36px] items-center hover:text-white"
                  >
                    Contact &amp; Visit
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold tracking-wider text-[#35BDEB] uppercase">
                Services
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                {BUSINESS.serviceCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={cat.routeHref}
                      className="inline-flex min-h-[36px] items-center hover:text-white"
                    >
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Contact + Workshop Address */}
          <div className="space-y-3 md:col-span-4">
            <div className="text-xs font-semibold tracking-wider text-[#35BDEB] uppercase">
              Workshop &amp; Contact
            </div>

            <p className="text-sm leading-relaxed text-[#B8C5D8]">
              {BUSINESS.location.fullAddress}
            </p>

            <div className="space-y-1.5 text-sm">
              <div>
                <a
                  href={getPhoneHref(false)}
                  className="inline-flex min-h-[36px] items-center gap-2 font-mono text-[#F5F7FA] tabular-nums hover:text-[#35BDEB]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#35BDEB]" aria-hidden="true" />
                  <span>{BUSINESS.contacts.primary.displayNumber} (Primary)</span>
                </a>
              </div>
              <div>
                <a
                  href={getPhoneHref(true)}
                  className="inline-flex min-h-[36px] items-center gap-2 font-mono text-[#B8C5D8] tabular-nums hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS.contacts.secondary.displayNumber} (Secondary)</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#10B981] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Primary</span>
              </a>
              <a
                href={buildWhatsAppUrl({}, true)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-[#B8C5D8] hover:text-[#10B981]"
              >
                <span>WhatsApp Secondary</span>
              </a>
              <a
                href={getMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#35BDEB] hover:underline"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>

            <div className="font-mono text-xs text-[#D6AD63]">
              Plus Code: {BUSINESS.location.plusCode}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#B8C5D8] sm:flex-row sm:items-center">
          <span>
            &copy; {currentYear} {BUSINESS.identity.name}. All rights reserved.
          </span>
          <span className="font-mono tabular-nums">
            {BUSINESS.operatingHours.map((h) => `${h.days}: ${h.hours}`).join(" · ")}
          </span>
        </div>
      </Container>
    </footer>
  );
}
