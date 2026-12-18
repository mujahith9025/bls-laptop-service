"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionButton, ActionLink } from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="flex min-h-screen items-center bg-canvas py-16 text-ink">
      <Container>
        <div className="mx-auto max-w-lg rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="font-mono text-xs text-brand-link uppercase">Studio Recovery</div>
          <h1 className="mt-2 font-display text-2xl font-bold text-ink">
            Something interrupted the view
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            You can retry loading this page, return home, or reach {BUSINESS.identity.name}{" "}
            directly right now.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ActionButton onClick={reset} variant="primary" size="md">
              Reload View
            </ActionButton>
            <ActionLink
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="md"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </ActionLink>
            <ActionLink href={getPhoneHref(false)} variant="secondary" size="md">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS.contacts.primary.displayNumber}</span>
            </ActionLink>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-field-border bg-canvas px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-recessed"
            >
              Home
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
