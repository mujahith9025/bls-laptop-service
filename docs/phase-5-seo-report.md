# Phase 5 — Local & Technical SEO Report

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. On-Page & Metadata Architecture (`src/lib/seo.ts`, `src/app/layout.tsx`)

- **Metadata Helper (`buildRouteMetadata`):** Sets unique per-page `<title>`, `<meta name="description">`, relative canonical (`alternates.canonical`), Open Graph (`en_IN` locale, `website`), and Twitter card metadata across all 9 routes.
- **Environment-Safe Base Origin (`getSiteUrl`):** Reads `NEXT_PUBLIC_SITE_URL` when supplied and defaults cleanly to `http://localhost:3000` in development builds — avoiding fabricated production domain names before deployment.
- **Local Geographic Targeting:** Naturally integrates Old Pallavaram, Pallavaram, Pallava Garden, Tambaram, and Chennai (`600117`) phrasing across laptop, desktop, custom PC, mobile, tablet, about, and contact metadata without keyword stuffing.
- **Social Card Generation (`src/app/opengraph-image.tsx`):** Server-generated `1200 × 630` PNG social card matching BLS Precision Cobalt, Electric Cyan, and Precision Gold identity plus verified Plot No. 78 location and `+91 97898 60286` contact.

---

## 2. Structured Data (JSON-LD)

Every structured-data block contains **strictly verified factual values** from `src/data/business.ts` and `src/data/faq.ts` (zero invented price ranges, ratings markup claims, unconfirmed turnaround times, or fake review text):

- **Sitewide (`src/app/layout.tsx` -> `buildLocalBusinessJsonLd`):** `ComputerRepair` schema with `PostalAddress` (Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, TN `600117`), `GeoCoordinates` (`12.9553337, 80.1713548`), `telephone` (`+919789860286`), verified `openingHours` (`Mo-Sa 10:00-21:00`, `Su 10:30-21:00`), `hasMap`, and `areaServed` Chennai localities.
- **Homepage (`src/app/page.tsx`):** `FAQPage` JSON-LD matching visible FAQ accordion entries in `src/data/faq.ts`.
- **Service Routes (`src/components/sections/ServiceCategoryView.tsx`):** `Service` schema (`serviceType`, verified `ComputerRepair` provider, `areaServed`, and factual description) plus `BreadcrumbList`.
- **Directory, About & Contact Routes:** `BreadcrumbList` matching each page's visible `<Breadcrumb />` navigation.

---

## 3. Technical SEO Endpoints

- **`src/app/sitemap.ts` (`/sitemap.xml`):** Verified HTTP `200`, dynamically lists all 9 SSR routes (`/`, `/services`, 5 service category URLs, `/about`, `/contact`).
- **`src/app/robots.ts` (`/robots.txt`):** Verified HTTP `200`, permits indexing of `/` (`Allow: /`), disallows internal framework routes (`/api/`, `/_next/`), and declares `Sitemap`.
- **Visual Assets & Alt Text:** Custom `<svg>` schematics (`ServiceDiagram.tsx`) expose descriptive `role="img"` + `aria-label` attributes; zero unrelated stock photography or zero-dimension external image assets causing CLS.
