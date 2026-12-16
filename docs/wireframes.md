# BLS Laptop Service — Responsive Wireframes Blueprint

> **Phase:** 2 — Low-Fidelity Spatial & Responsive Specifications  
> **Target Viewports:** Desktop (`1440×900`), Laptop (`1280×800`), Tablet (`768×1024`), Mobile (`390×844`)  
> **Project:** `d:\My Project\bls-laptop-service`

---

## Global Grid & Layout Rules

- **Max Content Width:** `1320px` centered (`margin-inline: auto`).
- **Desktop / Laptop Grid:** 12 columns, `24px` gutter, `48px` outer padding.
- **Tablet Grid (`768×1024`):** 8 columns, `20px` gutter, `32px` outer padding.
- **Mobile Grid (`390×844`):** 4 columns, `16px` gutter, `20px` outer padding.
- **Critical Above-the-Fold Rule (`1280×800` & `390×844`):** Hero `<h1>`, 1 supporting sentence, primary `WhatsApp` CTA, `Explore Hardware` / `Call` access, and visual 3D bench must all sit comfortably inside the initial viewport without vertical clipping.

---

## Section 1 — Navigation (`<header>`)

| Viewport | Layout & Columns | Sizing & Placement | Interaction & Responsive Change |
|---|---|---|---|
| **Desktop (`1440×900`)** | Full-width sticky bar (`72px` height), inner `1320px` flex row (`justify-between`). | Left: Horizontal `BLS` SVG (`h-9`). Center: 4 links (`gap: 32px`). Right: Primary `WhatsApp` button (`40px` height). | Subtle backdrop blur; bottom `1px` border `#1E293B`; active section indicator on scroll. |
| **Laptop (`1280×800`)** | Same 3-zone flex row (`72px` height), `48px` side padding. | Compact horizontal spacing (`gap: 24px` nav links) to preserve breathing room. | Same as Desktop. |
| **Tablet (`768×1024`)** | 2-zone flex row (`68px` height). | Left: Horizontal `BLS` SVG (`h-8`). Right: 4 compact links (`gap: 16px`) + compact `WhatsApp` button. | Links remain inline (fits comfortably at 768px). |
| **Mobile (`390×844`)** | 2-zone flex row (`64px` height), `20px` padding. | Left: Compact `BLS` monogram (`h-7`). Right: Direct `Call` icon-pill (`44×44`) + `Menu` button (`44×44`). | Tapping `Menu` opens a full-height slide-down dark sheet (`overscroll-behavior: contain`) with anchors, dual numbers, and Maps link. |

---

## Section 2 — Cinematic Hero: The Precision Bench (`#hero`)

### Desktop (`1440×900`) & Laptop (`1280×800`)
- **Structure:** 12-column grid inside `min-height: calc(100svh - 72px)` (`max-height: 860px` on ultra-tall screens so `#trust` peeks cleanly only after scrolling).
- **Columns:**
  - **Cols 1–5 (Left, vertically centered):**
    - Monospace location pill (`Old Pallavaram · Chennai 600117`)
    - `<h1>` (`clamp(40px, 4.4vw, 60px)`, max `14ch`): `Precision Hardware Repair & Custom PCs.`
    - Supporting line (`18px`, max `46ch`, `#9AA8C0`): `All-brand laptop, desktop, mobile and tablet repairs plus tailored custom PC builds in Pallava Garden.`
    - CTA row (`gap: 12px`, `margin-top: 28px`): `[Primary: WhatsApp +91 97898 60286]` + `[Secondary: Explore Hardware]`
    - Micro contact row (`margin-top: 16px`, `14px`): `Call +91 97898 60286` · `Maps Directions`
  - **Cols 6–12 (Right, `minmax(0, 1fr)`):** Procedural 3D laptop stage (`min-height: 520px` at 1280×800; `580px` at 1440×900) centered on `#060911` subtle radial cobalt spotlight.
- **Background:** `#060911` with faint `40px` radial engineering grid.

### Tablet (`768×1024`)
- **Structure:** Stacked 2-row composition inside `min-height: 920px` (recomposed, not shrunk side-by-side).
- **Top Row:** Copy block centered-left (`max-width: 600px`, `padding-top: 40px`) with `<h1>` (`42px`), subhead, and full CTA row.
- **Bottom Row:** Full-width 3D laptop stage (`height: 440px`) with safe `padding-bottom: 32px` so touch scrolling along margins stays unobstructed.

### Mobile (`390×844`)
- **Structure:** Compact vertical split (`padding-top: 20px`, `padding-bottom: 32px`).
- **Top:** Compact 3D procedural laptop stage (`height: 240px`, reduced DPR `<= 1.5`, touch-passthrough so page scrolls smoothly).
- **Bottom:** Location tag (`12px` mono) → `<h1>` (`34px`, tight `1.08` line-height) → 2-line supporting text (`15px`) → Full-width Primary `WhatsApp +91 97898 60286` button (`48px` height) + 2-column compact row (`Call Now` | `Explore Anatomy`).
- **Verification:** Headline, copy, and primary WhatsApp/Call actions sit completely inside `390×844` without scrolling.

---

## Section 3 — Verified Local Trust (`#trust`)

- **Background:** Light Crisp Alabaster (`#F4F6FA`) with `1px` top/bottom border `#DCE3EE`.
- **Padding:** `56px` vertical (desktop/tablet), `40px` vertical (mobile).
- **Columns:**
  - **Desktop / Laptop:** 4 equal columns (`repeat(4, minmax(0, 1fr))`) separated by `1px` vertical dividers (`#DCE3EE`).
  - **Tablet (`768×1024`):** 2×2 grid (`gap: 24px`).
  - **Mobile (`390×844`):** 2×2 compact grid (`gap: 16px`) or single-column high-contrast summary rows (`min-height` compact, zero horizontal overflow).
- **Cells:**
  1. `4.9 ★ · 84 Reviews` *(Google Maps snapshot)*
  2. `Mon–Sat 10 AM–9 PM` / `Sun 10:30 AM–9 PM`
  3. `Plot No. 78, Pallava Garden` *(Old Pallavaram, 600117)*
  4. `All Brands Supported` *(Laptop · Desktop · Mobile · Tablet · Custom PC)*

---

## Section 4 — Interactive Laptop Anatomy: "Inside Your Machine" (`#anatomy`)

### Desktop (`1440×900`) & Laptop (`1280×800`)
- **Background:** `#060911` with soft `#0D4A8F` radial glow behind 3D stage.
- **Padding:** `96px` vertical (`72px` at `1280×800`).
- **Header:** Centered-left section eyebrow (`01 · HARDWARE ANATOMY`), `<h2>` (`Inside Your Machine`), concise 1-line guide.
- **2-Column Stage (12 cols):**
  - **Cols 1–7 (`minmax(0, 1fr)`):** Interactive 3D Canvas (`height: 540px` at 1280px, `600px` at 1440px). Displays exploded procedural laptop + subtle camera preset buttons (`Overview` | `Thermal` | `Board` | `Hinge` | `Reset`) overlaid cleanly at bottom-left of stage.
  - **Cols 8–12:** Elevated Dark Slate Inspector Panel (`#0D1320`, `1px` border `#1E293B`, `padding: 24px`):
    - Top: 8-chip module selector grid (`2×4` buttons, `min-height: 40px` each, active border `#22B8F0`).
    - Middle: Selected module specs (Zone ID `MOD-01..08`, title, common symptoms list, confirmed BLS capability).
    - Bottom: Action buttons (`Add to Enquiry Summary` + `Ask on WhatsApp`).

### Tablet (`768×1024`)
- **Structure:** Vertical stack: 3D Stage (`height: 400px`) on top → Module Selector Grid (`4×2` pills) → Inspector Card (`padding: 24px`) directly below.

### Mobile (`390×844`)
- **Structure:** Top-pinned-feel split layout (without aggressive scroll-lock):
  - Sticky/compact 3D Viewport (`height: 260px`) showing active highlighted component + `Reset` button.
  - Horizontal scrollable pill strip (`Display`, `Keyboard`, `Battery`, `Thermal`, `Motherboard`, `SSD`, `RAM`, `Hinges`) with `44px` tap height.
  - Single Inspector Card below (`padding: 20px`) updating immediately on tap (`aria-live="polite"`), with full-width `Ask About This Part on WhatsApp` CTA.

---

## Section 5 — Multi-Device Triage (`#triage`)

- **Background:** `#0D1320` (`padding: 88px` desktop, `56px` mobile).
- **Layout:**
  - **Desktop / Laptop:** 12-column split:
    - Top bar: `<h2>` (`Select Your Device or Build Goal`) + 5-tab segmented bar (`Laptop` | `Desktop` | `Custom PC Build` | `Mobile` | `Tablet`).
    - **Cols 1–7:** Interactive brand chips + symptom/workload selector grid (`min-height: 44px` touch targets).
    - **Cols 8–12:** Live **Enquiry Preview Card** (`#060911`, `1px` border `#1E293B`) showing formatted summary + quick `Continue to Send` or direct `Send via WhatsApp` button.
  - **Tablet (`768×1024`):** Horizontal 5-tab strip → Symptom selector grid (2 cols) → Full-width Live Preview Card below.
  - **Mobile (`390×844`):** Horizontal wrap/scrollable 5-device pills → Compact brand dropdown + multi-select issue chips → Inline Summary Box + `Send on WhatsApp` CTA.

---

## Section 6 — Confirmed Services (`#services`)

- **Background:** Light Crisp Alabaster (`#F4F6FA`), `padding: 96px` desktop, `56px` mobile.
- **Columns:**
  - **Desktop / Laptop:** 12-column Bento Grid:
    - **Laptop Services** (featured wide card: Cols 1–7, 2-column internal checklist of all 10 confirmed laptop services).
    - **Desktop Services** (Cols 8–12, all 5 confirmed desktop services).
    - **Custom PC Builds** (Cols 1–6, workload/performance/budget custom build capabilities + *"Configure Brief"* jump to `#triage`).
    - **Mobile & Tablet Services** (Cols 7–12, all-brand mobile & tablet repair coverage + 4-device wireframe accent in `#0D4A8F` / `#9A7400`).
  - **Tablet (`768×1024`):** 2-column balanced grid (each category stacks 2-up, zero horizontal squeeze).
  - **Mobile (`390×844`):** Single-column vertical stack (`gap: 16px`) with concise expandable or scannable bullet lists (`15px` body).

---

## Section 7 — Standard Repair Process (`#process`)

- **Background:** `#FFFFFF` clean strip (`1px` top/bottom `#DCE3EE`), `padding: 72px` desktop, `48px` mobile.
- **Layout:**
  - **Desktop / Laptop:** 4 equal columns (`01 Check-in`, `02 Diagnostic Quote`, `03 Precision Repair / Build`, `04 Verification`) linked by a horizontal `#0D4A8F` step connector line + concise editable-terms note at bottom (`"Standard workshop workflow terms — confirmed upfront before any work begins."`).
  - **Tablet (`768×1024`):** 2×2 numbered step grid.
  - **Mobile (`390×844`):** Vertical timeline (`1px` left cobalt line + `01–04` monospace step badges).

---

## Section 8 — Contact & Enquiry Hub (`#visit`)

- **Background:** `#060911` (`padding: 96px` desktop, `56px` mobile, extra `padding-bottom: 96px` on mobile if needed above sticky bar—though sticky bar auto-hides when `#visit` is intersecting!).
- **Layout:**
  - **Desktop / Laptop (12 cols):**
    - **Cols 1–6:** **Client-Side Enquiry Summary Form** (`#0D1320`, `padding: 28px`, `border-radius: 16px`):
      - Device Category, Brand, Issue/Custom PC Notes, Customer Name (optional), Preferred Visit/Callback Note (optional), Number Selector (`Primary +91 97898 60286` vs `Secondary +91 84281 86305`), Live Formatted Message Box, `[Primary: Send via WhatsApp Business]` + `[Secondary: Copy Summary]`.
    - **Cols 7–12:** **Workshop Visit & Direct Call Card** (`#0D1320`, `padding: 28px`, `border-radius: 16px`):
      - Primary & Secondary Click-to-Call buttons (`+91 97898 60286`, `+91 84281 86305`)
      - Full Pallava Garden address + `Copy Address` + Plus Code `X54C+4G`
      - Operating Hours table (`Mon–Sat 10:00 AM–9:00 PM`, `Sun 10:30 AM–9:00 PM`)
      - Google Maps preview card / embedded or static interactive coordinate card + `[Primary: Open Google Maps Directions]`.
  - **Tablet (`768×1024`):** Stacked 2 cards (Enquiry Summary on top, Visit & Direct Call below).
  - **Mobile (`390×844`):** Direct Call & Google Maps card placed **above or immediately accessible** alongside Enquiry Summary so urgent mobile users never scroll past a form to find the address/hours.

---

## Section 9 — Footer (`<footer>`) & Sticky Mobile Bar

- **Footer (All Viewports):**
  - Top row: Reimagined `<BlsLogo variant="stacked" />` + concise brand summary (`Old Pallavaram · Chennai`).
  - Middle row: 3 columns on desktop/tablet (1-col stacked on mobile): `Navigation`, `Contact & Hours`, `Areas Served` (Pallavaram, Tirusulam, Chromepet, Kovilambakkam, Madipakkam, Nanganallur, Pammal, Tambaram).
  - Bottom bar: Copyright + factual note (`Hours & 4.9★ (84 reviews) rating reflect Google Maps listing snapshot; all standard terms configurable.`).
- **Mobile Sticky Action Bar (`< 768px` only):**
  - Height: `64px` + `env(safe-area-inset-bottom)`.
  - 3 equal touch buttons (`min-height: 44px`): `Call` (`tel:+919789860286`) | `WhatsApp` (`wa.me/919789860286`) | `Directions` (Google Maps).
  - Behavior: Appears smoothly once `#hero` exits top viewport; hides cleanly when `#visit` enters viewport so it never overlaps form controls.
