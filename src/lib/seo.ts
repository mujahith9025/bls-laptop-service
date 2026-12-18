import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";

function normalizeOrigin(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  if (/localhost|127\.0\.0\.1/i.test(value) && process.env.NODE_ENV === "production") {
    return null;
  }
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, "");
}

/**
 * Returns the verified public origin configured via NEXT_PUBLIC_SITE_URL
 * (or hosting-provided origin variables), or null when unconfirmed so
 * production metadata never leaks localhost URLs.
 */
export function getConfiguredSiteUrl(): string | null {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    normalizeOrigin(process.env.VERCEL_URL) ??
    null
  );
}

/**
 * Used strictly in Next.js metadataBase: prefers configured production origin,
 * allowing localhost only during non-production development runs.
 */
export function getMetadataBase(): URL | undefined {
  const configured = getConfiguredSiteUrl();
  if (configured) return new URL(configured);
  if (process.env.NODE_ENV !== "production") {
    return new URL("http://localhost:3000");
  }
  return undefined;
}

interface RouteMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildRouteMetadata({
  title,
  description,
  path,
  keywords,
}: RouteMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const siteUrl = getConfiguredSiteUrl();
  const fullUrl = siteUrl ? `${siteUrl}${normalizedPath}` : undefined;

  return {
    title: title.includes(BUSINESS.identity.name) ? { absolute: title } : title,
    description,
    keywords,
    ...(fullUrl ? { alternates: { canonical: fullUrl } } : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.identity.name,
      title,
      description,
      ...(fullUrl ? { url: fullUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  const baseUrl = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: baseUrl ? `${baseUrl}${item.href}` : item.href,
    })),
  };
}

export function buildLocalBusinessJsonLd() {
  const baseUrl = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ComputerRepair",
    name: BUSINESS.identity.name,
    description: BUSINESS.identity.tagline,
    ...(baseUrl ? { url: baseUrl } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.location.addressLine1}, ${BUSINESS.location.addressLine2}`,
      addressLocality: "Old Pallavaram, Tambaram, Chennai",
      addressRegion: "TN",
      postalCode: "600117",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.location.coordinates.lat,
      longitude: BUSINESS.location.coordinates.lng,
    },
    telephone: BUSINESS.contacts.primary.e164,
    openingHours: ["Mo-Sa 10:00-21:00", "Su 10:30-21:00"],
    hasMap: BUSINESS.location.googleMapsUrl,
    areaServed: BUSINESS.location.surroundingAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  };
}
