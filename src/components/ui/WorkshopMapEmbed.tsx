"use client";

import { useState } from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { getMapsDirectionsUrl } from "@/lib/contact";

export function WorkshopMapEmbed() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const { lat, lng } = BUSINESS.location.coordinates;
  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

  return (
    <div
      className="overflow-hidden rounded-2xl border border-border-dark bg-obsidian"
      data-testid="workshop-map-card"
    >
      {mapLoaded ? (
        <div>
          <div className="aspect-[16/10] w-full bg-slate-deep sm:aspect-[16/9]">
            <iframe
              title="BLS Laptop Service Old Pallavaram Location Map"
              src={embedSrc}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-dark px-4 py-2.5">
            <span className="font-mono text-[11px] text-ink-muted">
              {BUSINESS.location.addressLine1} · {BUSINESS.location.plusCode}
            </span>
            <button
              type="button"
              onClick={() => setMapLoaded(false)}
              className="min-h-[36px] rounded-md px-2 font-mono text-[11px] text-cyan-bright hover:underline cursor-pointer"
            >
              Hide Map
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-bright uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>On-Demand Interactive Map</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Preview Pallava Garden street pin right here without leaving the page.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              data-testid="load-workshop-map-btn"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cyan-bright/50 bg-cobalt/25 px-3.5 py-2 text-xs font-semibold text-cyan-bright transition-colors hover:bg-cobalt/40 cursor-pointer touch-manipulation"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Load Workshop Map</span>
            </button>
            <a
              href={getMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-dark bg-slate-deep px-3 py-2 text-xs font-medium text-ink-light transition-colors hover:border-cyan-bright/50"
            >
              <span>Maps App</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
