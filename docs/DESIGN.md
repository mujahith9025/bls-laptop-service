# BLS Laptop Service — Master Design & Architecture Blueprint (`DESIGN.md`)

> **Concept:** **BLS — The Precision Bench**  
> **Phase:** 2 — Master Blueprint (Implementation-Ready Reference for Phase 3–5)  
> **Project Root:** `d:\My Project\bls-laptop-service`  
> **Source Baseline:** [docs/project-discovery.md](./project-discovery.md)

This master document connects all Phase 2 specifications so any developer or agent can build the website cleanly without ambiguity or contradiction.

---

## 1. Linked Specification Index

| Document | Scope Covered |
|---|---|
| [brand-guidelines.md](./brand-guidelines.md) | Brand personality, reimagined `BLS` logo & 4-device wireframe variations, sizing/clear-space, colour rules, do's & don'ts. |
| [design-system.md](./design-system.md) | Three-layer token methodology, Tailwind CSS v4 `@theme` mapping, typography scale, spacing, container rules, WCAG contrast audit. |
| [design-tokens.json](./design-tokens.json) | Machine-readable Primitive → Semantic → Component design tokens (`JSON`). |
| [visual-art-direction.md](./visual-art-direction.md) | *The Precision Bench* visual language, 3D hardware materials, lighting setup, section polarity rhythm, iconography & SVG rules. |
| [information-architecture.md](./information-architecture.md) | Single-page 9-section sitemap, content hierarchy, and 5 complete visitor journeys (A–E). |
| [wireframes.md](./wireframes.md) | Layout, grid columns, spacing, and responsive recomposition for `1440×900`, `1280×800`, `768×1024`, and `390×844`. |
| [3d-laptop-architecture.md](./3d-laptop-architecture.md) | Procedural 8-group Three.js hierarchy, materials, `CanvasTexture`s, 8 interaction states, anatomy hotspots, mobile optimization & WebGL fallback. |
| [motion-design-spec.md](./motion-design-spec.md) | Scroll-driven, trigger-based, and pointer/touch animations, unified GSAP/Lenis/R3F clock, 5 clamped camera presets, `prefers-reduced-motion`. |
| [business-data-schema.md](./business-data-schema.md) | Proposed `src/data/business.ts` TypeScript interfaces, verified Maps/contact data, editable standard terms, client-side WhatsApp & summary spec. |
| [phase-2-decisions.md](./phase-2-decisions.md) | Locked decisions, rejected alternatives, risks, and ordered Phase 3 implementation sequence. |

---

## 2. Brand Identity & Design System Summary

- **Brand Mark:** Crisp scalable SVG (`BlsLogo.tsx`) preserving the uploaded card's slanted geometric `BLS` monogram, 4-device wireframe emblem (Desktop, Laptop, Smartphone, Tablet), and Royal Cobalt / Electric Cyan / Precision Gold DNA (`horizontal`, `stacked`, `compact`, `icon`, `dark`, `light`, `mono`, and `32×32` Cobalt favicon).
- **Selected Colour System — BLS Precision Cobalt:**
  - Dark Studio Surfaces: Deep Obsidian `#060911`, Dark Precision Slate `#0D1320`, Machined Charcoal `#151E30`, Border `#1E293B`
  - Light Narrative Surfaces: Crisp Alabaster `#F4F6FA`, Pure Surface `#FFFFFF`, Border `#DCE3EE`
  - Brand & Diagnostic Signals: Royal Cobalt `#0D4A8F`, Interactive Cobalt `#1D6FD1`, Electric Cyan `#0095D9`, Bright Cyan `#22B8F0`, Precision Gold `#F2C924` (dark UI) / Deep Gold `#9A7400` (light UI)
  - Text: `#F4F6FA` & `#9AA8C0` on dark; `#0B1220` & `#475569` on light; WhatsApp/Success `#10B981` (dark) / `#047857` (light)
- **Typography:**
  - Display & Headings: `Space Grotesk` (`500`, `600`, `700`) — Hero `h1` clamped `40–60px` desktop / `34px` mobile
  - Body & UI: `Plus Jakarta Sans` (`400`, `500`, `600`, `700`)
  - Technical / Metadata: `JetBrains Mono` (`400`, `500`, `tabular-nums`)

---

## 3. Single-Page Website Architecture (`/`)

| # | Section | Polarity | Core Role & Key Elements |
|---|---|---|---|
| 1 | **Navigation** | Dark Translucent | `BLS` SVG mark, `Anatomy`, `Services`, `Custom PCs`, `Visit`, primary `WhatsApp` CTA; mobile `Call` + drawer. |
| 2 | **Hero: The Precision Bench** | Dark `#060911` | Procedural 3D laptop + headline + 1-sentence multi-device value prop + `WhatsApp +91 97898 60286` & `Explore Hardware` (all visible above fold at `1280×800` and `390×844`). |
| 3 | **Verified Local Trust** | Light `#F4F6FA` | Old Pallavaram address, `4.9★ · 84 reviews` Google Maps snapshot (with source note), `Mon–Sat 10 AM–9 PM` / `Sun 10:30 AM–9 PM`, all brands. |
| 4 | **Interactive Laptop Anatomy** | Dark `#060911` | *"Inside Your Machine"* — 8 selectable procedural 3D modules (`Display`, `Keyboard`, `Battery`, `Thermal`, `Motherboard`, `SSD`, `RAM`, `Hinges`) synced to accessible HTML tabs and WhatsApp action. |
| 5 | **Multi-Device Triage** | Dark `#0D1320` | 5 tabs (`Laptop`, `Desktop`, `Custom PC Build`, `Mobile`, `Tablet`) + brand & symptom/workload chips updating the Client-Side Enquiry Summary live. |
| 6 | **Confirmed Services** | Light `#F4F6FA` | 4 bento groups covering all owner-confirmed Laptop (10 items), Desktop (5 items), Custom PC Build (4 items), and Mobile & Tablet (all brands) services. |
| 7 | **Standard Repair Process** | Light `#FFFFFF` | 4 neutral editable steps (`01 Check-in` → `02 Diagnostic Quote` → `03 Precision Repair / Build` → `04 Verification`); zero unconfirmed SLAs, fees, or warranties. |
| 8 | **Contact & Enquiry Hub** | Dark `#060911` | Client-side Enquiry Summary Builder (`Copy Summary` + `wa.me` launch to Primary `+91 97898 60286` or Secondary `+91 84281 86305`), Click-to-Call, full Pallava Garden address, Plus Code `X54C+4G`, hours, and Google Maps link. |
| 9 | **Footer & Mobile Action Bar** | Dark `#060911` | Reimagined `BLS` wordmark + 4-device wireframe, anchors, surrounding Chennai service areas; sticky mobile `Call · WhatsApp · Directions` bar active between `#hero` and `#visit`. |

---

## 4. 3D Laptop, Motion & Performance Contract

- **Procedural 3D Hierarchy:** `laptopRoot` → `baseChassis`, `motherboardGroup`, `coolingGroup`, `batteryGroup`, `ramStorageGroup`, `keyboardDeckGroup`, `hingeGroup`, `lidDisplayGroup`.
- **Textures & Lighting:** Zero external `.glb` or `.hdr` files; procedural `CanvasTexture`s (`<= 512px`) and Drei `<Environment resolution={256}>` `<Lightformer>` panels + baked `ContactShadows` (`frames={1}`).
- **Camera & Clock:** 5 clamped camera presets (`Full Chassis`, `Thermal & Fan Zone`, `Logic Board`, `Display & Hinge`, `Exploded Overview`) synced with GSAP `ScrollTrigger` + desktop-only `Lenis` (`ignoreMobileResize: true`), paused automatically when off-screen via `IntersectionObserver`.
- **Accessibility & Resilience:** Full keyboard/ARIA tabs for every 3D component, complete `prefers-reduced-motion: reduce` non-animated mode, and crisp SVG/CSS Precision Bench fallback if WebGL is unavailable.
- **Performance Targets:** `LCP <= 2.5s`, `CLS < 0.05`, `INP <= 200ms`, Desktop DPR `<= 1.75`, Mobile DPR `<= 1.35`.

---

## 5. Conversion & Data Integrity Contract

- **Single Data Module (Phase 3):** `src/data/business.ts` stores confirmed identity, both phone/WhatsApp channels (`+91 97898 60286` primary, `+91 84281 86305` secondary), Google Maps snapshot, hours, services, anatomy descriptions, and editable standard terms.
- **Client-Side Conversion Only (v1):** `tel:` links, `https://wa.me/919789860286?text=...` (and `918428186305`), clipboard copy with `aria-live="polite"`, and direct Google Maps route URL—no database or backend needed.

---

## 6. Target Phase 3–5 Folder Structure (Reference Only — Do Not Create in Phase 2)

```text
d:\My Project\bls-laptop-service\
├── docs/
│   ├── project-discovery.md
│   ├── brand-guidelines.md
│   ├── design-system.md
│   ├── design-tokens.json
│   ├── visual-art-direction.md
│   ├── information-architecture.md
│   ├── wireframes.md
│   ├── motion-design-spec.md
│   ├── 3d-laptop-architecture.md
│   ├── business-data-schema.md
│   ├── phase-2-decisions.md
│   └── DESIGN.md
└── (Phase 3+ Next.js App Router scaffold: src/app/, src/data/business.ts, src/components/brand/, src/components/three/, src/components/sections/, tests/)
```
