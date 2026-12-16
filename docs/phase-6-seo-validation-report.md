# Phase 6 — SEO Validation Report

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. Lighthouse SEO Score Summary (Production Build)

Measured across all four primary audited routes on both Desktop and Mobile (`npx lighthouse` Pass 4 against `next start`):

| Route | Desktop SEO Score | Mobile SEO Score | Status |
|---|---:|---:|---|
| `/` (Homepage) | **100** | **100** | Pass |
| `/services` (Directory) | **100** | **100** | Pass |
| `/services/laptop-repair` | **100** | **100** | Pass |
| `/contact` | **100** | **100** | Pass |

*(Initial Pass 1 Lighthouse SEO scored `83` due to relative `canonical` and relative `Sitemap: /sitemap.xml` when `NEXT_PUBLIC_SITE_URL` was unset; resolved cleanly in `src/lib/seo.ts` and `src/app/robots.ts` so invalid relative canonical/sitemap directives are only emitted once a confirmed public origin is configured.)*

---

## 2. Metadata, Schema & Indexing Checks

- **Unique Titles & Descriptions:** Verified distinct per-route metadata across `/`, `/services`, `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`, `/about`, and `/contact`.
- **Canonical URLs & Open Graph (`src/lib/seo.ts`):** Uses `NEXT_PUBLIC_SITE_URL` (with `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` support and localhost rejection in `production`). Currently leaves `alternates.canonical` and `openGraph.url` unset until the real production domain is configured, preventing `localhost` leakage in canonical tags and JSON-LD.
- **Next.js `/opengraph-image` Note:** When `NEXT_PUBLIC_SITE_URL` is unset at build time, Next.js emits a build warning (`metadataBase property in metadata export is not set... using "http://localhost:3000"`) specifically for resolving `/opengraph-image`. Supplying `NEXT_PUBLIC_SITE_URL=https://<domain>` in production build env resolves this automatically.
- **JSON-LD Structured Data:**
  - `ComputerRepair` (`src/app/layout.tsx`) — verified name, Plot No. 78 address, coordinates, `+919789860286`, hours (`Mo-Sa 10:00-21:00`, `Su 10:30-21:00`), `hasMap`, and Chennai `areaServed`. Zero invented ratings markup or prices.
  - `FAQPage` (`src/app/page.tsx`), `Service` (`ServiceCategoryView.tsx`), and `BreadcrumbList` across subpages match visible DOM content identically.
- **Playwright Verified Link & Schema Cleanliness:** `tests/phase6-crossbrowser.spec.ts` confirmed HTTP `200` on all 9 routes + `/sitemap.xml` + `/robots.txt` (`Allow: /`), and zero `localhost:3000` occurrences in rendered JSON-LD scripts, links, or visible page content.
- **Live Schema Validator Note:** Google Rich Results Test requires a publicly deployed HTTPS URL and remains pending until production deployment.
