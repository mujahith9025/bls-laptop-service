import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";

export function HomeFinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      data-testid="section-final-cta"
      className="bg-canvas-alt py-14 sm:py-20"
    >
      <Container>
        <div className="rounded-2xl border border-hairline bg-canvas px-6 py-10 text-center shadow-[var(--shadow-card)] sm:px-10 sm:py-14">
          <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
            BLS Laptop Service · Old Pallavaram
          </div>
          <h2
            id="final-cta-heading"
            className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Let’s get your technology back on track.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Message us directly on WhatsApp, call our Old Pallavaram workshop, or browse device
            services anytime.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ActionLink
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
              data-testid="final-whatsapp-cta"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </ActionLink>
            <ActionLink
              href={getPhoneHref(false)}
              variant="primary"
              size="lg"
              data-testid="final-call-cta"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS.contacts.primary.displayNumber}</span>
            </ActionLink>
            <Link
              href="/services"
              data-testid="final-services-cta"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-field-border bg-surface px-5 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-surface-recessed touch-manipulation"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4 text-brand-link" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
