import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BlsLogo } from "@/components/brand/BlsLogo";
import { Container } from "@/components/layout/Container";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-obsidian pt-12 pb-24 text-ink-muted md:py-14">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-4">
            <BlsLogo variant="stacked" tone="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {BUSINESS.identity.tagline}
            </p>
            <p className="font-mono text-[11px] text-ink-muted">
              Serving: {BUSINESS.location.surroundingAreas.join(" · ")}
            </p>
          </div>

          {/* Navigation + Services */}
          <div className="grid grid-cols-2 gap-6 md:col-span-4">
            <div>
              <div className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
                Navigation
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/" className="hover:text-ink-light">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-ink-light">
                    All Services
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-ink-light">
                    About BLS
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-ink-light">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ink-light">
                    Contact &amp; Visit
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
                Services
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {BUSINESS.serviceCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link href={cat.routeHref} className="hover:text-ink-light">
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Contact + Workshop Address */}
          <div className="space-y-3 md:col-span-4">
            <div className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
              Workshop &amp; Contact
            </div>

            <p className="text-sm leading-relaxed text-ink-muted">
              {BUSINESS.location.fullAddress}
            </p>

            <div className="space-y-1.5 text-sm">
              <div>
                <a
                  href={getPhoneHref(false)}
                  className="inline-flex items-center gap-2 font-mono text-ink-light tabular-nums hover:text-cyan-bright"
                >
                  <Phone className="h-3.5 w-3.5 text-cyan-bright" aria-hidden="true" />
                  <span>{BUSINESS.contacts.primary.displayNumber} (Primary)</span>
                </a>
              </div>
              <div>
                <a
                  href={getPhoneHref(true)}
                  className="inline-flex items-center gap-2 font-mono text-ink-muted tabular-nums hover:text-ink-light"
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
                className="inline-flex items-center gap-1.5 font-medium text-whatsapp hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Primary</span>
              </a>
              <a
                href={buildWhatsAppUrl({}, true)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink-muted hover:text-whatsapp"
              >
                <span>WhatsApp Secondary</span>
              </a>
              <a
                href={getMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-cyan-bright hover:underline"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>

            <div className="font-mono text-xs text-gold-precision">
              Plus Code: {BUSINESS.location.plusCode}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-border-dark pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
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
