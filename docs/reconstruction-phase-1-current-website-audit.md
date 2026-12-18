# Phase 1 — Current Website Audit (`https://bls-laptop-service.vercel.app/`)

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 1 — Brand Strategy & Experience Architecture (Documentation Only)  
> **Workspace Audited:** `d:\My Project\bls-laptop-service`  
> **Live URL Audited:** `https://bls-laptop-service.vercel.app/` (Desktop `1440×900` & Mobile `390×844`)

---

## 1. Executive Summary of Existing System

The current website on `main` (commit `93f22be`, deployed on Vercel region `bom1` under HTTP `200`) is technically solid, accessible, SEO-configured, and fast after removing its earlier heavy Three.js/GSAP bundle. However, its visual personality, theme polarity, and page density remain anchored to the earlier dark-first technical blueprint (`#060911` Obsidian default), producing a `~7,776 px` desktop scroll height (`~14,416 px` / ~17 mobile viewports) with multiple overlapping interactive tools that feel more like a hardware engineer's console than a calm, approachable consumer service studio.

---

## 2. Observed Technical Architecture & Repository State

### 2.1 Framework, Dependencies & Hosting (`package.json`, `next.config.ts`, `vercel.json`)
- **Framework & Runtime:** Next.js `16.5.1` (App Router, Turbopack), React `19.3.1`, TypeScript `5.8.0`, Tailwind CSS `4.3.5` (`@tailwindcss/postcss`), `lucide-react` `1.91.0`, `@vercel/analytics` `^2.0.1`, `@vercel/speed-insights` `^2.1.1`.
- **Important Codebase Fact (Current vs Historical Docs):** Earlier Phases 3–6 documentation (`DESIGN.md`, `phase-4-performance-report.md`, `phase-6-performance-report.md`) described Three.js (`@react-three/fiber`, `@react-three/drei`), GSAP, `ScrollTrigger`, and `Lenis`. On the current `main` branch (`package.json` & `src/`), those WebGL/animation packages have already been removed and replaced by lightweight interactive SVG components (`PrecisionWorkbenchHero.tsx`, `HardwareLayerBench.tsx`) with zero `<canvas>` elements currently mounted.
- **Routing (`15` built paths):** `/`, `/services`, `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`, `/about`, `/contact`, plus `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`, and `/_not-found`.
- **Security & Performance Configuration (`next.config.ts`, `vercel.json`):** `poweredByHeader: false`, strict `Content-Security-Policy` (allowing `https://maps.google.com`, `https://wa.me`, and Vercel scripts), HSTS, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `bom1` Mumbai edge region, immutable `icon.svg` cache headers.
- **Automated Verification (`tests/`):** `@playwright/test` `1.66.0` with `12 / 12` Chromium end-to-end checks passing locally (`tests/smoke.spec.ts`, `tests/responsive.spec.ts`, `tests/phase5.spec.ts`, `tests/phase6-crossbrowser.spec.ts`), plus `npm run typecheck` and `npm run lint`. (Firefox & WebKit Playwright binaries are not runnable on the local Windows environment.)

### 2.2 Centralized Data & Utility Layer (`src/data/`, `src/lib/`)
- `src/data/business.ts`: Single source of truth for primary & secondary phone/WhatsApp (`+91 97898 60286` primary, `+91 84281 86305` secondary), Plot No. 78 Old Pallavaram address, Plus Code `X54C+4G`, Mon–Sun operating hours, dated Google Maps `4.9 / 5 (84)` snapshot (`2026-12-13`), 5 service categories, 8 laptop anatomy modules (`MOD-01`–`MOD-08`), and editable neutral workshop steps/terms.
- `src/data/services-detail.ts`: Dedicated copy, checklists, and focus cards for all 5 service pages.
- `src/data/faq.ts`: 5 concise customer FAQs aligned to homepage `FAQPage` JSON-LD.
- `src/lib/contact.ts`, `src/lib/seo.ts`: Safe client-side WhatsApp URL encoding (`https://wa.me/...`), `tel:` helpers, Google Maps URL helper, `LocalBusiness` (`ComputerRepair`), `Service`, `FAQPage`, and `BreadcrumbList` JSON-LD generators with environment-safe `NEXT_PUBLIC_SITE_URL` / `VERCEL_PROJECT_PRODUCTION_URL` handling.

### 2.3 Existing Authentic Workshop Assets (`public/images/workshop/`)
Five verified photographs fetched from the public Google Maps listing (`WorkshopGallery.tsx`):
1. `storefront-exterior.jpg` — Pallava Garden storefront entrance
2. `motherboard-heatpipe-bench.jpg` — Logic board & dual copper heatpipe bench
3. `workshop-interior.jpg` — Service desk & desktop towers *(observed defect: camera date stamp `2022.12.10 14:05` in bottom-right corner)*
4. `imac-disassembly-bench.jpg` — Internal Apple iMac bench
5. `mobile-foldable-repair.jpg` — Disassembled foldable smartphone hinge & frame

---

## 3. Live Website Observation (`https://bls-laptop-service.vercel.app/`)

### 3.1 Desktop (`1440×900`) Findings
- **HTTP & Structural Health:** HTTP `200`, `0` horizontal overflow (`main` `1424.8 px`), sticky `72.8 px` header, `~7,193 px` `<main>` height (`~7,776 px` total).
- **Theme Behavior:** Opens in **Dark Obsidian (`#060911`)** with alternating light alabaster sections (`#F4F6FA` / `#FFFFFF`), contradicting the new requirement that **Light Mode be the default**.
- **Header Tablet Compression:** At ~`942–960 px`, the header subtitle hides and the `WhatsApp` button collapses to icon-only without visible text label.
- **Interactive Features Verified Live:**
  - 5-tab Hero device preview card switches cleanly across Laptop, Desktop, Custom PC, Mobile, and Tablet.
  - `Laptop Checkup Guide` (4 exploded layers + 8 selectable subsystems) updates right-hand details cleanly (`Motherboard` → `Display Panel`).
  - `Quick safety tips before you visit` (5 symptom tabs) updates checklists and CTA text dynamically.
  - `Quick Enquiry` form builds live WhatsApp message preview cleanly with validation and `Copy Summary`.
  - `On-Demand Interactive Map` loads Google Maps iframe only on click; 3-photo workshop strip renders cleanly (`~395.7×296.8 px` each).
  - FAQ accordion toggles `aria-expanded` properly.

### 3.2 Mobile (`390×844`) Findings
- **Above-the-Fold Clarity:** Header (`64.8 px`), H1 (`"Fast, honest care for your laptop, PC & phone."`), subtitle, full-width `WhatsApp Us` (`48.1 px`) + `Quick Enquiry` (`48.1 px`), and fixed bottom bar (`Call` / `WhatsApp` / `Directions`, `44 px` height) sit comfortably without horizontal overflow (`375.2 px` content width).
- **Scroll Length Friction:** Mobile page reaches `~14,416 px` (~17.1 screen heights), making casual browsing exhausting.
- **Minor Touch Target Friction Observed:** Hero device tabs (`40 px` tall) and inline phone/location text links in hero metadata row (`16 px` link height) fall below the `44 px` ergonomic target.
- **Visual Consistency Friction in Workshop Photos:** Bright poster clutter in `storefront-exterior.jpg` and the corner camera timestamp (`2022.12.10`) in `workshop-interior.jpg` clash with refined dark/clean UI framing.

---

## 4. Strengths, Weaknesses & Keep / Rebuild / Remove Matrix

### Strengths Worth Preserving
1. **Truthful Business Foundation:** Verified dual Voice/WhatsApp numbers, Pallava Garden address, Plus Code `X54C+4G`, Mon–Sun hours, dated `4.9 / 5 (84)` attribution, and zero fabricated claims.
2. **Client-Side Privacy-First Conversion:** Instant formatted WhatsApp builder (`wa.me`), `tel:` dialing, copy buttons, on-demand map loading, and sticky mobile action dock (`Call / WhatsApp / Directions`).
3. **URL & SEO Continuity:** 9 well-structured App Router routes, rich structured data (`ComputerRepair`, `Service`, `FAQPage`, `BreadcrumbList`), dynamic sitemap/robots, and Vercel `bom1` + strict CSP security headers.
4. **Zero-Cost Domain & Performance Discipline:** Fast static pre-rendering, accessible ARIA patterns (`FaqAccordion`, keyboard tablists), and Playwright verification suite.

### Weaknesses to Solve in the Reconstruction
1. **Dark-First Default Theme:** Feels overly technical/nocturnal for everyday Chennai walk-in customers (`10 AM–9 PM` retail shop), whereas warm **Light Mode** feels trustworthy, clean, transparent, and consumer-first.
2. **Visual & Functional Section Overlap (Scroll Bloat):** Homepage currently stacks 5 hero preview tabs + 5 Bento service cards + 4-layer CAD diagram + 8-part anatomy inspector + 5 safe-care issue tabs + why-BLS bullets + 5-tab enquiry form + 3 workflow steps + trust grid + location/map/photos + 5 FAQs + CTA banner (`~14.4k px` mobile!). Too many interactive widgets compete for attention.
3. **Service Subpage Uniformity:** All 5 `/services/*` routes share one rigid layout rather than reflecting distinct customer mindsets (e.g., urgent broken laptop vs custom gaming/editing PC build vs phone screen).
4. **Absence of Real Studio Theme Switching:** Only dark sections on top of light sections exist today—there is no coherent user-controlled Light/Dark theme system.
5. **Lack of True Hero Studio Hardware Presence:** After removing the earlier Three.js model, the hero diagram became a small minimal wireframe box rather than an iconic, tactile, studio-grade signature reveal.

### Strategic Action Table: Preserve / Simplify / Rebuild / Remove

| Existing Asset or Feature | Recommendation | Reason & Target Destination |
|---|---|---|
| `src/data/business.ts`, `src/lib/contact.ts`, `src/lib/seo.ts`, `vercel.json`, `next.config.ts` | **PRESERVE** | Verified business data, SEO schemas, security headers, and Vercel config are production-tested. |
| 9 public URL paths (`/`, `/services`, 5 `/services/*`, `/about`, `/contact`) | **PRESERVE** | Avoids broken bookmarks and protects existing search index continuity. |
| `BlsLogo` / `BlsMark` SVG emblem (`BLS` monogram + 4 devices + Cobalt/Cyan/Gold DNA) | **REFINE** | Retain recognizable mark; adapt spacing, container plate rules, and crisp light/dark surface contrast. |
| Dual-channel `EnquiryBuilder` (`WhatsApp` formatter + preview + copy) | **SIMPLIFY & REDESIGN** | Keep browser-only privacy & instant WhatsApp URL builder; streamline labels and integrate smoothly inside Section 04 / `/contact`. |
| Sticky `MobileActionBar` (`Call / WhatsApp / Directions`) & On-Demand `WorkshopMapEmbed` | **PRESERVE & RESTYLE** | High-value local conversion tools; adapt cleanly to Light Mode default + Dark Mode toggle. |
| Split overlapping widgets on `/` (`PrecisionWorkbenchHero` 5 tabs + `HardwareLayerBench` + `SafeCareGuide` 5 tabs + `ServiceDiagram`) | **REMOVE / CONSOLIDATE** | Replace fragmented SVG boxes with **ONE** signature 3D experience (*The Precision Reveal*) cleanly paired with clear Light-mode UI. |
| Dark-only `#060911` `color-scheme` & `globals.css` token defaults | **REBUILD** | Re-architect around Light Mode Default (`#F5F3EE` / `#FFFFFF` / `#182235` / `#2458D3`) plus first-class Dark Mode (`#101827` / `#162238`). |
| `WorkshopGallery` photos | **KEEP SELECTIVELY / REFRESH** | Retain crisp hardware closeups (`motherboard-heatpipe-bench.jpg`, `imac-disassembly-bench.jpg`, `mobile-foldable-repair.jpg`); request un-timestamped / clean studio storefront shots from owner. |
| Subpage layout (`ServiceCategoryView.tsx`, `about/page.tsx`) | **REBUILD** | Give `/about`, `/services`, and Custom PCs editorial distinction, light-mode calm whitespace, and zero repetitive card stacks. |
