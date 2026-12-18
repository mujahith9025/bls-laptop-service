import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

interface InnerFinalCTAProps {
  title?: string;
  description?: string;
  whatsappCategory?: string;
  whatsappIssue?: string;
}

export function InnerFinalCTA({
  title = "Have a device you’d like us to check?",
  description = "Message us on WhatsApp, call our Old Pallavaram workshop, or drop by 7 days a week.",
  whatsappCategory,
  whatsappIssue,
}: InnerFinalCTAProps) {
  const whatsappUrl = buildWhatsAppUrl(
    whatsappCategory ? { deviceCategory: whatsappCategory, issueSummary: whatsappIssue } : {},
  );

  return (
    <section
      aria-labelledby="inner-cta-heading"
      className="bg-canvas-alt py-12 sm:py-16"
    >
      <Container>
        <div className="rounded-2xl border border-hairline bg-canvas px-6 py-10 text-center shadow-[var(--shadow-card)] sm:px-10">
          <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
            BLS Laptop Service · Old Pallavaram
          </div>
          <h2
            id="inner-cta-heading"
            className="mx-auto mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {description}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ActionLink
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </ActionLink>
            <ActionLink href={getPhoneHref(false)} variant="primary" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS.contacts.primary.displayNumber}</span>
            </ActionLink>
            <Link
              href={getMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-field-border bg-surface px-5 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-surface-recessed"
            >
              Open Directions
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
