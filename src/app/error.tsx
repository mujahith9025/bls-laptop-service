"use client";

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
    <main className="flex min-h-screen items-center bg-obsidian py-16 text-ink-light">
      <Container>
        <div className="max-w-lg rounded-2xl border border-border-dark bg-slate-deep p-6">
          <h1 className="font-display text-2xl font-bold text-ink-light">
            Something interrupted the view
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            You can retry loading the studio or reach {BUSINESS.identity.name} directly right now.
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
          </div>
        </div>
      </Container>
    </main>
  );
}
