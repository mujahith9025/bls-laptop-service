# BLS Laptop Service — Brand Guidelines

> **Phase:** 2 — Brand Identity & Visual Direction  
> **Project:** BLS Laptop Service (`d:\My Project\bls-laptop-service`)  
> **Concept:** **BLS — The Precision Bench**  
> **Reference Baseline:** [docs/project-discovery.md](./project-discovery.md)

---

## 1. Brand Positioning

**BLS Laptop Service** is an Old Pallavaram, Chennai hardware repair workshop and custom PC studio serving Laptop, Desktop, Mobile, and Tablet owners across all brands.

- **Brand Role:** Precision hardware engineering workshop — approachable for everyday users, credible to enthusiasts and local professionals.
- **Core Promise:** Clear diagnostics, all-brand component-level capability, custom PC craftsmanship, and transparent customer approval before repair or build work begins.
- **Confirmed Local Grounding:** Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu – 600117 (`X54C+4G`), operating 7 days a week (`Mon–Sat 10:00 AM–9:00 PM`, `Sun 10:30 AM–9:00 PM`).

---

## 2. Brand Personality

| Trait | Expression in Design & Copy | What We Strictly Avoid |
|---|---|---|
| **Precision** | Crisp geometric typography, tight hairline rules, machined aluminum 3D bevels, exact alignment. | Sloppy spacing, rounded cartoon vectors, blurred drop-shadow soup. |
| **Technical Expertise** | Exploded internal hardware transparency (PCB, heatpipes, VRM details), accurate component terminology. | Fake "cyber/hacker" circuit backgrounds or meaningless sci-fi HUD clutter. |
| **Reliability & Trust** | Real Chennai address, active phone numbers (`+91 97898 60286` / `+91 84281 86305`), verified Maps snapshot (`4.9★ · 84 reviews`). | Invented badges ("ISO Certified", "20 Years Experience", "#1 in Chennai") or fake reviews. |
| **Transparency** | Plain-language symptom matching, clear editable repair steps, direct WhatsApp communication. | Hidden fees, deceptive "Free" claims, unconfirmed turnaround promises. |
| **Confidence** | Calm, dark studio framing contrasted with crisp alabaster editorial sections. | Aggressive discount banners, blinking badges, neon rainbow gradients. |

---

## 3. Logo Direction (Reimagined from Owner Card Reference)

### Identity Preservation
The uploaded business card (`BLS LAPTOP MOBILE SERVICE`) contains three unmistakable brand signatures that **must be preserved** in the refined vector identity:
1. **Slanted Geometric `BLS` Monogram:** Bold italic-sheared custom letterforms featuring an extended horizontal top stroke on `B`, an integrated cutaway `L`, and a diagonally sliced `S` terminal.
2. **Four-Device Wireframe Emblem:** Clean thin-line geometric silhouettes representing the full multi-device scope: **Desktop Monitor** (rear center), **Laptop** (left foreground), **Smartphone** (right-center foreground), and **Tablet** (right midground).
3. **Colour DNA:** **Royal Cobalt (`#0D4A8F`)** + **Electric Cyan (`#0095D9`)** + **Precision Gold (`#F2C924`)** with crisp white/alabaster letterforms.

### Refinement Goals for Vector SVG Implementation
- Remove the printed card's rounded blue sticker drop-shadow and low-res photographic artifacts.
- Redraw the `BLS` monogram on a strict integer `viewBox` grid (e.g., `0 0 180 64`) with consistent `12deg` forward shear and crisp diagonal stroke cuts (`45deg` / `38deg`) so edges stay razor-sharp on 1x and Retina screens.
- Normalize stroke weight (`1.75px` optical equivalent at base size) across the 4-device wireframe emblem so screen bezels and stand proportions align cleanly.
- Implement as modular React SVG components (`<BlsLogo />`, `<BlsWordmark />`, `<BlsDeviceEmblem />`) using CSS custom properties so light/dark/monochrome variants switch without duplicate artwork.

### Logo Variations

| # | Variant | Composition | Primary Use Case |
|---|---|---|---|
| 1 | **Primary Stacked Emblem** | 4-device gold wireframe above slanted `BLS` wordmark + `LAPTOP · MOBILE · CUSTOM PC` subtitle inside a subtle cobalt-bordered precision badge or open studio lockup. | Hero signature, About/Visit workshop card, OpenGraph share card. |
| 2 | **Horizontal Lockup** | Compact 4-device emblem (or `BLS` monogram) on the left + `BLS` geometric mark + stacked `Laptop & Mobile Service` wordmark on the right. | Desktop & Tablet top navigation bar (`height: 36px`). |
| 3 | **Compact Header / Mobile Lockup** | Slanted `BLS` geometric monogram + concise `BLS SERVICE` label (omits small sub-text that becomes illegible on phones). | Mobile header (`390px` viewport) and sticky sub-header. |
| 4 | **Icon-Only Mark** | Standalone slanted `BLS` geometric monogram (or 4-device wireframe badge on `#0D4A8F` plate). | App icons, watermarks, loading mark, section dividers. |
| 5 | **Dark-Background Version** | `#F4F6FA` (Alabaster) `BLS` monogram + `#F2C924` (Precision Gold) 4-device wireframe + `#9AA8C0` subtitle on `#060911` / `#0D1320`. | Primary hero, 3D studio sections, footer. |
| 6 | **Light-Background Version** | `#0D4A8F` (Royal Cobalt) `BLS` monogram + `#9A7400` (Deep Gold) or `#0095D9` (Electric Cyan) 4-device wireframe + `#0B1220` subtitle on `#F4F6FA` / `#FFFFFF`. | Light editorial service/trust sections, print/invoice headers. |
| 7 | **Monochrome Version** | Single-ink `#F4F6FA` (on dark) or `#060911` (on light) across both monogram and device wireframe. | High-contrast accessibility mode, etched/embossed UI accents. |
| 8 | **Favicon Direction** | `32×32` & `180×180` rounded-square (`rx="7"` at 32px) Royal Cobalt `#0D4A8F` tile with `#0095D9` bottom rim highlight and crisp centered `#FFFFFF` `BLS` monogram (4-device wireframe omitted at 16px/32px to preserve legibility). | Browser tab favicon, Apple touch icon, PWA manifest icon. |

### Sizing, Clear Space & Placement Rules
- **Minimum Display Sizes:**
  - Primary Stacked Emblem: `min-width: 140px` (digital)
  - Horizontal Lockup: `min-height: 28px` (digital)
  - Icon-Only `BLS` Monogram: `min-width: 24px` (digital) / `16px` favicon-specific simplified crop
- **Clear Space:** Maintain a minimum clear zone equal to the **height of the `L` vertical stem (`0.5 × monogram height`)** on all four sides. Never crowd navigation links, borders, or CTAs into this zone.
- **Placement Rules:**
  - Top-left in navigation; never centered above hero text in a way that pushes the hero `<h1>` and primary CTAs below the fold at `1280×800`.
  - Footer uses a restrained, low-opacity or crisp architectural lockup paired with the 4-device emblem.
- **Colour Usage Rules for Logo:**
  - Never place `#F2C924` Precision Gold wireframe lines directly over `#F4F6FA` Alabaster or `#FFFFFF` without switching to `#9A7400` Deep Gold or `#0D4A8F` Royal Cobalt.
  - Never recolour the `BLS` monogram in neon green, purple, or multi-hue rainbow gradients.

---

## 4. Colour Identity (Selected Direction: Direction A — BLS Precision Cobalt)

### Direction Evaluation Summary
| Direction | Assessment | Verdict |
|---|---|---|
| **A — BLS Precision Cobalt** *(Obsidian `#060911`, Slate `#0D1320`, Royal Cobalt `#0D4A8F`, Electric Cyan `#0095D9`/`#22B8F0`, Precision Gold `#F2C924`, Alabaster `#F4F6FA`)* | Directly carries the owner's uploaded logo DNA while delivering studio-grade contrast, authentic dark-cobalt PCB & copper-gold 3D material harmony, and effortless WCAG AA/AAA readability across dark and light sections. | **Selected** |
| **B — Midnight Circuit** | Visually close to Direction A, but generic "navy + metallic gold" softens the distinct cobalt-and-cyan signature of the BLS card. | Rejected |
| **C — Titanium Studio** | Overly cool/monochromatic; loses the recognizable BLS Royal Cobalt and warm Precision Gold hardware heritage. | Rejected |

### Final Colour Hierarchy & Exact HEX Values

#### Brand & Signal Colours
| Role | Token Name | HEX | Intended Usage |
|---|---|---|---|
| **Brand Primary** | `Royal Cobalt` | `#0D4A8F` | Logo badge plates, active section badges, subtle 3D rim light, deep brand anchors. |
| **Interactive Primary (Dark UI)** | `Cobalt Bright` | `#1D6FD1` | Primary solid buttons (`#FFFFFF` text, contrast 4.9:1), active tab fills. |
| **Brand Secondary** | `Electric Cyan` | `#0095D9` | SVG line accents, subtle border highlights on dark, secondary interactive outlines. |
| **Diagnostic Signal (Dark UI)** | `Bright Cyan` | `#22B8F0` | Active 3D component highlights, keyboard focus rings, dark-surface links (`10.2:1` on `#060911`). |
| **Precision Accent (Dark UI)** | `Precision Gold` | `#F2C924` | 4-device wireframe emblem, 4.9★ Maps star, copper/gold active indicator (max ~5% visual budget). |
| **Precision Accent (Light UI)** | `Deep Gold` | `#9A7400` | Gold-family accents and device wireframe strokes on light `#F4F6FA` surfaces (`4.6:1+`). |

#### Neutral Canvas, Surface & Text Colours
| Role | HEX | Intended Usage |
|---|---|---|
| **Canvas Dark Primary** | `#060911` | Hero, 3D Laptop Anatomy, Location/Enquiry Hub, Footer. |
| **Surface Dark Elevated** | `#0D1320` | Cards, anatomy info panel, triage container on dark backgrounds. |
| **Surface Dark Interactive** | `#151E30` | Hover state for dark cards, input fields on dark. |
| **Canvas Light Primary** | `#F4F6FA` | Verified Local Trust strip, Confirmed Services showcase, Standard Process section. |
| **Surface Light Elevated** | `#FFFFFF` | Service cards and comparison tiles on light sections. |
| **Text on Dark (Primary)** | `#F4F6FA` | Headlines and primary copy on `#060911` / `#0D1320` (`17.6:1` on `#060911`). |
| **Text on Dark (Secondary)** | `#9AA8C0` | Supporting descriptions, captions, metadata on dark (`7.4:1` on `#060911`). |
| **Text on Light (Primary)** | `#0B1220` | Headings and primary copy on `#F4F6FA` / `#FFFFFF` (`17.2:1` on `#F4F6FA`). |
| **Text on Light (Secondary)** | `#475569` | Descriptions and helper labels on light (`6.9:1` on `#F4F6FA`). |
| **Border Subtle (Dark)** | `#1E293B` | `1px` structural hairlines on dark surfaces. |
| **Border Subtle (Light)** | `#DCE3EE` | `1px` structural hairlines on light surfaces. |

#### Semantic & Status Colours
| State | Dark-Surface HEX | Light-Surface HEX | Usage |
|---|---|---|---|
| **Success / Open / WhatsApp Accent** | `#10B981` | `#047857` | Copied confirmation, open-status dot, WhatsApp action badge. |
| **Warning** | `#F59E0B` | `#B45309` | Liquid-damage urgent caution callout. |
| **Error / Validation** | `#F87171` | `#DC2626` | Client-side enquiry validation messages. |

---

## 5. Typography System

- **Primary Display & Heading Font:** `Space Grotesk` (weights `500`, `600`, `700`) — crisp geometric terminals mirror machined hardware and pair naturally with the geometric `BLS` monogram.
- **Primary Body & UI Font:** `Plus Jakarta Sans` (weights `400`, `500`, `600`, `700`) — high x-height, clear counters at `14px–16px` on mobile, zero template "generic Inter" feel.
- **Technical / Monospace Font:** `JetBrains Mono` (weights `400`, `500`) — Plus Code (`X54C+4G`), diagnostic zone IDs (`MOD-01`), operating hours, and phone numbers (`font-variant-numeric: tabular-nums`).

*(Full scale, line-heights, tracking, and responsive clamp rules are defined in [docs/design-system.md](./design-system.md).)*

---

## 6. Material & Lighting Summary

- **Materials:** Dark anodized aluminum (`#141923`), machined brushed silver bevels (`#8B95A5`), dark-cobalt PCB (`#0B274C`), copper heatpipes (`#B86B3B`), matte PBT keycaps (`#161B24`), glossy coated display glass (`#04070D`).
- **Lighting:** Soft studio `Lightformer` overhead strips + Royal Cobalt (`#0D4A8F`) left rim + Electric Cyan (`#22B8F0`) diagnostic key highlight + subtle warm copper specular bounce + grounded contact shadows (`#020408`). Zero heavy bloom or lens flare.

---

## 7. Brand Do's & Don'ts

- **DO** alternate Deep Obsidian (`#060911`) 3D/conversion bands with Crisp Alabaster (`#F4F6FA`) service/trust bands so the page reads with clear rhythm.
- **DO** keep `Precision Gold` (`#F2C924`) under 5% of any viewport (wireframe emblem, active component marker, 4.9★ indicator).
- **DO** ensure every phone number, hours label, and price/term copy reads strictly from `src/data/business.ts`.
- **DON'T** put white text on `#F2C924` Gold or `#22B8F0` Bright Cyan (fails contrast; use `#060911` dark ink).
- **DON'T** invent certifications, partner logos (e.g., Apple/Dell Authorized badges), or fake technician stock photos.
- **DON'T** use purple-to-blue gradients, emojis as UI icons, or nested card-inside-card boxes.
