# Phase 2 — Accessibility Specification & Contrast Verification (WCAG 2.2 AA)

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Target Standard:** **WCAG 2.2 Level AA** (`>= 4.5:1` normal text, `>= 3.0:1` large text `>=24px` or `18.66px bold`, `>= 3.0:1` interactive UI boundaries & focus rings)  
> **Calculation Method:** Relative luminance (`L = 0.2126R + 0.7152G + 0.0722B`) computed programmatically across every proposed colour pair.

---

## 1. Colour Contrast Audit — Light Mode (Default Theme)

| UI Element / Pair | Approved Phase 1 Pair | Computed Ratio | WCAG AA Target | Pass / Fail | Final Decision / Smallest Correction |
|---|---|---:|---:|---|---|
| Primary text `#182235` on Alabaster `#F5F3EE` | `#182235` / `#F5F3EE` | **14.36:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Primary text `#182235` on White card `#FFFFFF` | `#182235` / `#FFFFFF` | **15.92:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Primary text `#182235` on Recessed `#EDEAE2` | `#182235` / `#EDEAE2` | **13.24:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Secondary text `#657083` on White card `#FFFFFF` | `#657083` / `#FFFFFF` | **5.00:1** | 4.5:1 | **PASS (AA)** | Keep on White cards & large headings. |
| Secondary text `#657083` on Alabaster `#F5F3EE` | `#657083` / `#F5F3EE` | **4.51:1** | 4.5:1 | **EDGE PASS** | Safe for `>=16px`, tight on smaller UI. Prefer **`#576274`** (**5.56:1**) or **`#525D70`** for `<16px` labels. |
| Secondary text `#657083` on Recessed `#EDEAE2` | `#657083` / `#EDEAE2` | **4.16:1** | 4.5:1 | **FAIL** | **Correction:** Use **`#525D70`** on `#EDEAE2` (**5.53:1 PASS AA**) and as placeholder ink on `#FFFFFF` (**6.65:1 PASS AA**). |
| Link / Accent `#2458D3` on White `#FFFFFF` | `#2458D3` / `#FFFFFF` | **6.16:1** | 4.5:1 | **PASS (AA+)** | Keep for text links & icons on White. |
| Link / Accent `#2458D3` on Alabaster `#F5F3EE` | `#2458D3` / `#F5F3EE` | **5.55:1** | 4.5:1 | **PASS (AA+)** | Keep for text links & focus ring on Light canvas. |
| Primary Cobalt Button `#FFFFFF` on `#2458D3` | `#FFFFFF` / `#2458D3` | **6.16:1** | 4.5:1 | **PASS (AA+)** | Keep (`Hover #1B46B0` achieves **8.24:1**). |
| Electric Cyan `#35BDEB` text on `#FFFFFF` / `#F5F3EE` | `#35BDEB` / `#FFFFFF` | **2.18:1** (`1.97:1`) | 4.5:1 | **FAIL** | **Correction:** Reserve `#35BDEB` for graphical traces/fills with `#182235` dark ink (**7.30:1 PASS**); use deepened **`#0A6E94`** for cyan UI text on White (**5.72:1 PASS**) & Alabaster (**5.16:1 PASS**). |
| Precision Gold `#D6AD63` text on `#FFFFFF` / `#F5F3EE` | `#D6AD63` / `#FFFFFF` | **2.10:1** (`1.89:1`) | 4.5:1 | **FAIL** | **Correction:** Reserve `#D6AD63` for decorative stars/hairlines; use deepened **`#855E14`** for gold badge text on White (**5.82:1 PASS**) & Alabaster (**5.25:1 PASS**). |
| WhatsApp Button `#FFFFFF` on `#0F8A5F` | `#FFFFFF` / `#0F8A5F` | **4.36:1** | 4.5:1 | **FAIL** | **Correction:** Darken button background slightly to **`#0D7A54`** (**5.34:1 PASS AA**) or `#0C7450` (**5.79:1 PASS**); keep `#0F8A5F` strictly for graphical status dot / icons (`>=3:1`). |
| Warning Text `#B45309` on `#FFFBEB` / `#FFFFFF` | Extension | **4.84:1** / **5.02:1** | 4.5:1 | **PASS (AA)** | Clean light-mode warning banner. |
| Error Text `#B91C1C` on `#FEF2F2` / `#FFFFFF` | Extension | **5.91:1** / **6.47:1** | 4.5:1 | **PASS (AA+)** | Clean form validation alerts. |
| Input / Checkbox Border `#878379` on `#F5F3EE` / `#FFFFFF` | Extension | **3.41:1** / **3.78:1** | 3.0:1 | **PASS (UI)** | Use `#878379` on interactive form borders (`#DFDBD2` at `1.38:1` stays purely decorative on elevated `#FFFFFF` cards). |

---

## 2. Colour Contrast Audit — Dark Mode (Alternate Theme)

| UI Element / Pair | Dark Mode Pair | Computed Ratio | WCAG AA Target | Pass / Fail | Final Decision / Rule |
|---|---|---:|---:|---|---|
| Primary text `#F5F7FA` on Obsidian `#101827` | `#F5F7FA` / `#101827` | **16.55:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Primary text `#F5F7FA` on Dark Navy `#162238` | `#F5F7FA` / `#162238` | **14.82:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Secondary text `#B8C5D8` on Obsidian `#101827` | `#B8C5D8` / `#101827` | **10.17:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Secondary text `#B8C5D8` on Dark Navy `#162238` | `#B8C5D8` / `#162238` | **9.10:1** | 4.5:1 | **PASS (AAA)** | Keep as-is. |
| Muted / Placeholder `#94A3B8` on Elevated `#162238` | `#94A3B8` / `#162238` | **6.20:1** | 4.5:1 | **PASS (AA+)** | Readable form hints & placeholders. |
| Electric Cyan `#35BDEB` text on `#101827` / `#162238` | `#35BDEB` / `#101827` | **8.15:1** (`7.30:1`) | 4.5:1 | **PASS (AAA)** | Primary text link & focus ring colour in Dark Mode. |
| Inverted Cyan Button `#101827` on `#35BDEB` | `#101827` / `#35BDEB` | **8.15:1** | 4.5:1 | **PASS (AAA)** | Strong high-contrast action style. |
| Royal Cobalt text `#2458D3` on Dark Navy `#162238` | `#2458D3` / `#162238` | **2.58:1** | 4.5:1 | **FAIL** | **Guardrail:** Never place `#2458D3` text directly on Dark surfaces! Use **`#7AA7FF`** (**7.44:1**) or `#35BDEB` for dark links, and keep `#2458D3` purely for solid CTA fills with `#FFFFFF` ink (**6.16:1 PASS**). |
| Precision Gold `#D6AD63` on `#101827` / `#162238` | `#D6AD63` / `#101827` | **8.47:1** (`7.59:1`) | 4.5:1 | **PASS (AAA)** | Safe for badges, stars & icons in Dark Mode. |
| WhatsApp Button `#101827` on `#10B981` | `#101827` / `#10B981` | **7.00:1** | 4.5:1 | **PASS (AAA)** | Preferred dark WhatsApp button combo (`#FFFFFF` on `#0F8A5F` is `4.36:1` fail). |
| WhatsApp Link `#10B981` on `#101827` / `#162238` | `#10B981` / `#101827` | **7.00:1** (`6.27:1`) | 4.5:1 | **PASS (AA+)** | Clean status & footer WhatsApp ink. |
| Warning `#FBBF24` / Error `#FCA5A5` on `#162238` | Extension | **9.53:1** / **8.38:1** | 4.5:1 | **PASS (AAA)** | Clear validation alerts. |
| Dark Form Input Border `#5F6E87` on `#101827` / `#162238` | Extension | **3.44:1** / **3.08:1** | 3.0:1 | **PASS (UI)** | Crisp interactive field boundaries in Dark Mode. |

---

## 3. Keyboard, Screen Reader, Focus, Touch & Motion Standards

### 3.1 Keyboard Navigation & Focus Order
- **Global Skip Link:** First tab stop on every page jumps directly to `#main-content`.
- **Logical Tab Flow:** Header (`Logo` → `5 Nav Links` → `Theme Toggle` → `CTAs`) → Hero CTAs → Services → Enquiry Tabs/Chips/Inputs/Submit → *The Precision Reveal* (`View Toggle` → `5 Zone Tabs` → `Action`) → Map Loader / Directions → FAQ Triggers → Footer Links.
- **Tablists (`EnquiryBuilder` & `PrecisionReveal`):** Roving `tabIndex={active ? 0 : -1}`, `ArrowLeft`/`ArrowRight`/`Home`/`End` focus movement + immediate panel sync.
- **Mobile Drawer Overlay:** `Escape` closes drawer cleanly and restores focus to `#mobile-nav-trigger`; outside scrim click closes safely.
- **Focus Visibility:** Uniform `outline: 3px solid var(--color-focus-ring); outline-offset: 2px;` on `:focus-visible` across buttons, links, inputs, tabs, and accordions — zero `outline: none` suppression.

### 3.2 Screen Reader & ARIA Requirements
- **Unique Landmarks & IDREFs:** `<header>`, `<main id="main-content">`, `<nav aria-label="Primary navigation">`, `<nav aria-label="Breadcrumb">`, `<footer>`; every `<section aria-labelledby="...">` MUST match a rendered `id` inside `SectionHeading`.
- **Theme Toggle:** Announces current pressed state (`aria-pressed`) + next action label (*"Switch to dark theme"* / *"Switch to light theme"*).
- **Forms:** Every `<input>` / `<textarea>` binds an explicit `<label htmlFor>`, meaningful `name` + `autoComplete`, and `role="alert"` error container receiving `focus()` on empty submit.
- **Live Feedback:** `CopyButton` and `"Prepare WhatsApp"` emit status updates inside a single `aria-live="polite"` node.
- **Images & Schematics:** Workshop photos carry clear factual `alt` descriptions; purely decorative icons carry `aria-hidden="true"`.
- **3D Experience & Fallback:** Interactive `<Canvas>` provides `aria-label` description plus full synchronized HTML tab controls and a screen-reader summary inside the accompanying detail panel.

### 3.3 Touch Target Hygiene (`>= 44 × 44 px`, WCAG 2.2 SC 2.5.8 & Ergonomic Target)
- Every interactive button, mobile header icon button, theme toggle, sticky dock action, device/zone tab, FAQ row, and standalone metadata phone/location link enforces `min-h-[44px]` (`min-w-[44px]` for icon buttons) and `>= 8px` gap between adjacent targets — explicitly eliminating the live site's `16px`-tall hero text links and `40px` device tabs.
- Form text inputs use `font-size >= 16px` on `<768px` to prevent iOS automatic viewport zoom.

### 3.4 Motion & Vestibular Safety (`prefers-reduced-motion: reduce`)
- Animations affect GPU-friendly `transform` and `opacity` only (`<= 240ms` UI, `<= 550ms` 3D reveal), zero flashing (`>3 Hz` prohibited), zero parallax scroll-jacking.
- Under `prefers-reduced-motion: reduce`: Hero/3D canvas disables gentle float and snaps camera/lid angles immediately; CSS transitions collapse to `0.01ms`.

---

## 4. Phase 3–6 Accessibility Verification Checklist
- [ ] Computed contrast check passes cleanly (`0` violations in axe-core / Lighthouse Desktop & Mobile across Light & Dark themes).
- [ ] All `<section aria-labelledby>` match live heading `id`s.
- [ ] Keyboard-only journey completes navigation, theme switch, enquiry creation, *Precision Reveal* inspection, map toggle, and FAQ expansion with visible focus rings.
- [ ] Every mobile clickable target at `390×844` measures `>= 44px` vertically.
