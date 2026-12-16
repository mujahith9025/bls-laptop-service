import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick contact actions"
      data-testid="mobile-action-bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-dark bg-obsidian/95 px-3 py-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-1.5 sm:gap-2">
        <a
          href={getPhoneHref(false)}
          aria-label={`Call ${BUSINESS.contacts.primary.displayNumber}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-border-dark bg-slate-deep px-1.5 text-[11px] font-semibold text-ink-light transition-colors hover:border-cyan-bright sm:gap-1.5 sm:px-2.5 sm:text-xs"
        >
          <Phone className="h-3.5 w-3.5 shrink-0 text-cyan-bright" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-whatsapp bg-whatsapp px-1.5 text-[11px] font-semibold text-obsidian transition-opacity hover:brightness-105 sm:gap-1.5 sm:px-2.5 sm:text-xs"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={getMapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-border-dark bg-slate-deep px-1.5 text-[11px] font-semibold text-ink-light transition-colors hover:border-gold-precision/70 sm:gap-1.5 sm:px-2.5 sm:text-xs"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-precision" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
