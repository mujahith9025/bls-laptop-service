"use client";

import { useState } from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { getMapsDirectionsUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

interface WorkshopMapEmbedProps {
  tone?: "auto" | "dark";
}

export function WorkshopMapEmbed({ tone = "dark" }: WorkshopMapEmbedProps) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const { lat, lng } = BUSINESS.location.coordinates;
  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;
  const isAuto = tone === "auto";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border",
        isAuto ? "border-hairline bg-surface shadow-[var(--shadow-card)]" : "border-border-dark bg-obsidian",
      )}
      data-testid="workshop-map-card"
    >
      {mapLoaded ? (
        <div>
          <div className={cn("aspect-[16/10] w-full sm:aspect-[16/9]", isAuto ? "bg-surface-recessed" : "bg-slate-deep")}>
            <iframe
              title="BLS Laptop Service Old Pallavaram Location Map"
              src={embedSrc}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5",
              isAuto ? "border-hairline" : "border-border-dark",
            )}
          >
            <span className={cn("font-mono text-xs", isAuto ? "text-ink-muted-ui" : "text-ink-muted")}>
              {BUSINESS.location.addressLine1} · {BUSINESS.location.plusCode}
            </span>
            <button
              type="button"
              onClick={() => setMapLoaded(false)}
              className={cn(
                "min-h-[44px] rounded-md px-2 font-mono text-xs hover:underline cursor-pointer",
                isAuto ? "text-brand-link" : "text-cyan-bright",
              )}
            >
              Hide Map
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div>
            <div
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide",
                isAuto ? "text-brand-link" : "font-mono text-cyan-bright",
              )}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Shop Map</span>
            </div>
            <p className={cn("mt-1 text-sm leading-relaxed", isAuto ? "text-ink-secondary" : "text-ink-muted")}>
              Preview Pallava Garden street pin right here without leaving the page.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              data-testid="load-workshop-map-btn"
              className={cn(
                "inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer touch-manipulation",
                isAuto
                  ? "border-field-border bg-surface-recessed text-ink hover:border-brand-link"
                  : "border-cyan-bright/50 bg-cobalt/25 text-cyan-bright hover:bg-cobalt/40",
              )}
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Load Workshop Map</span>
            </button>
            <a
              href={getMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors",
                isAuto
                  ? "border-hairline bg-surface text-ink hover:border-field-border"
                  : "border-border-dark bg-slate-deep text-ink-light hover:border-cyan-bright/50",
              )}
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
