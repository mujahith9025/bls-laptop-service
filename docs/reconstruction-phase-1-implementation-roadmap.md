# Phase 1 — Seven-Phase Reconstruction Roadmap

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 1 — Master Execution Roadmap (Planning Baseline Only)

---

## 1. Seven-Phase Master Overview

| Reconstruction Phase | Focus & Core Objective | Primary Dependencies | Key Deliverables | Exit Verification Gate |
|---|---|---|---|---|
| **Phase 1 *(Current)*** | Brand Strategy, Creative Direction, IA, Customer Journeys & Experience Architecture | Current repo audit + live site UX inspection + `business.ts` facts | 10 coherent `reconstruction-phase-1-*.md` strategy docs | All 10 docs consistent, zero code modified, zero unverified claims |
| **Phase 2** | Complete Design System, Dual-Theme Token Architecture, Wireframes & Copy Deck | Phase 1 docs + Owner confirmations (`theme/assets/3D sign-off`) | Light/Dark `design-tokens.json`, typography/spacing spec, wireframes (`320`–`1920`), verified final copy | WCAG AA contrast verified across every Light & Dark surface pair |
| **Phase 3** | Theme Engine, Shared Layout Shell, Refined Brand Marks & Data Layer Sync | Phase 2 tokens & copy deck | Non-flashing Light/Dark theme switcher, updated `globals.css`, accessible `SiteHeader`, `MobileActionBar`, refined `BlsLogo` | `tsc`, `eslint`, `next build`, FOUC/theme toggle test at Light default & Dark mode |
| **Phase 4** | **Signature 3D Experience (*The Precision Reveal*)** Prototype & Studio Benchmark | Phase 2 lighting/material tokens + Phase 3 shell | Procedural/lightweight studio laptop + 5-part inspect UI + WebGL fallback + reduced-motion + idle deferral | Mobile & desktop Lighthouse Perf (`90+` target), `CLS = 0`, 5-part tap/keyboard verification |
| **Phase 5** | Full Homepage (7 Sections) & Secondary Route Reconstruction | Phase 3 shell + Phase 4 Signature Reveal | Rebuilt `/`, distinct `/services`, 5 tailored `/services/*` pages, `/about`, `/contact`, streamlined WhatsApp Enquiry | Visual regression screenshots (`320`–`1920`) in Light & Dark modes + Playwright UX tests |
| **Phase 6** | Workshop Visual Integration, SEO, Structured Data, Accessibility & Security QA | Authentic owner photos (or approved visual set) + Phase 5 pages | Responsive `<Image>` gallery refresh, verified JSON-LD schemas, full WCAG A11y audit, Lighthouse validation | `A11y 100 / BP 100 / SEO 100`, `0` overflow across viewports, clean console/headers |
| **Phase 7** | Pre-Flight Production Verification, GitHub Push & Vercel Production Launch | Passing Phase 6 checks + owner deployment confirmation | Staging preview verification, `main` branch release, Vercel `bom1` deploy verification & post-launch smoke check | Live HTTPS `HTTP 200`, Light mode default confirmed, all live CTAs (`tel:`, `wa.me`, Maps) working |

---

## 2. Detailed Deliverable Breakdown (Phases 2–7 Preview)

### Phase 2 — Visual System, Tokens & Wireframes
- Build dual-theme 3-layer CSS token tables (`#F5F3EE` / `#FFFFFF` Light default; `#101827` / `#162238` Dark mode).
- Draw exact responsive grids & section heights targeting compact `/` mobile budget (~`5,500–6,500 px`, cutting current `14,416 px` height by >50%).
- Write exact final customer-friendly English copy for all 7 homepage bands + `/services/*` + `/about` + `/contact`.

### Phase 3 — Core Foundation & Dual-Theme Shell
- Implement zero-FOUC `<head>` initialization script defaulting first-time visitors to `light`.
- Rebuild `SiteHeader` (fixing `~942 px` tablet WhatsApp text collapse + `5`-category mobile drawer pill grid), `SiteFooter`, and `MobileActionBar` (`Light` + `Dark` variants).
- Refine `BlsLogo` / `BlsMark` sizing & badge spacing across header/footer/favicon.

### Phase 4 — Signature 3D Studio (*The Precision Reveal*)
- Build/tune *The Precision Reveal* with **idle/viewport deferral** so main-thread JS does not inflate initial FCP/TBT.
- Connect the 5 simplified interactive modules (`Screen & Hinges`, `Keyboard & Trackpad`, `Cooling Fan & Vents`, `Motherboard`, `Battery, RAM & Storage`) directly to WhatsApp prefill actions.

### Phase 5 — Reconstructed Pages & Conversion Flows
- Build the clean 7-section Homepage blueprint.
- Differentiate `/services/*` layouts cleanly (`CustomPcConfigurator` centerpiece on `/services/custom-pc-builds`, Safety Care checklist integrated cleanly inside `/services/laptop-repair` rather than floating mid-homepage, crisp device guides on Desktop/Mobile/Tablet).
- Simplify `EnquiryBuilder` with clean rich visual formatting inside Preview card (bold styling without distracting raw markdown `*asterisks*`) and `<form>` accessibility.

### Phase 6 — Asset Polish, Performance & QA
- Replace timestamped `workshop-interior.jpg` and busy `storefront-exterior.jpg` once owner supplies clean updated photos (or cleanly crop/curate verified hardware bench assets).
- Run complete Lighthouse (Desktop + Mobile, Light + Dark modes) and full Chromium Playwright suites (`320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`).

### Phase 7 — Production Cutover
- Verify `.env.example` / `NEXT_PUBLIC_SITE_URL` or `VERCEL_PROJECT_PRODUCTION_URL`, CSP headers, `/sitemap.xml`, `/robots.txt`, and live production HTTPS check on `https://bls-laptop-service.vercel.app/`.

---

## 3. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation Built Into Roadmap |
|---|---|---|---|
| **Mobile Performance Regression from 3D Canvas (`TBT` spike seen in prior Phase 6)** | Medium–High | High | Strictly defer `<Canvas>` mount behind idle/viewport intersection on `/` + keep mobile geometry ultra-lightweight (`instancedMesh`, baked shadow disc, `frameloop="demand"`) + `0` WebGL on other routes. |
| **Theme Flash (FOUC) Between Server Light HTML & Client `localStorage` Dark** | Medium | Medium | Pre-render blocking inline `<script>` in `layout.tsx` `<head>` before stylesheet paints so saved `dark` applies synchronously prior to hydration. |
| **Color Contrast Failures Between Cyan/Gold & Warm Alabaster `#F5F3EE`** | High if unchecked | High | Lock accessible dark-text ink pairs (`#0A6E94` cyan-text / `#855E14` gold-text on light cards; reserve `#35BDEB` & `#D6AD63` for graphic strokes/fills with dark text). Verified mechanically in Phase 2 & Phase 6. |
| **Workshop Photo Inconsistency on Bright Minimal Light Canvas** | Medium | Medium | Surface owner confirmation cleanly in Phase 1; crop out date watermark or use verified clean closeup hardware photos until fresh studio photos arrive. |
| **Re-Accumulating Section Bloat on `/`** | Medium | High | Enforce strict **7-Section Homepage Rule** and `<= 6,500 px` mobile scroll height budget during Phase 2 wireframes & Phase 5 review. |
