# Phase 2 — Design Tokens, Spacing & Layout System Specification

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 2 — Design System Specification (Blueprint Only — Zero Code Written)  
> **Upstream Alignment:** Phase 1 `reconstruction-phase-1-design-direction.md`  
> **Tailwind Integration Target (Phase 3):** `src/app/globals.css` (`@theme inline`)

---

## 1. Token Architecture Philosophy

All styling across Light Mode (default) and Dark Mode (alternate) is governed by a three-layer CSS custom property hierarchy:

1. **Layer 1 — Primitive Tokens (`--raw-*`):** Immutable colour hex values, font families, spacing multiples (`4px` base), radii, border widths, shadows, motion curves, and z-index tiers. Components **never** reference Layer 1 directly.
2. **Layer 2 — Semantic Tokens (`--color-*`, `--shadow-*`, `--spacing-*`, `--radius-*`):** Role-based tokens swapped dynamically by `[data-theme="light"]` (default `:root`) and `[data-theme="dark"]`.
3. **Layer 3 — Component Tokens (`--nav-*`, `--btn-*`, `--card-*`, `--reveal-*`):** Scoped dimensions and states referencing Layer 2 + Layer 1.

### Approved Phase 1 Palette + Accessibility-Verified Extensions
Phase 1 approved core colours remain locked verbatim (`#F5F3EE`, `#FFFFFF`, `#182235`, `#657083`, `#2458D3`, `#35BDEB`, `#D6AD63`, `#0F8A5F`, `#101827`, `#162238`, `#F5F7FA`, `#B8C5D8`). Where strict WCAG 2.2 AA calculation identified borderline or failing combinations (documented in `reconstruction-phase-2-accessibility-specification.md`), the minimal hue-matched adjustments (`#0D7A54` for light WhatsApp solid button fill, `#525D70` for `<16px` muted text on `#F5F3EE`/`#EDEAE2`, `#0A6E94` / `#855E14` for small cyan/gold UI text on light backgrounds, and `#878379` / `#5F6E87` for `>=3.0:1` interactive form borders) are cleanly separated and explained below.

---

## 2. Layer 1 — Primitive Colour & Scale Tokens

### 2.1 Primitive Colour Palette
| Primitive Token | Hex Value | Origin |
|---|---|---|
| `--raw-alabaster-50` | `#FFFFFF` | Pure crisp white (Phase 1 approved) |
| `--raw-alabaster-100` | `#F5F3EE` | Warm Alabaster canvas (Phase 1 approved) |
| `--raw-alabaster-200` | `#EDEAE2` | Recessed warm tone |
| `--raw-alabaster-300` | `#DFDBD2` | Soft hairline border on light |
| `--raw-alabaster-400` | `#878379` | Accessible light interactive input border (`>=3.41:1`) |
| `--raw-slate-500` | `#657083` | Muted Slate on `#FFFFFF` (Phase 1 approved) |
| `--raw-slate-600` | `#525D70` | Deep Slate for small muted text on `#F5F3EE`/`#EDEAE2` |
| `--raw-navy-900` | `#182235` | Deep Charcoal/Navy ink (Phase 1 approved) |
| `--raw-obsidian-950` | `#0B111C` | Deep studio footer/reveal inset |
| `--raw-obsidian-900` | `#101827` | Deep Obsidian Dark canvas (Phase 1 approved) |
| `--raw-obsidian-800` | `#162238` | Dark Navy card surface (Phase 1 approved) |
| `--raw-obsidian-700` | `#1E2E4A` | Dark elevated input/hover surface |
| `--raw-obsidian-500` | `#5F6E87` | Accessible dark interactive input border (`>=3.08:1`) |
| `--raw-obsidian-text-100` | `#F5F7FA` | Dark primary ink (Phase 1 approved) |
| `--raw-obsidian-text-300` | `#B8C5D8` | Dark secondary ink (Phase 1 approved) |
| `--raw-cobalt-600` | `#2458D3` | Royal Cobalt brand primary (Phase 1 approved) |
| `--raw-cobalt-700` | `#1B46B0` | Cobalt hover/pressed state |
| `--raw-cobalt-300` | `#7AA7FF` | Dark text-safe cobalt link highlight |
| `--raw-cyan-400` | `#35BDEB` | Electric Cyan accent (Phase 1 approved) |
| `--raw-cyan-700` | `#0A6E94` | Light text-safe cyan signal (`5.16:1–5.72:1`) |
| `--raw-gold-400` | `#D6AD63` | Muted Precision Gold detail (Phase 1 approved) |
| `--raw-gold-700` | `#855E14` | Light text-safe gold accent (`5.25:1–5.82:1`) |
| `--raw-whatsapp-500` | `#0F8A5F` | Brand WhatsApp graphic dot / icon tone (Phase 1) |
| `--raw-whatsapp-600` | `#0D7A54` | WCAG AA adjusted WhatsApp button fill with `#FFFFFF` text (`5.34:1`) |
| `--raw-whatsapp-700` | `#0A6142` | WhatsApp hover/pressed dark emerald |
| `--raw-emerald-400` | `#10B981` | Dark mode WhatsApp highlight (`7.00:1` on `#101827`) |
| `--raw-amber-600` | `#B45309` | Light warning ink (`4.84:1` on `#FFFBEB`) |
| `--raw-amber-50` | `#FFFBEB` | Light warning fill |
| `--raw-amber-400` | `#FBBF24` | Dark warning ink (`9.53:1` on `#162238`) |
| `--raw-red-700` | `#B91C1C` | Light error ink (`5.91:1` on `#FEF2F2`) |
| `--raw-red-50` | `#FEF2F2` | Light error fill |
| `--raw-red-300` | `#FCA5A5` | Dark error ink (`8.38:1` on `#162238`) |

### 2.2 Spacing, Radii, Motion & Z-Index Primitives (`4px` / `8px` Foundation)
- **Spacing Scale (`1 unit = 4px`):**
  `space-1: 4px`, `space-2: 8px`, `space-3: 12px`, `space-4: 16px`, `space-5: 20px`, `space-6: 24px`, `space-8: 32px`, `space-10: 40px`, `space-12: 48px`, `space-16: 64px`, `space-20: 80px`, `space-24: 96px`.
- **Border Radii:**
  `--radius-xs: 4px` (keyboard kbd/tags), `--radius-sm: 8px` (buttons, inputs, small chips), `--radius-md: 12px` (inner callouts), `--radius-lg: 16px` (`--radius-card`, primary bento/service/enquiry cards), `--radius-xl: 20px` (Signature *Precision Reveal* frame), `--radius-pill: 9999px` (pills, status badges, toggle track).
- **Motion Primitives:**
  `--duration-fast: 160ms`, `--duration-normal: 240ms`, `--duration-slow: 480ms`, `--ease-studio: cubic-bezier(0.22, 1, 0.36, 1)`. Zero motion transitions when `@media (prefers-reduced-motion: reduce)` matches.
- **Z-Index Layers:**
  `z-base: 0`, `z-elevated: 10`, `z-sticky-bar: 40` (`MobileActionBar`), `z-header: 50` (`SiteHeader`), `z-drawer: 60` (`MobileDrawer`), `z-skip: 70` (skip-to-content link).

---

## 3. Layer 2 — Semantic Theme Mapping (Light Default vs. Dark Mode)

| Semantic Token | Light Mode (`:root` Default) | Dark Mode (`[data-theme="dark"]`) | Purpose |
|---|---|---|---|
| `--color-background` | `#F5F3EE` (`--raw-alabaster-100`) | `#101827` (`--raw-obsidian-900`) | Page canvas background |
| `--color-background-alt` | `#FFFFFF` (`--raw-alabaster-50`) | `#162238` (`--raw-obsidian-800`) | Alternating clean section bands |
| `--color-surface` | `#FFFFFF` (`--raw-alabaster-50`) | `#162238` (`--raw-obsidian-800`) | Primary cards & form panels |
| `--color-surface-recessed` | `#EDEAE2` (`--raw-alabaster-200`) | `#0B111C` (`--raw-obsidian-950`) | Nested chip wells, code/preview boxes |
| `--color-surface-elevated` | `#FFFFFF` (`--raw-alabaster-50`) | `#1E2E4A` (`--raw-obsidian-700`) | Hover surface, active drawer, dropdowns |
| `--color-surface-nav` | `rgba(245, 243, 238, 0.90)` | `rgba(16, 24, 39, 0.90)` | Frosted sticky header (`backdrop-filter: blur(10px)`) |
| `--color-surface-footer` | `#182235` *(anchored deep architectural band)* | `#0B111C` | Grounded footer |
| `--color-overlay-backdrop` | `rgba(24, 34, 53, 0.45)` | `rgba(5, 8, 15, 0.72)` | Mobile drawer backdrop scrim |
| `--color-text-primary` | `#182235` | `#F5F7FA` | Headings, body, primary button labels on light |
| `--color-text-secondary` | `#657083` (`>=16px`) / `#525D70` (`<16px` & on `#EDEAE2`) | `#B8C5D8` | Subtitles, supporting copy, meta |
| `--color-text-muted` | `#525D70` | `#94A3B8` | Hints, placeholders (`>=4.5:1` verified) |
| `--color-accent-primary` | `#2458D3` | `#2458D3` *(buttons)* / `#7AA7FF` *(text links)* | Brand action CTA & active links |
| `--color-accent-primary-hover` | `#1B46B0` | `#3572F0` | Interactive hover |
| `--color-accent-secondary` | `#0A6E94` *(text)* / `#35BDEB` *(strokes/signals)* | `#35BDEB` | Electric cyan signal highlights |
| `--color-accent-gold` | `#855E14` *(text)* / `#D6AD63` *(stars/borders)* | `#D6AD63` | Restrained precision detail |
| `--color-whatsapp-bg` | `#0D7A54` *(Hover: `#0A6142`)* | `#10B981` *(with `#101827` dark ink)* | WhatsApp primary conversion button |
| `--color-whatsapp-fg` | `#FFFFFF` | `#101827` | Label ink inside WhatsApp button |
| `--color-border` | `#DFDBD2` | `rgba(184, 197, 216, 0.16)` | Hairline structural card & section dividers |
| `--color-border-interactive` | `#878379` | `#5F6E87` | Form inputs, checkboxes, radio outlines (`>=3.0:1`) |
| `--color-focus-ring` | `#2458D3` (outer `3px`) | `#35BDEB` (outer `3px`) | Keyboard focus ring (`:focus-visible`) |
| `--color-success-bg` / `-fg` | `#ECFDF5` / `#0C7450` | `rgba(16, 185, 129, 0.14)` / `#10B981` | Validation & confirmation banner |
| `--color-warning-bg` / `-fg` | `#FFFBEB` / `#B45309` | `rgba(251, 191, 36, 0.14)` / `#FBBF24` | Urgent spill/hardware care note |
| `--color-error-bg` / `-fg` | `#FEF2F2` / `#B91C1C` | `rgba(252, 165, 165, 0.14)` / `#FCA5A5` | Empty enquiry / field error alert |
| `--color-disabled-bg` / `-fg` | `#EDEAE2` / `#525D70` | `#1E2E4A` / `#94A3B8` | Disabled controls (`opacity: 0.65`) |
| `--shadow-card` | `0 1px 2px rgba(24, 34, 53, 0.05)` | `0 1px 2px rgba(0, 0, 0, 0.35)` | Whisper-light card elevation |
| `--shadow-elevated` | `0 10px 28px -8px rgba(24, 34, 53, 0.08)` | `0 14px 32px -10px rgba(0, 0, 0, 0.55)` | Studio reveal panel / open drawer |

*(Note on `--color-surface-footer` in Light Mode: Dark Navy `#182235` matches `#182235` primary light-mode ink cleanly as a grounding architectural end-cap while displaying crisp `#F5F7FA` white links and the light-or-dark BLS stacked mark, maintaining continuity with both themes.)*

---

## 4. Layout Dimensions, Grid & Responsive Breakpoints

| Rule Token | Value / Rule | Notes |
|---|---|---|
| **Max Container Width** | `1280px` (`--layout-container-max: 1280px`) | Clean Apple/studio reading measure (slightly tighter than `1320px` so lines stay airy) |
| **Max Editorial Prose Width** | `60ch` (`~620px`) | Prevents eye fatigue on long descriptions |
| **Horizontal Gutters** | Mobile (`<640px`): `20px` · Tablet (`640–1023px`): `32px` · Desktop (`>=1024px`): `48px` | `padding-inline` consistent everywhere |
| **Section Vertical Padding (`--spacing-section`)** | Mobile: `56px` (`py-14`) · Tablet: `72px` (`py-18`) · Desktop: `88px` (`py-22`) | Calm breathing space without excessive mobile scroll bloat |
| **Card Internal Padding (`--spacing-card`)** | Mobile: `20px` (`p-5`) · Desktop: `28px` (`p-7`) | Comfortable touch & visual balance |
| **Grid Columns & Gaps** | Mobile `1 col` (`16px` gap) · Tablet `2–6 cols` (`20px` gap) · Desktop `12 cols` (`24px` gap) | All media/canvas grid cells enforce `minmax(0, 1fr)` |
| **Header Height** | Mobile: `64px` · Desktop (`>=768px`): `72px` | Single-row compact sticky header |
| **Target Breakpoints** | `sm: 640px`, `md: 768px` *(Mobile→Tablet)*, `lg: 1024px` *(Tablet→Desktop)*, `xl: 1280px`, `2xl: 1440px` | Intermediate range `768–1023px` tests nav wrapping explicitly |
| **Image Aspect Ratios** | Workshop cards: `4:3` (`width/height` explicit) · Service hero schematic: `16:10` · Signature 3D Studio: `4:3` mobile / `16:10` desktop | Eliminates layout shift (`CLS = 0.000`) |

---

## 5. Layer 3 — Key Component Tokens (`src/app/globals.css` Blueprint)

- `--btn-min-height-md: 44px` (`px-4`), `--btn-min-height-lg: 48px` (`px-6`), `--btn-radius: 8px`
- `--input-min-height: 44px`, `--input-radius: 8px`, `--input-padding-x: 14px`
- `--reveal-frame-bg: #101827` (shared signature contrast frame across Light & Dark modes, or `#F5F3EE` seamless studio shadow backdrop cleanly matched in Phase 4)
- `--mobile-bar-height: 64px` (plus `env(safe-area-inset-bottom)`)
- `--focus-outline: 3px solid var(--color-focus-ring); outline-offset: 2px;`
