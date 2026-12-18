# Phase 6 — Technical SEO & Schema Audit Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Files Audited:** `src/app/layout.tsx`, `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/not-found.tsx`, all `9` route `page.tsx` files, `.env.example`.

---

## 1. Initial Finding & Fix Applied

- **Medium — Duplicate Brand Title Suffix (`| BLS Laptop Service | BLS Laptop Service`):**  
  `src/app/layout.tsx` configures `title.template: "%s | BLS Laptop Service"`, while all inner routes (`services`, `laptop-repair`, `desktop-repair`, `custom-pc-builds`, `mobile-repair`, `tablet-repair`, `about`, `contact`) passed strings ending in `"| BLS Laptop Service"` to `buildRouteMetadata()`. Playwright inspection caught Next.js appending `"| BLS Laptop Service"` twice on all 8 inner pages.  
  **Fix:** Updated `src/lib/seo.ts` (`buildRouteMetadata`) so titles already containing `"BLS Laptop Service"` pass `{ absolute: title }`.  
  **Retest:** `PHASE6_TITLE_DUPLICATES: []`; all `9` routes now have unique non-duplicated `<title>` and unique `<meta name="description">`.
- **High — Unbranded 404 Experience:** Added `src/app/not-found.tsx` with `robots: { index: false, follow: true }` returning clean HTTP `404` without polluting search index.
- **Low — Legacy OG Image Tagline:** Updated `src/app/opengraph-image.tsx` from `"THE PRECISION BENCH"` to `"THE MODERN PRECISION STUDIO"`.

---

## 2. Schema, Sitemap & Environment Alignment

- **Structured Data (`JSON-LD`):** Root layout emits `ComputerRepair` (`+919789860286`, `Plot No. 78`, coordinates, `openingHours`, `areaServed`). Inner routes emit accurate `BreadcrumbList` and service pages emit `Service`. Homepage emits `FAQPage`. Zero fake ratings/reviews or unverified pricing claims in schema.
- **`robots.txt` & `sitemap.xml`:** HTTP `200`, `Allow: /`, zero `localhost` strings leaked in production (`getConfiguredSiteUrl()` guards against localhost).
- **Domain Configuration Required Before Live Launch:** `NEXT_PUBLIC_SITE_URL` in `.env.example` remains intentionally blank until the owner supplies the confirmed production custom domain (or Vercel sets `VERCEL_PROJECT_PRODUCTION_URL` at deployment time), at which point canonical `<link>` and absolute `sitemap.xml` / OG URLs resolve automatically.
