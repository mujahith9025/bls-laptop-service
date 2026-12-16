# Phase 5 — Baseline Audit

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`  
**Audit Date:** 2026-12-14

---

## 1. Existing Foundation Verified (Phases 1–4)

### A. Framework, Toolchain & Dependencies (`package.json`)
- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `reactStrictMode: true`, `transpilePackages: ["three"]`)
- **UI Stack:** React `19.3.1`, TypeScript `^5.8.0`, Tailwind CSS v4 (`^4.3.5` + `@tailwindcss/postcss`), `lucide-react` `^1.91.0`
- **3D & Motion Stack:** `three` `^0.187.0`, `@react-three/fiber` `^9.8.2`, `@react-three/drei` `^10.7.9`, `gsap` `^3.15.1`, `@gsap/react` `^2.1.2`, `lenis` `^1.3.30`
- **Test Framework:** `@playwright/test` `^1.66.0` (2 active specs: `tests/smoke.spec.ts`, `tests/responsive.spec.ts`)
- **Baseline Checks (Verified pre-Phase 5):** `npm run typecheck`, `npm run lint`, `npm run build`, and `7/7` Playwright tests pass with `0` errors.

### B. Existing Routes & App Files (`src/app/`)
- `/` (`src/app/page.tsx`) — Renders `SiteHeader`, `LaptopExperience`, one compact Alabaster contact/services preview band, and `SiteFooter`.
- `/icon.svg` (`src/app/icon.svg`) — Royal Cobalt rounded tile + BLS geometric monogram.
- Global layout (`src/app/layout.tsx`) — Configures `Space_Grotesk`, `Plus_Jakarta_Sans`, `JetBrains_Mono`, base metadata, `ComputerRepair` JSON-LD, and skip link.
- Error & loading states (`src/app/error.tsx`, `src/app/loading.tsx`).
- Design system CSS (`src/app/globals.css`) — Implements Layer 1 Primitive, Layer 2 Semantic, and Layer 3 Component CSS tokens mapped via Tailwind v4 `@theme inline`, keyboard focus-visible rings, and `prefers-reduced-motion` safeguards.

### C. Existing 3D Laptop & Motion Architecture (`src/components/three/`, `src/components/motion/`, `src/hooks/`)
Preserved intact for Phase 5:
- Single dynamic-imported `<LaptopScene />` (`ssr: false`) using procedural geometry and `CanvasTexture`s (`<= 512px`), `0` `.glb`/`.hdr` network assets.
- Demand-based rendering (`frameloop={isVisible ? "demand" : "never"}` + `IntersectionObserver`), `preserveDrawingBuffer: true`, `ContactShadows frames={1}`, desktop DPR `[1, 1.75]`, mobile DPR `[1, 1.35]`, and instanced keycaps/SMDs/VRM inductors/fins.
- Central camera choreography (`LaptopCameraController.tsx`, 5 presets), reversible deterministic explode state (`LaptopExplodedView.ts`), `useLaptopInteraction.ts` priority controller, `LaptopScrollTimeline.tsx` (GSAP ScrollTrigger + desktop-only `Lenis`), accessible `ComponentSelector` + `InspectionPanel`, `useReducedMotion`, and `LaptopFallback` WebGL fallback.

### D. Existing Brand & Business Data (`src/components/brand/`, `src/data/`, `src/lib/`)
- `BlsLogo.tsx` & `BlsMark.tsx`: Pure SVG brand mark variants (`horizontal`, `stacked`, `compact`, `icon`, `dark`, `light`, `mono`).
- `src/data/business.ts`: Single source of truth holding primary/secondary phones (`+91 97898 60286`, `+91 84281 86305`), Pallava Garden address, Plus Code (`X54C+4G Tambaram, Tamil Nadu`), Google Maps coordinates/URL, operating hours, verified Maps snapshot (`4.9 ★`, `84` reviews, `2026-12-13`), 5 service categories, 8 anatomy modules, and neutral 4-step workflow.
- `src/lib/contact.ts`: Dynamic `tel:`, Google Maps, and encoded `wa.me` link builder.

---

## 2. Phase 4 Performance & Integrity Gate

All Phase 4 deliverables and tests pass after final fixes:
- Static chunks total `1,841.6 KB` uncompressed (with the 3D scene dynamically code-split at `1,017.4 KB` and CSS at `52.7 KB`).
- Camera presets, reversible exploded animation, 8-module inspection tabs, and GSAP 6-scene scroll sync work across `390×844`, `768×1024`, `1280×800`, and `1440×900`.
- **No Phase 4 rebuild required.**

---

## 3. Gaps Identified for Phase 5 Implementation

1. **Missing Multi-Route Structure & Deep Service Content:**
   - Currently only `/` exists. Dedicated SSR routes `/services`, `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`, `/about`, and `/contact` do not exist yet.
2. **Incomplete Homepage Sections (Only 3D Bench + Compact Banner Currently Present):**
   - Missing dedicated homepage Service Showcase (5 distinct categories), Why BLS section, How Service Enquiry Works section, Location & Operating Hours section, Verified Review Snapshot card, FAQ Accordion, Final Conversion CTA, and sticky mobile bottom action bar.
3. **Interactive Client-Side Triage & WhatsApp Enquiry Builder:**
   - `BUSINESS.serviceCategories[*].triageSymptoms` exists in `src/data/business.ts`, but no interactive multi-device Triage / Enquiry Builder UI exists yet on `/` or `/contact`.
4. **Navigation Active States & Multi-Page Links:**
   - `SiteHeader` and `SiteFooter` use homepage hash links only (`#anatomy`, `#services`, `#triage`, `#visit`) and lack `usePathname()` active indicators, mobile service sublinks, dynamic footer copyright year, and full service links.
5. **Technical & Local SEO Coverage:**
   - Missing `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, per-page metadata/canonical helpers, `Service` / `BreadcrumbList` / `FAQPage` JSON-LD, and environment-safe base URL handling (`NEXT_PUBLIC_SITE_URL` / dev fallback without inventing an unconfirmed production domain).
6. **Documentation Notes:**
   - `docs/content-truth-schema.md` does not exist by that filename; Phase 2 codified the schema in `docs/business-data-schema.md` (`src/data/business.ts`).
   - CodeRabbit CLI remains signed out cleanly (`coderabbit auth status`).
