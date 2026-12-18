# Phase 1 — Design Direction & Dual-Theme System Architecture

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 1 — Design Direction Specification (Zero Code Changes in Phase 1)

---

## 1. Synthesis of Three Creative Directions

The new design balances three clear creative forces into one unified aesthetic:

| Direction | Role in System | Practical Expression on BLS | What We Avoid |
|---|---|---|---|
| **A. Modern Precision Studio** *(Foundation)* | Overall visual tone, editorial calm, surface warmth, spacing discipline | Warm Alabaster `#F5F3EE` canvas, `#FFFFFF` structured cards, hairline `1px` borders, understated `#D6AD63` gold hairlines, studio product lighting | Generic startup templates, noisy patterns, drop-shadow bloat |
| **B. Clean Technology Brand** *(Usability & Layout)* | Intuitive hierarchy, generous breathing room, consumer readability, friction-free journeys | Max `1280px–1320px` calm grid, large legible `Space Grotesk` headings, plain-English 2-line service cards, clean top nav, fast CTA access | Copying any third-party brand assets, text styles, or proprietary card layouts |
| **C. Cinematic Engineering** *(Signature Moments)* | Memorable brand depth, authentic hardware storytelling, interactive 3D showcase | **One** dedicated signature 3D experience (**The Precision Reveal**) plus curated macro hardware bench photography | Making every page dark, auto-playing heavy animations, or mounting 3D canvases on secondary routes |

**Golden Balance Rule:** Direction **A** sets the aesthetic voice, Direction **B** governs `85%` of UI layout and reading flow, and Direction **C** concentrates dramatic engineering storytelling inside the Hero / Signature 3D *Precision Reveal* without blocking quick local contact.

---

## 2. Default Light Mode Specification (Mandatory Default)

First-time visitors **always** open in crisp, bright, high-trust Light Mode (`#F5F3EE` / `#FFFFFF`), regardless of OS dark-mode preference, ensuring BLS feels warm, transparent, and readable even under outdoor sunlight on mobile phones.

### Light Mode Colour System
| Semantic Role | Hex Code | Usage Rule | Contrast Pair Notes |
|---|---|---|---|
| **Primary Background** | `#F5F3EE` | Warm Alabaster page canvas alternating with crisp white bands | Soft paper warmth avoids harsh clinical `#FFFFFF` glare |
| **Secondary / Elevated Card** | `#FFFFFF` | Service cards, FAQ items, enquiry card, trust cards | Creates quiet elevation via tone + `1px` neutral border rather than thick shadow |
| **Recessed Tonal Surface** | `#EDEAE2` | Subtle chip wells, image placeholders, muted icon badges | Used sparingly for depth layering |
| **Primary Ink (Headings & Body)** | `#182235` | `<h1>`–`<h4>`, key titles, button text on light, body copy | Deep charcoal-navy gives `~14.6:1` AAA contrast on `#F5F3EE` |
| **Secondary Ink (Descriptions)** | `#657083` *(or `#525D70` for `<14px` small captions)* | Supporting paragraphs, subtitles, metadata | `#657083` on `#FFFFFF` = `~4.9:1` AA; use `#525D70` on `#F5F3EE` for comfortable `>5.4:1` AA |
| **Primary Interactive Action** | `#2458D3` *(Hover: `#1B46B0`)* | Primary buttons, active navigation accents, links | White `#FFFFFF` text on `#2458D3` = `~6.0:1` AA+ |
| **Electric Cyan Signal** | `#35BDEB` *(UI text accent: `#0A6E94` on light)* | Diagram highlights, glowing hardware trace accents, focus/indicator badges | Never put white text directly on `#35BDEB`; use `#182235` dark text on cyan fills or `#0A6E94` for cyan links on white |
| **Muted Precision Gold** | `#D6AD63` *(Light-bg badge text: `#855E14`)* | Thin divider lines, review stars, subtle hardware rim accent | Kept restrained (`<5%` visual surface area) |
| **WhatsApp Conversion Action** | `#0F8A5F` *(Hover: `#0B704D`)* | Primary WhatsApp CTA buttons & verified live Open status dot | `#FFFFFF` label text meets `4.5:1+` WCAG AA contrast cleanly on light canvases |
| **Neutral Hairline Border** | `#DFDBD2` | `1px` structural dividers on Alabaster & White cards | Replaces heavy shadows cleanly |

---

## 3. Alternate Dark Mode Specification (Purposefully Designed Studio Mode)

Dark Mode is **not** an inverted light stylesheet—it is a calibrated low-glare studio edition inspired by precision diagnostics workspaces.

### Dark Mode Colour System
| Semantic Role | Hex Code | Usage Rule | Contrast Pair Notes |
|---|---|---|---|
| **Primary Background** | `#101827` | Deep Obsidian studio canvas | Rich midnight navy with zero muddy grey wash |
| **Secondary / Elevated Surface** | `#162238` | Elevated cards, header backdrop, enquiry panels | Distinct separation without bright white outlines |
| **Recessed Input / Hover Surface** | `#1E2E4A` | Input fields, inactive chips, hover fills | Smooth interactive step-up |
| **Primary Ink** | `#F5F7FA` | Soft crisp white headings & body text | `~16.2:1` AAA on `#101827` |
| **Secondary Ink** | `#B8C5D8` | Muted blue-grey descriptions, hints, timestamps | `~9.6:1` AAA on `#101827` |
| **Primary Action / Highlight** | `#35BDEB` *(Solid button `#2D6AE0` with `#FFFFFF`, or `#35BDEB` fill with `#101827` text)* | High-visibility interactive accents, active borders, keyboard focus ring | Maintains crisp `>4.5:1` AA contrast in all dark states |
| **Subtle Blue Illumination** | `rgba(53, 189, 235, 0.14)` | Radial studio halo behind 3D *Precision Reveal* laptop only | Strictly scoped to signature studio frame |
| **Muted Precision Gold** | `#D6AD63` | Hardware highlights, review stars | `~8.7:1` AAA on `#101827` |
| **WhatsApp Dark Action** | `#10B981` *(with `#0B1320` dark ink)* or `#059669` *(with `#FFFFFF`)* | High-legibility dark-mode WhatsApp action | Verified AA+ contrast |
| **Hairline Border** | `rgba(184, 197, 216, 0.16)` | Hairline separation (`1px solid`) | Subtle structural precision |

---

## 4. Theme Switching & Zero-Flash Technical Contract *(Design Blueprint for Phase 2/3)*

1. **First-Visit Rule:** No auto-detection override that throws first-time users into Dark Mode; default state is always `light`.
2. **Persistence:** Explicit user click persists `"light" | "dark"` inside `localStorage` (`bls-theme`) and updates `document.documentElement.dataset.theme` + `<meta name="theme-color">`.
3. **Zero-FOUC Script:** Inline blocking `<script>` in `RootLayout` `<head>` applies saved `data-theme` (`light` fallback) *before* first paint so zero dark-to-light or light-to-dark flash occurs.
4. **3D Studio Parity:** The signature 3D canvas swaps studio lighting warmth and shadow density seamlessly when `theme` changes (`#F5F3EE` seamless soft matte floor shadow in Light Mode vs `#101827` studio rim highlight in Dark Mode) without remounting geometry.
5. **Component Parity:** Header, mobile drawer, `MobileActionBar`, FAQ accordions, WhatsApp builder inputs, focus outlines, and SVG diagrams automatically consume CSS semantic tokens (`--surface-canvas`, `--surface-card`, `--ink-primary`, `--border-subtle`) so every component looks intentional in both modes.

---

## 5. Typography System

Keep the proven, zero-cost Google Fonts stack loaded via `next/font/google` (`display: "swap"`), tuned for calmer editorial scale:

| Role | Font Family | Weight | Desktop (`>=1024px`) | Mobile (`390px`) | Line Height | Tracking | Purpose |
|---|---|---|---|---|---|---|---|
| **Hero Display (`h1`)** | `Space Grotesk` | `700` | `clamp(2.5rem, 4.2vw, 3.5rem)` (`40–56px`) | `2.125rem` (`34px`) | `1.08` | `-0.03em` | Instant clarity + fold security |
| **Section Heading (`h2`)** | `Space Grotesk` | `600` | `clamp(1.75rem, 2.8vw, 2.375rem)` (`28–38px`) | `1.625rem` (`26px`) | `1.15` | `-0.02em` | Clear scan anchors |
| **Card / Service Heading (`h3`)** | `Space Grotesk` | `600` | `1.25rem–1.375rem` (`20–22px`) | `1.125rem` (`18px`) | `1.25` | `-0.01em` | Clean card hierarchy |
| **Hero Subcopy** | `Plus Jakarta Sans` | `400` | `1.125rem` (`18px`) | `1rem` (`16px`) | `1.55` | `0` | Relaxed 1–2 line summary |
| **Body & Descriptions** | `Plus Jakarta Sans` | `400` | `1rem` (`16px`) | `0.9375rem` (`15px`) | `1.6` | `0` | Readable up to `60ch` max width |
| **Nav, Buttons & Inputs** | `Plus Jakarta Sans` | `500`–`600` | `0.9375rem` (`15px`) | `0.9375rem` (`15px`) | `1.2` | `0` | Clear labels, crisp tap ergonomics |
| **Metadata / Phone / Hours** | `JetBrains Mono` | `400`–`500` | `0.8125rem`–`0.875rem` | `0.75rem`–`0.875rem` | `1.4` | `0` (`tabular-nums`) | Reserved strictly for phone numbers, hours, Plus Code, and optional hardware subsystem tags |

*(Strict Restraint: eliminate decorative uppercase monospace prefixes above every small form field or FAQ heading; reserve `JetBrains Mono` for genuine numeric/location/hardware identifiers.)*

---

## 6. Photography, Imagery & Motion Direction

- **Photography Direction:** Clean natural-light hardware bench shots and clean storefront/interior photography with neutral white/slate white-balance, uncluttered framing, and zero burned-in digital timestamps. Hardware shots (e.g., copper heatpipes on blue ESD mats) act as proof of real craft.
- **Motion Direction (*Calm Precision*):**
  - Easing curve: `cubic-bezier(0.22, 1, 0.36, 1)` (`180ms–240ms` UI state shifts; `450ms–650ms` hero/camera reveals).
  - Never hijack vertical scroll, animate layout-thrashing properties (`width`, `top`, `left`), or run infinite distracting loops.
  - Full compliance with `prefers-reduced-motion: reduce`: instant transforms, zero parallax, static crisp hero presentation.

---

## 7. Competitor & Design Reference Takeaways

| Studied Benchmark Pattern | Why It Works | Adaptation for BLS | What We Explicitly Reject |
|---|---|---|---|
| **Apple Support Hardware UI (`Light Mode Hierarchy`)** | Off-white `#F5F5F7` paired with elevated `#FFFFFF` containers, `-0.02em` heading tracking, crisp single-color CTA restraint, zero visual clutter. | Adopt warm Alabaster `#F5F3EE` + White `#FFFFFF` elevation rhythm, plain task-based labels, and single dominant Cobalt/WhatsApp actions. | Copying Apple copywriting, SF Pro system fonts, or closed warranty lookup portals. |
| **Framework Computer (`Modular Hardware Clarity`)** | Shows clean hardware internals alongside ordinary human understanding (no gatekeeping) while staying crisp in light mode. | Inspire **The Precision Reveal** — letting curious visitors inspect key laptop assemblies cleanly while urgent customers skip straight to WhatsApp. | Heavy DIY-store part SKUs or shopping-cart complexity (BLS is service + custom consultation, not e-commerce). |
| **Braun / Teenage Engineering (`Functional Industrial Craft`)** | Grid discipline, honest proportions, minimal warm neutrals with restrained signal accents (`"Less, but better"`). | Inspire hairline card framing (`1px` neutral borders) and tactile toggle precision without clutter. | Hardcore brutalist monospace UI across customer paragraphs. |
| **iFixit / Back Market (`Service Trust Flows`)** | Dual-path clarity ("fix vs upgrade") and proactive transparency around data/repair expectations reduce anxiety before outreach. | Offer direct device-first triage (*Repair* vs *Speed Upgrade* vs *Custom Build*) and explicit check-in transparency before work begins. | Fake urgency timers, carbon calculators, or unverified repair duration badges. |
