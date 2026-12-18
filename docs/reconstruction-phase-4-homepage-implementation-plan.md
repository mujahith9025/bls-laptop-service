# Phase 4 — Complete Homepage Reconstruction Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 4 — Homepage Reconstruction (`/` Only)  
> **Upstream Authority:** Phase 1 Strategy + Phase 2 Blueprint/Copy Deck/Wireframes + Phase 3 Tokens & Shared Chrome

---

## 1. Current Homepage Audit (`src/app/page.tsx`)

The existing homepage imports legacy Phase 5 modules (`src/components/sections/LaptopExperience.tsx` and `src/components/sections/HomepageSections.tsx`) built on hardcoded `#060911` Obsidian dark sections (`bg-obsidian`, `bg-slate-deep`), tiny uppercase mono chrome, a 5-tab hero hardware CAD box (`PrecisionWorkbenchHero`), an 8-part hardware bench (`HardwareLayerBench`), a 5-tab safety strip (`SafeCareGuide`), and an elongated vertical layout (`~7,776 px` desktop / `~14,416 px` mobile). Inner routes (`/services`, 5 `/services/*`, `/about`, `/contact`) are explicitly excluded from Phase 4 and will be rebuilt in Phase 5, so legacy `src/components/sections/*` stay untouched for those inner routes while `/` transitions cleanly into `src/components/home/`.

---

## 2. Target Component Architecture (`src/components/home/`)

| Section # | Component(s) | Semantic Tokens & Theme Behaviour | Key Role & Interactive Scope |
|---|---|---|---|
| **01** | `HomeHero.tsx` | Light Default `#F5F3EE` / Dark Studio `#101827` | Editorial 2-column hero: *"Your technology. Our precision."*, `"Explore Our Services"` + `"Chat on WhatsApp"`, live IST open badge, `+91 97898 60286` (`44px` tap pill), and crisp verified hardware closeup (`motherboard-heatpipe-bench.jpg`) in studio frame. |
| **02** | `HomeServices.tsx` | Alternating `#FFFFFF` / `#162238` band | Asymmetric 5-service showcase (*Laptop*, *Desktop*, *Custom PC*, *Mobile*, *Tablet*) linking cleanly to preserved `/services/*` URLs. |
| **03** | `WhyChooseBls.tsx` | `#F5F3EE` / `#101827` band | `"Technology deserves a second life."` narrative + 4 grounded trust pillars (*All Brands*, *Board-Level to Upgrades*, *Customer Approval First*, *Open 7 Days*), zero repeated cards or invented claims. |
| **04** | `HowItWorks.tsx` + `QuickEnquiry.tsx` | `#FFFFFF` / `#162238` band | 3-step honest workflow paired cleanly beside streamlined browser-only **Quick Enquiry** builder using Phase 3 `FormPrimitives` (`TextInput`, `TextArea`), rich bold WhatsApp preview (zero raw `*asterisks*`), alert validation, and `+91 97898 60286` / `+91 84281 86305` switching. |
| **05** | `PrecisionRevealPreview.tsx` + `WorkshopGallery.tsx` | `#F5F3EE` / `#101827` band (contained Studio frame) | Lightweight interactive CSS/SVG preview introducing **The Precision Reveal** across its **5 approved hardware zones** (*Screen & Hinges*, *Keyboard & Trackpad*, *Cooling Fan & Vents*, *Motherboard*, *Battery, RAM & Storage*), bridging to Quick Enquiry — zero Three.js canvas yet (Phase 5 drop-in ready) — plus authentic 3-photo workshop strip (`motherboard-heatpipe-bench.jpg`, `imac-disassembly-bench.jpg`, `mobile-foldable-repair.jpg`) & honest missing-photo note. |
| **06** | `HomeTrustLocation.tsx` + `HomeFAQ.tsx` | `#FFFFFF` / `#162238` (Location) + `#F5F3EE` / `#101827` (FAQ) | Full Plot No. 78 address, `X54C+4G`, Mon–Sun hours, dual Voice/WhatsApp cards, `CopyButton`, on-demand `WorkshopMapEmbed`, dated `4.9 / 5 (84)` snapshot attribution, and accessible 5-question FAQ accordion matching `FAQPage` JSON-LD. |
| **07** | `HomeFinalCTA.tsx` + Phase 3 `SiteFooter` | Contrast CTA band feeding `#182235` / `#0B111C` footer | `"Let's get your technology back on track."` (`WhatsApp`, `Call`, `Explore Services`) + reused `<SiteFooter />`. |

---

## 3. Shared Primitive Compatibility Updates

Add optional `tone?: "auto" | "light" | "dark"` to existing interactive UI helpers (`FaqAccordion.tsx`, `CopyButton.tsx`, `WorkshopMapEmbed.tsx`, `WorkshopStatusBadge.tsx`) so `/about` and `/contact` stay identical until Phase 5 while `/` consumes Phase 3 `--color-*` semantic tokens across both Light and Dark themes seamlessly.

---

## 4. Asset & Copy Integrity Decisions

- **Photos Used on `/`:** Only the 3 clean, watermark-free verified photos (`motherboard-heatpipe-bench.jpg`, `imac-disassembly-bench.jpg`, `mobile-foldable-repair.jpg`) with explicit `aspect-[16/10]` / `aspect-[4/3]` containers (`0` CLS). Omit the `2022.12.10` watermarked `workshop-interior.jpg` and poster-cluttered `storefront-exterior.jpg` from homepage editorial cards and mark them clearly as pending owner updates in documentation.
- **No Unverified Claims:** Retain exact data from `src/data/business.ts` (`+91 97898 60286`, `+91 84281 86305`, `Plot No. 78 Pallava Garden`, `X54C+4G`, Mon–Sun hours, `4.9 / 5 (84)` snapshot dated `2026-12-13`, and neutral check-in confirmation wording).
