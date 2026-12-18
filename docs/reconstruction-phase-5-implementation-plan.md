# Phase 5 — Inner Pages Reconstruction & Signature 3D Upgrade Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 5 — Inner Pages (`/services`, 5 `/services/*`, `/about`, `/contact`) & Signature 3D *Precision Reveal*  
> **Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. Pre-Implementation Repository State

- **Completed Foundations:**
  - **Phase 3:** Three-layer CSS token engine (`globals.css`), blocking no-FOUC Light-default initializer (`layout.tsx`), `ThemeProvider` / `ThemeToggle`, `BlsLogo` / `BlsMark`, responsive `SiteHeader` & symmetrical mobile drawer, `SiteFooter`, `MobileActionBar`, `Button`, `SectionHeading`, and `FormPrimitives`.
  - **Phase 4:** Reconstructed 7-section Homepage (`/`) inside `src/components/home/`, achieving `798.3 KB` total static `.next/static/chunks` (`74.2 KB` CSS), `0` WebGL canvases, and `16 / 16` Chromium Playwright checks passing.
- **Legacy Inner Routes Requiring Reconstruction:**
  All 8 inner routes (`/services`, `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`, `/about`, `/contact`) currently still import dark-only legacy modules (`ServiceCategoryView.tsx`, `CustomPcConfigurator.tsx`, `EnquiryBuilder.tsx`, inline hardcoded `#060911` `bg-obsidian`/`bg-slate-deep` classes) and reuse a uniform layout across the 5 service detail pages.

---

## 2. Minimal 3D Dependency Strategy (`three` Only)

- **Audit Result:** Current `package.json` contains **zero** 3D packages (`react` `19.3.1`, `next` `16.5.1`).
- **Selected Minimal Stack:** Install **`three`** (`0.187.0`) and dev type definitions **`@types/three`** (`0.187.0`) ONLY — intentionally omitting React reconciler wrappers (`@react-three/fiber`, `@react-three/drei`) to avoid React 19 peer dependency conflicts, minimize bundle bloat, keep imperative `render()`-on-demand frame control (`0` background loops), and enable clean WebGL context loss/disposal handling.
- **Strict Performance Guardrails:**
  - Zero `three` imports on SSR or any inner route (`/services/*`, `/about`, `/contact`).
  - Dynamic chunk (`next/dynamic(..., { ssr: false })` + `import("three")`) triggered on `/` **only** when `#precision-reveal` enters/approaches the viewport (`IntersectionObserver`, `rootMargin: "180px"`) on desktop/tablet (`>= 768px`) OR via explicit button tap (*"Enable Interactive 3D"*) on mobile (`< 768px`), ensuring initial FCP/LCP & mobile TBT remain unblocked.
  - WebGL failures, `webglcontextlost`, and `prefers-reduced-motion: reduce` automatically display the accessible 5-zone non-3D **Precision Reveal** cutaway fallback cleanly.

---

## 3. Shared Component Reuse & New Inner-Page Modules

### Reused Phase 3/4 Components
- `SiteHeader`, `SiteFooter`, `MobileActionBar`, `Container`, `ActionButton`, `ActionLink`, `Breadcrumb`, `SectionHeading`, `TechnicalLabel`, `FaqAccordion`, `CopyButton`, `WorkshopMapEmbed`, `WorkshopStatusBadge`, `ServiceDiagram`, `FormPrimitives`, `ThemeProvider`.

### New Inner-Page Architectural Components (`src/components/inner/`)
- `ServicePageHeader.tsx` — Theme-adaptive Light-Default editorial hero supporting differentiated visual right slots, breadcrumbs, primary WhatsApp & secondary Contact/Enquiry actions.
- `RelatedServicesGrid.tsx` — Cross-route service links tailored cleanly for both Light and Dark themes.
- `CustomPcConfigurator.tsx` (rebuilt inside `src/components/inner/CustomPcStudio.tsx`) — Theme-adaptive Light/Dark interactive PC workload configurator using semantic tokens.
- `ContactEnquiryForm.tsx` (`src/components/inner/ContactEnquiryForm.tsx`) — Accessible Phase 3 `FormPrimitives` client-side WhatsApp form (`Name`, `Phone`, `Device Category`, `Requirement`, `Issue Description`, optional notes, clear validation, zero fake server submission claims).

---

## 4. Route-by-Route Reconstruction Plan (All 8 URLs Distinct & Light-First)

| Route | Unique Layout Identity & Key Sections | Grounded Business Assets |
|---|---|---|
| `/services` | *"Technology care, built around your needs."* Asymmetric discovery hub (Laptop spotlight + Desktop/Custom PC row + Mobile/Tablet row), Quick Issue Matcher, 4-step consultation process, FAQ & CTA. | Verified `business.ts` 5 categories + `ServiceDiagram` |
| `/services/laptop-repair` | *"Laptop problems? Let's get your device back on track."* 4-domain grouped fault breakdown, clean macro `motherboard-heatpipe-bench.jpg`, Safe Care preparation tips (moved cleanly off `/`), link to `/#precision-reveal`, Laptop FAQ & CTA. | `business.ts` 10 laptop capabilities + clean macro bench photo |
| `/services/desktop-repair` | *"Reliable desktop support for the work that matters."* Distinct 2-col Fault vs Upgrade Bench Split, *"Before Bringing a Desktop Tower"* prep guide, clean-cropped `imac-disassembly-bench.jpg`, links to Custom PC / Laptop / Contact, FAQ & CTA. | `business.ts` 5 desktop capabilities + cropped iMac bench photo |
| `/services/custom-pc-builds` | *"A PC built around what you need."* Performance editorial studio framing, 5 intended-use archetypes, **8 Build Considerations Grid** (*CPU, GPU, RAM, Storage, Motherboard, PSU, Cooling, Case & Airflow*), interactive `CustomPcStudio`, Custom PC FAQ & CTA. | Zero fixed prices/packages; transparent consultation flow |
| `/services/mobile-repair` | *"Your everyday device deserves careful attention."* `2:1` crisp wide crop of `mobile-foldable-repair.jpg`, 5 clear smartphone issue tiles, check-in/backup guidance, Mobile FAQ & Tablet/Contact cross-links. | `business.ts` all-brand mobile capabilities |
| `/services/tablet-repair` | *"Care for the devices that keep you connected."* Distinct **centered slate editorial hero**, tablet screen/battery/port breakdown, clear check-in expectations, related Mobile & Laptop links, FAQ & CTA. | `business.ts` all-brand tablet capabilities |
| `/about` | *"Technology deserves a second life."* Brand philosophy narrative (responsible repair, clear confirmation policy, multi-device capability), verified clean bench gallery (no `2022` watermarked `workshop-interior.jpg` or noisy poster storefront), 5 service links, Location & CTA. | Grounded facts only — zero invented founding date/certs/staff counts |
| `/contact` | *"Let's talk about your device."* Equal Primary (`+91 97898 60286`) & Secondary (`+91 84281 86305`) Voice+WhatsApp cards, verified Pallava Garden address + `X54C+4G`, Mon–Sun hours, interactive `WorkshopMapEmbed`, new accessible `ContactEnquiryForm` (`?device=` query support), Contact FAQ & CTA. | `src/data/business.ts` |

---

## 5. Signature Experience Upgrade (`/` Section 05)

- Split Section 05 cleanly into:
  - `src/components/three/PrecisionRevealScene.tsx` — Procedural Three.js 5-zone studio model (`Screen & Hinges`, `Keyboard & Trackpad`, `Cooling Fan & Vents`, `Motherboard`, `Battery, RAM & Storage`) with smooth demand rendering, pointer orbit, raycast selection, closed/inside layer reveal animation, theme-matched metallic studio lighting, and thorough GPU `dispose()` on unmount.
  - `src/components/home/PrecisionRevealFallback.tsx` — Crisp accessible non-3D fallback (preserving our Phase 4 layered cutaway UI + 5-zone tablist identically).
  - `src/components/home/PrecisionRevealPreview.tsx` — Smart orchestrator keeping initial paint light (`0` blocking JS), dynamically hydrating `PrecisionRevealScene` when visible (`>= 768px`) or on user opt-in on mobile, seamlessly falling back on `prefers-reduced-motion` or WebGL errors.

---

## 6. Risks & Verification Gate
- **Mobile Performance Risk (`Three.js`):** Mitigated by desktop/opt-in viewport gating so mobile initial loads stay at Phase 4 `0` WebGL overhead unless requested.
- **Test Verification:** Create `tests/phase5-inner-pages.spec.ts` checking all 9 routes across Light & Dark themes, Contact form validation, Precision Reveal 3D + fallback/reducedMotion/resource-cleanup, and run full `typecheck`, `lint`, `build`, Lighthouse audit, and `npm run test:e2e`.
