# Phase 2 — Typography System Specification

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 2 — Typography Scale, Hierarchy & Usage Rules (Blueprint Only)

---

## 1. Selected Font Stack (`next/font/google`, `display: "swap"`)

1. **Display & Headings:** `Space Grotesk` (`weights: 500, 600, 700`) — geometric clarity with clean industrial authority without feeling cold.
2. **Body, UI & Navigation:** `Plus Jakarta Sans` (`weights: 400, 500, 600, 700`) — open counters, calm warmth on Alabaster, exceptional readability on mobile screens.
3. **Technical Identifiers & Tabular Numbers:** `JetBrains Mono` (`weights: 400, 500`) — strictly reserved for phone numbers (`+91 97898 60286`), workshop hours (`tabular-nums`), Google Maps Plus Code (`X54C+4G`), and subtle optional part tags. Never used for full paragraphs or decorative helper chrome above form inputs.

---

## 2. Complete Responsive Type Scale

| Level | Font Family | Desktop (`>=1024px`) | Tablet (`768–1023px`) | Mobile (`320–767px`) | Weight | Line Height | Tracking | Recommended Usage |
|---|---|---|---|---|---|---|---|---|
| **Display XL** | `Space Grotesk` | `56px` (`3.5rem`) | `44px` (`2.75rem`) | `34px` (`2.125rem`) | `700` | `1.06` | `-0.03em` | Homepage Hero `<h1>` (*"Your technology. Our precision."*) — max `16ch` |
| **Display Large** | `Space Grotesk` | `44px` (`2.75rem`) | `38px` (`2.375rem`) | `30px` (`1.875rem`) | `700` | `1.10` | `-0.025em` | `/services/*`, `/about`, `/contact` `<h1>` page titles |
| **Heading 1 (Section H2 Lead)** | `Space Grotesk` | `36px` (`2.25rem`) | `32px` (`2rem`) | `26px` (`1.625rem`) | `600` | `1.14` | `-0.02em` | Major homepage section `<h2>` headings (`text-wrap: balance`) |
| **Heading 2 (Sub-Section)** | `Space Grotesk` | `28px` (`1.75rem`) | `24px` (`1.5rem`) | `22px` (`1.375rem`) | `600` | `1.20` | `-0.015em` | Featured card title, *The Precision Reveal* inspector heading |
| **Heading 3 (Card Title)** | `Space Grotesk` | `20px` (`1.25rem`) | `20px` (`1.25rem`) | `18px` (`1.125rem`) | `600` | `1.25` | `-0.01em` | Service card `<h3>`, Step card titles, FAQ groups |
| **Heading 4 (Compact Block)** | `Plus Jakarta Sans` | `17px` (`1.0625rem`) | `17px` | `16px` (`1rem`) | `600` | `1.35` | `0` | Form group headings, Footer columns, Enquiry card subsections |
| **Body Large** | `Plus Jakarta Sans` | `18px` (`1.125rem`) | `17px` | `16px` (`1rem`) | `400` | `1.55` | `0` | Hero subtitle & Section intro paragraphs (`max-width: 52ch`) |
| **Body Regular** | `Plus Jakarta Sans` | `16px` (`1rem`) | `16px` | `15px` (`0.9375rem`) | `400` | `1.60` | `0` | Primary paragraphs, FAQ answers, service details (`max-width: 60ch`) |
| **Body Small** | `Plus Jakarta Sans` | `14px` (`0.875rem`) | `14px` | `14px` (`0.875rem`) | `400–500` | `1.50` | `0` | Card bullets, photo captions, breadcrumbs, helper text |
| **Caption** | `Plus Jakarta Sans` | `13px` (`0.8125rem`) | `13px` | `13px` (`0.8125rem`) | `500` | `1.40` | `0` | Google Maps snapshot attribution, privacy note (`min 13px` for ease of reading) |
| **Overline / Eyebrow** | `Plus Jakarta Sans` | `12px` (`0.75rem`) | `12px` | `12px` | `600` | `1.25` | `+0.06em` | Subtle uppercase category label *above* major section headings (`>=5.2:1` contrast) |
| **Button Label** | `Plus Jakarta Sans` | `15px` (`0.9375rem`) | `15px` | `15px` | `600` | `1.10` | `0` | Primary & secondary CTAs (`whitespace-nowrap` where short) |
| **Technical Label** | `JetBrains Mono` | `13px` (`0.8125rem`) | `13px` | `12px` (`0.75rem`) | `500` | `1.40` | `0` (`tabular-nums`) | Phone numbers, `X54C+4G`, Mon–Sun hours, part selector tags |

---

## 3. Contextual Application Examples

- **Homepage Hero:**
  - Overline: `12px Plus Jakarta Sans 600` (`Old Pallavaram · Chennai`)
  - Headline `<h1>`: `Display XL` (`56px` desktop / `34px` mobile) -> `"Your technology. Our precision."`
  - Supporting text: `Body Large` (`18px` desktop / `16px` mobile) -> `"Professional device repair, computer upgrades and technology care — all under one roof."`
  - Phone pill: `Technical Label` (`13px JetBrains Mono tabular-nums`) -> `+91 97898 60286`
- **Service Page Headings (`/services/laptop-repair`):**
  - `<h1>`: `Display Large` (`44px` desktop / `30px` mobile) -> `"Laptop Repair & Hardware Upgrades"`
- **Section Headings (`#services`, `#why-bls`, `#how-it-works`):**
  - `<h2>`: `Heading 1` (`36px` desktop / `26px` mobile), paired with `1–2` sentence `Body Large` or `Body Regular` intro.
- **Form Labels & Controls:**
  - `Body Small` (`14px Plus Jakarta Sans 600`, sentence case — *not* all-caps `11px` mono labels) -> `"1. What device needs help?"`, `"Brand or model (optional)"`.
- **FAQs:**
  - Question trigger: `Heading 4` (`17px` desktop / `16px` mobile, `600` weight, `#182235` / `#F5F7FA`).
  - Answer body: `Body Regular` (`16px` / `15px`, `#657083` / `#B8C5D8`, max `58ch`).
- **Footer Information:**
  - Column titles: `13px Plus Jakarta Sans 600` tracking `+0.04em`; body links `14px`; phone/hours `13px JetBrains Mono tabular-nums`.

---

## 4. Readability Guardrails

1. Single `<h1>` strictly per route; sequential `h1 -> h2 -> h3` heading tree.
2. Zero microscopic sub-`12px` text anywhere (fixes old `10px–11px` badges).
3. Zero split italic words inside display headlines or stacked 3-eyebrow prefixes above small boxes.
4. Keep mobile Hero headline `34px` max (`~16ch` wrapping cleanly to 2–3 lines) so CTA buttons + Studio preview stay visible within the initial `844px` phone fold.
