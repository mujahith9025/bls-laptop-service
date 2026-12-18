import Image from "next/image";
import { ExternalLink, MapPin } from "lucide-react";
import { getMapsDirectionsUrl } from "@/lib/contact";

const VERIFIED_HOME_PHOTOS = [
  {
    id: "motherboard-bench",
    src: "/images/workshop/motherboard-heatpipe-bench.jpg",
    alt: "Laptop logic board with dual copper heatpipes and radial cooling fan on BLS workshop mat",
    title: "Logic Board & Thermal Bench",
    caption: "Motherboard diagnostics, copper heatpipes, and blower cleaning",
    imageClass: "object-cover object-center",
  },
  {
    id: "imac-bench",
    src: "/images/workshop/imac-disassembly-bench.jpg",
    alt: "Disassembled Apple iMac internal logic board and thermal module on BLS bench",
    title: "Apple iMac & Desktop Bench",
    caption: "All-in-one desktop internal inspection, cooling & power checks",
    // Focus gently centered to exclude top stand margin & bottom-right timestamp stamp cleanly
    imageClass: "object-cover object-[50%_54%] scale-[1.15]",
  },
  {
    id: "mobile-bench",
    src: "/images/workshop/mobile-foldable-repair.jpg",
    alt: "Opened foldable smartphone chassis and hinge components at BLS mobile bench",
    title: "Mobile & Foldable Hinge Care",
    caption: "Precision disassembly for smartphone screens, batteries & hinges",
    // Gentle scale crops corner camera date stamp cleanly while keeping full phone assembly crisp
    imageClass: "object-cover object-center scale-[1.08]",
  },
] as const;

export function WorkshopGallery() {
  return (
    <div className="mt-14 border-t border-hairline pt-12" data-testid="workshop-gallery">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-xs font-semibold tracking-wider text-brand-link uppercase">
            Real Hardware Work
          </div>
          <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
            Inside BLS Laptop Service
          </h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Genuine bench photography from our Old Pallavaram workshop listing—zero stock images.
          </p>
        </div>

        <a
          href={getMapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-link hover:underline"
        >
          <span>View Photos on Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VERIFIED_HOME_PHOTOS.map((photo) => (
          <figure
            key={photo.id}
            className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-card)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-recessed">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={photo.imageClass}
              />
            </div>
            <figcaption className="border-t border-hairline p-4">
              <div className="font-display text-base font-semibold text-ink">
                {photo.title}
              </div>
              <div className="mt-1 text-sm text-ink-secondary">{photo.caption}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Honest Pending Storefront / Wide Studio Photo Placeholder Notice */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface-recessed/70 px-4 py-3 text-xs text-ink-muted-ui">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
          <span>
            Additional bright wide interior &amp; Pallava Garden storefront photos will be added once updated un-watermarked owner photos are provided.
          </span>
        </span>
      </div>
    </div>
  );
}
