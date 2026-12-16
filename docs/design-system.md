# BLS Laptop Service — Design System & Tailwind v4 Mapping

> **Phase:** 2 — Design System Specification  
> **Token Source of Truth:** [docs/design-tokens.json](./design-tokens.json)  
> **Note:** No CSS or application files are written in Phase 2; this document specifies exact Phase 3 CSS and Tailwind CSS v4 mappings.

---

## 1. Design Principles

1. **Precision Over Ornament:** Every hairline border, badge, and spacing step reflects technical discipline. No decorative clutter, no card-inside-card nesting, no random gradients.
2. **Dark/Light Narrative Contrast:** Dark Obsidian (`#060911`) frames 3D hardware and direct workshop conversion; Crisp Alabaster (`#F4F6FA`) frames scannable trust proof, confirmed service lists, and transparent repair steps.
3. **Token-Only Styling:** Zero hardcoded hex values or font-family strings inside React components; all styling consumes semantic or component CSS custom properties mapped into Tailwind CSS v4.
4. **Accessible First Paint:** Headlines, service categories, and Click-to-Call / WhatsApp CTAs render immediately in SSR HTML without waiting for WebGL hydration.

---

## 2. Three-Layer Token Architecture

| Layer | Purpose | Example Tokens |
|---|---|---|
| **Layer 1: Primitive** | Raw immutable palette, spacing, type, radius, duration, and 3D hardware material colors. | `--primitive-color-obsidian-950`, `--primitive-color-cobalt-800`, `--primitive-space-6` |
| **Layer 2: Semantic** | Role-based aliases assigning dark/light canvas, surface, text, brand, and interactive meaning. | `--color-bg-primary`, `--color-surface-elevated`, `--color-brand-highlight`, `--motion-ease-premium` |
| **Layer 3: Component** | Scoped UI dimensions and component styling hooks referencing Semantic + Primitive layers. | `--navbar-height-desktop`, `--anatomy-panel-max-width`, `--mobile-bar-height` |

---

## 3. Tailwind CSS v4 Mapping Plan (For Phase 3 `src/app/globals.css`)

Tailwind CSS v4 uses CSS-first `@theme` configuration rather than `tailwind.config.js`. In Phase 3, `docs/design-tokens.json` maps directly into `src/app/globals.css` as follows:

```css
/* Phase 3 Blueprint Only — Do Not Create Yet */
:root {
  color-scheme: dark;
  /* Primitive & Semantic CSS custom properties generated/mirrored from docs/design-tokens.json */
  --bg-primary: #060911;
  --bg-secondary: #0D1320;
  --bg-light: #F4F6FA;
  --surface-dark: #0D1320;
  --surface-dark-elevated: #151E30;
  --surface-light-card: #FFFFFF;
  --text-on-dark: #F4F6FA;
  --text-on-dark-muted: #9AA8C0;
  --text-on-light: #0B1220;
  --text-on-light-muted: #475569;
  --brand-cobalt: #0D4A8F;
  --brand-cobalt-interactive: #1D6FD1;
  --brand-cyan: #0095D9;
  --brand-cyan-bright: #22B8F0;
  --brand-gold: #F2C924;
  --brand-gold-light-ui: #9A7400;
  --border-dark: #1E293B;
  --border-light: #DCE3EE;
  --container-max: 1320px;
}

@theme inline {
  --color-obsidian: var(--bg-primary);
  --color-slate-deep: var(--bg-secondary);
  --color-alabaster: var(--bg-light);
  --color-cobalt: var(--brand-cobalt);
  --color-cobalt-action: var(--brand-cobalt-interactive);
  --color-cyan-signal: var(--brand-cyan);
  --color-cyan-bright: var(--brand-cyan-bright);
  --color-gold-precision: var(--brand-gold);
  --color-gold-deep: var(--brand-gold-light-ui);
  --font-display: var(--font-space-grotesk), system-ui, sans-serif;
  --font-sans: var(--font-plus-jakarta), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), monospace;
}
```

### Font Loading Strategy (`next/font/google`)
- Load `Space_Grotesk`, `Plus_Jakarta_Sans`, and `JetBrains_Mono` via `next/font/google` in `src/app/layout.tsx`, exposing `--font-space-grotesk`, `--font-plus-jakarta`, and `--font-jetbrains-mono` with `display: "swap"` so zero network-blocking font waterfalls occur.

---

## 4. Typography Scale & Hierarchy

| Role | Font Family | Weight | Desktop (`>=1024px`) | Mobile (`390px`) | Line Height | Tracking | Max Width |
|---|---|---|---|---|---|---|---|
| **Hero Display (`h1`)** | `Space Grotesk` | `700` | `clamp(2.5rem, 4.4vw, 3.75rem)` (`40–60px`) | `2.125rem` (`34px`) | `1.06` | `-0.03em` | `14ch` |
| **Section Heading (`h2`)** | `Space Grotesk` | `600` | `clamp(1.875rem, 3vw, 2.625rem)` (`30–42px`) | `1.625rem` (`26px`) | `1.14` | `-0.02em` | `24ch` |
| **Subheading (`h3`)** | `Space Grotesk` | `600` | `1.25rem–1.5rem` (`20–24px`) | `1.125rem` (`18px`) | `1.25` | `-0.01em` | `32ch` |
| **Lead / Hero Supporting** | `Plus Jakarta Sans` | `400` | `1.125rem` (`18px`) | `1rem` (`16px`) | `1.55` | `0` | `48ch` |
| **Body Copy** | `Plus Jakarta Sans` | `400` | `1rem` (`16px`) | `0.9375rem` (`15px`) | `1.6` | `0` | `64ch` |
| **Supporting / Caption** | `Plus Jakarta Sans` | `500` | `0.875rem` (`14px`) | `0.875rem` (`14px`) | `1.5` | `0` | `56ch` |
| **Navigation Link** | `Plus Jakarta Sans` | `500` | `0.9375rem` (`15px`) | `1rem` (`16px` drawer) | `1.2` | `0` | — |
| **Button Label** | `Plus Jakarta Sans` | `600` | `0.9375rem` (`15px`) | `0.9375rem` (`15px`) | `1.1` | `0` | — |
| **Technical / Module Tag** | `JetBrains Mono` | `500` | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `1.3` | `+0.04em` | — |
| **Phone / Plus Code / Hours** | `JetBrains Mono` | `500` | `0.875rem–1rem` (`14–16px`) | `0.875rem` (`14px`) | `1.4` | `0` (`tabular-nums`) | — |

### Typography Discipline Rules
- **Single `<h1>`:** Only the Hero headline uses `<h1>`; all major sections use `<h2>` and sub-cards `<h3>`.
- **No Giant Fold-Breaking Hero Type:** Hero `<h1>` is deliberately capped at `60px` max so headline + 1 supporting sentence + primary CTAs fit comfortably inside `1280×800`.
- **No Roman-Italic Split Gimmicks:** Never force one italic word inside a roman `h1`/`h2`.
- **No `text-wrap` Widows:** Apply `text-wrap: balance` on `h1`–`h3` and `text-pretty` on body paragraphs.

---

## 5. Spacing, Layout & Responsive Breakpoints

### Spacing Scale (4px Base)
`4px (1)`, `8px (2)`, `12px (3)`, `16px (4)`, `24px (6)`, `32px (8)`, `48px (12)`, `64px (16)`, `80px (20)`, `96px (24)`, `128px (32)`.

### Container & Overflow Rules
- **Max Container Width:** `1320px` centered with responsive horizontal gutters (`20px` mobile, `32px` tablet, `48px` desktop).
- **Root Overflow:** `overflow-x: clip` on `html, body` (never `100vw` or `overflow-x: hidden` on scroll-sticky parents).
- **Grid Tracks:** Media/3D canvas grid columns must use `minmax(0, 1fr)` with `min-w-0` on flex children.

### Breakpoints
| Name | Width | Target Device & Layout Shift |
|---|---|---|
| **Mobile** | `< 768px` (tested at `390×844`) | Single-column flow, native touch scroll, compact top 3D viewer, sticky bottom Call/WhatsApp/Maps bar. |
| **Tablet** | `768px – 1023px` (tested at `768×1024`) | 2-column service & triage grids, top/bottom split anatomy layout, full header links or compact menu. |
| **Laptop** | `1024px – 1399px` (tested at `1280×800`) | Asymmetric 12-column Hero (5-col copy + 7-col 3D bench) guaranteed above the fold at `800px` height. |
| **Desktop** | `>= 1400px` (tested at `1440×900` & `1920px`) | Generous outer gutters; content capped at `1320px`. |

---

## 6. Component Design Principles & Contrast Audit

### Component Rules
- **Buttons:** Explicit `min-height: 44px` (`48px` primary), visible `:focus-visible` `3px` cyan ring (`#22B8F0`), `touch-action: manipulation`, never `transition: all` (animate only `transform`, `background-color`, `border-color`, `opacity`).
- **Cards:** Flat elevation with `1px` border (`#1E293B` on dark, `#DCE3EE` on light). Never nest a bordered card inside another bordered card.
- **Icons:** Custom thin-stroke SVG technical icons (`1.5px` stroke); zero emoji icons anywhere.
- **Interactive Controls:** Semantic `<button type="button">` for actions/tabs and `<a href>` for navigation/`tel:`/`wa.me`/`maps`.

### Contrast Verification Summary (WCAG 2.1 AA/AAA)
| Pair | Contrast Ratio | Result |
|---|---|---|
| `#F4F6FA` on `#060911` (Primary text on dark) | `~17.6:1` | Pass (AAA) |
| `#9AA8C0` on `#060911` (Muted text on dark) | `~7.4:1` | Pass (AAA) |
| `#22B8F0` on `#060911` (Cyan highlight on dark) | `~8.9:1` | Pass (AAA) |
| `#F2C924` on `#060911` (Gold accent on dark) | `~12.6:1` | Pass (AAA) |
| `#FFFFFF` on `#1D6FD1` (Primary button on dark) | `~4.9:1` | Pass (AA) |
| `#060911` on `#22B8F0` (Bright Cyan CTA button) | `~8.9:1` | Pass (AAA) |
| `#0B1220` on `#F4F6FA` (Primary text on light) | `~17.2:1` | Pass (AAA) |
| `#475569` on `#F4F6FA` (Secondary text on light) | `~6.9:1` | Pass (AA+) |
| `#9A7400` on `#FFFFFF` (Deep Gold on light) | `~4.6:1` | Pass (AA Large & UI/Body) |

---

## 7. Accessibility Standards
- Full keyboard reachability (`Tab` / `Shift+Tab` / `ArrowLeft`–`ArrowRight` across anatomy & device tabs).
- Visible `:focus-visible` rings never obscured by the sticky header or sticky mobile bar (`scroll-margin-top: 88px` on section anchors).
- `aria-live="polite"` announcement when copying the enquiry summary or address, and when switching selected 3D laptop anatomy parts.
- Complete `prefers-reduced-motion: reduce` fallback disabling scroll-scrubbed 3D animation, smooth scroll, and idle hover drift.
