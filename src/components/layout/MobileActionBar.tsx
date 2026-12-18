import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getMapsDirectionsUrl, getPhoneHref } from "@/lib/contact";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick contact actions"
      data-testid="mobile-action-bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface-nav px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-1.5 sm:gap-2">
        <a
          href={getPhoneHref(false)}
          aria-label={`Call ${BUSINESS.contacts.primary.displayNumber}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-hairline bg-surface px-1.5 text-xs font-semibold text-ink transition-colors hover:border-field-border sm:gap-1.5 sm:px-2.5"
        >
          <Phone className="h-3.5 w-3.5 shrink-0 text-brand-link" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-whatsapp-fill px-1.5 text-xs font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover sm:gap-1.5 sm:px-2.5"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={getMapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-hairline bg-surface px-1.5 text-xs font-semibold text-ink transition-colors hover:border-field-border sm:gap-1.5 sm:px-2.5"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-text" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
