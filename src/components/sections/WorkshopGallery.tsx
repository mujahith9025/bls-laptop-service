import Image from "next/image";
import { getMapsDirectionsUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

export interface WorkshopPhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export const WORKSHOP_PHOTOS: readonly WorkshopPhotoItem[] = [
  {
    id: "storefront",
    src: "/images/workshop/storefront-exterior.jpg",
    alt: "BLS Laptop Service shopfront entrance at Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram",
    title: "Old Pallavaram Storefront",
    caption: "Plot No. 78, 3rd Main Road, Pallava Garden entrance",
    objectPosition: "object-center",
  },
  {
    id: "motherboard-bench",
    src: "/images/workshop/motherboard-heatpipe-bench.jpg",
    alt: "Laptop logic board with dual copper heatpipes and radial cooling fan on BLS ESD repair mat",
    title: "Logic Board & Thermal Bench",
    caption: "Laptop motherboard, copper heatpipe & blower maintenance",
    objectPosition: "object-center",
  },
  {
    id: "workshop-interior",
    src: "/images/workshop/workshop-interior.jpg",
    alt: "Interior of BLS Laptop Service showing service desk, laptop repair area, and desktop PC towers",
    title: "Workshop Interior & Towers",
    caption: "Service counter, test bench & desktop systems shelf",
    objectPosition: "object-center",
  },
  {
    id: "imac-bench",
    src: "/images/workshop/imac-disassembly-bench.jpg",
    alt: "Disassembled Apple iMac internal logic board and cooling assembly at BLS workshop",
    title: "Apple iMac & Desktop Care",
    caption: "Internal logic board, thermal assembly & power module check",
    objectPosition: "object-[50%_78%]",
  },
  {
    id: "mobile-bench",
    src: "/images/workshop/mobile-foldable-repair.jpg",
    alt: "Disassembled foldable smartphone hinge and housing parts on BLS mobile repair bench",
    title: "Smartphone & Hinge Repair",
    caption: "Disassembled foldable phone housing and hinge work",
    objectPosition: "object-center",
  },
];

interface WorkshopGalleryProps {
  variant?: "strip-3" | "grid-4";
  className?: string;
}

export function WorkshopGallery({ variant = "strip-3", className }: WorkshopGalleryProps) {
  const photos =
    variant === "strip-3"
      ? WORKSHOP_PHOTOS.slice(0, 3)
      : [WORKSHOP_PHOTOS[0], WORKSHOP_PHOTOS[1], WORKSHOP_PHOTOS[3], WORKSHOP_PHOTOS[4]];

  return (
    <div className={cn("mt-8", className)} data-testid="workshop-gallery">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs tracking-wider text-cyan-bright uppercase">
          Inside BLS Laptop Service · Real Workshop Photos
        </span>
        <a
          href={getMapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-ink-muted hover:text-cyan-bright hover:underline"
        >
          Source: Public Google Maps Listing →
        </a>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 gap-4",
          variant === "strip-3" ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {photos.map((photo) => (
          <figure
            key={photo.id}
            className="overflow-hidden rounded-xl border border-border-dark bg-obsidian"
          >
            <div className="relative aspect-[4/3] w-full bg-slate-deep">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  variant === "strip-3"
                    ? "(max-width: 640px) 100vw, 33vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                }
                className={cn("object-cover", photo.objectPosition ?? "object-center")}
              />
            </div>
            <figcaption className="border-t border-border-dark px-3.5 py-2.5">
              <div className="font-display text-sm font-semibold text-ink-light">
                {photo.title}
              </div>
              <div className="mt-0.5 text-xs text-ink-muted">{photo.caption}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
