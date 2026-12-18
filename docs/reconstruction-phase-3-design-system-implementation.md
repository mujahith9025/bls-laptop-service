# Phase 3 — Design System Implementation Record

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 3 — Core Design System Implementation  
> **Source Alignment:** `docs/reconstruction-phase-2-design-tokens.md`, `docs/reconstruction-phase-2-typography-system.md`, `docs/reconstruction-phase-2-component-library.md`

---

## 1. Three-Layer Token Architecture (`src/app/globals.css`)

1. **Layer 1 (`--raw-*` Primitives):** Immutable Light palette (`#F5F3EE`, `#FFFFFF`, `#EDEAE2`, `#DFDBD2`, `#878379`, `#182235`, `#657083`, `#525D70`), Dark palette (`#101827`, `#162238`, `#1E2E4A`, `#0B111C`, `#5F6E87`, `#F5F7FA`, `#B8C5D8`, `#94A3B8`), brand/signal colours (`#2458D3`, `#1B46B0`, `#7AA7FF`, `#35BDEB`, `#0A6E94`, `#D6AD63`, `#855E14`), WhatsApp emerald (`#0D7A54`, `#0A6142`, `#0F8A5F`), and status colours, alongside radii and studio motion primitives (`--ease-studio: cubic-bezier(0.22, 1, 0.36, 1)`).
2. **Layer 2 Semantic Tokens:**
   - `:root` sets **Light Mode (`color-scheme: light`)** defaults cleanly (`--color-background: #F5F3EE`, `--color-surface: #FFFFFF`, `--color-text-primary: #182235`, `--color-border-interactive: #878379`, `--color-whatsapp-bg: #0D7A54` with `#FFFFFF` ink).
   - `[data-theme="dark"]` maps an independent **Dark Mode (`color-scheme: dark`)** studio palette (`--color-background: #101827`, `--color-surface: #162238`, `--color-surface-elevated: #1E2E4A`, `--color-text-primary: #F5F7FA`, `--color-text-secondary: #B8C5D8`, `--color-accent-link: #7AA7FF`, `--color-focus-ring: #35BDEB`, `--color-whatsapp-bg: #0D7A54` with crisp `#FFFFFF` ink).
3. **Tailwind CSS v4 `@theme inline` & Layer 3 Component Tokens:** Mapped `--color-canvas`, `--color-surface`, `--color-surface-recessed`, `--color-ink`, `--color-ink-secondary`, `--color-ink-muted-ui`, `--color-brand`, `--color-brand-link`, `--color-signal`, `--color-gold-text`, `--color-whatsapp-fill`, `--color-whatsapp-ink`, `--color-hairline`, `--color-field-border`, and `--color-ring`, while keeping legacy Phase 4/5 aliases intact until Phases 4–5 rebuild inner sections.

---

## 2. Typography Implementation (`src/app/layout.tsx`, `src/app/globals.css`)

- Loaded via `next/font/google` (`display: "swap"`): `Space Grotesk` (`500, 600, 700` -> `--font-display`), `Plus Jakarta Sans` (`400, 500, 600, 700` -> `--font-sans`), and `JetBrains Mono` (`400, 500` -> `--font-mono`).
- Zero layout shift on webfont swap; headings (`h1`–`h4`) default to `Space Grotesk` with `text-wrap: balance`, body to `Plus Jakarta Sans` with `text-wrap: pretty`, and numeric tables/phone numbers enforce `font-variant-numeric: tabular-nums`.

---

## 3. Shared Brand, Layout & UI Components Implemented

| Component | File | Key Features Built |
|---|---|---|
| `BlsMark` & `BlsLogo` | `src/components/brand/BlsMark.tsx`, `BlsLogo.tsx` | Preserved slanted `BLS` monogram + 4-device wireframe; added `tone="auto" \| "light" \| "dark" \| "mono"` using dynamic theme CSS variables so SVG cutouts adapt cleanly across Light & Dark backgrounds. |
| `ThemeProvider` & `ThemeToggle` | `src/components/theme/ThemeProvider.tsx`, `ThemeToggle.tsx` | `useSyncExternalStore` + `storage` & custom event sync; renders accessible `44×44 px` icon toggle (`aria-pressed`, dynamic `"Switch to dark mode"` / `"Switch to light mode"`) and labeled mobile drawer control. |
| `SiteHeader` | `src/components/layout/SiteHeader.tsx` | 5 links (`Home`, `Services`, `About`, `How It Works`, `Contact`), single-row responsive fit (`768px`–`1440px+` without `942px` label collapse), `ThemeToggle`, WhatsApp & Contact CTAs, mobile phone trigger, and accessible `<div role="dialog">` drawer with `1`-col symmetrical service list, `Escape` closing, and automatic focus restoration to menu button. |
| `SiteFooter` & `MobileActionBar` | `src/components/layout/SiteFooter.tsx`, `MobileActionBar.tsx` | Semantic `--color-surface-footer` anchor (`#182235` Light / `#0B111C` Dark), safe-area mobile bottom bar (`Call` / `WhatsApp` / `Directions`) with `>=44px` tap targets. |
| `ActionButton` / `ActionLink` | `src/components/ui/Button.tsx` | 6 theme-aware variants (`primary`, `secondary`, `outline`, `whatsapp`, `ghost`, `icon`), `md`/`lg` (`44px`/`48px`), `loading` spinner (`aria-busy`), and accessible disabled styling. |
| `SectionHeading`, `TechnicalLabel`, `Breadcrumb` | `src/components/ui/SectionHeading.tsx`, `TechnicalLabel.tsx`, `Breadcrumb.tsx` | Guaranteed `id` support (`headingId`), `align="left" \| "center"`, `headingAs="h2" \| "h3"`, `tone="auto" \| "dark" \| "light"` preserving existing pages while defaulting cleanly for upcoming Phase 4–5 pages. |
| `FormPrimitives` | `src/components/ui/FormPrimitives.tsx` | `FieldLabel`, `FieldHelper`, `FieldError` (`role="alert"`), `TextInput`, `TextArea`, `SelectInput`, `CheckboxField`, `RadioGroup` enforcing `#878379` (Light) / `#5F6E87` (Dark) field borders, `>=44px` height, `16px` mobile font sizing, and wired `aria-describedby` / `aria-invalid`. |
