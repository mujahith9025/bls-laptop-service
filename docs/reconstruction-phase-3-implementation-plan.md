# Phase 3 — Core Design System Implementation Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 3 — Core Design System & Shared Website Foundations  
> **Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. Repository & Baseline Audit

- **Stack (`package.json`):** Next.js `16.5.1` (App Router + Turbopack), React `19.3.1`, TypeScript `5.8.0`, Tailwind CSS `4.3.5` (`@tailwindcss/postcss`), `lucide-react` `1.91.0`, `@vercel/analytics`, `@vercel/speed-insights`, `@playwright/test` `1.66.0`.
- **Available Scripts:** `npm run dev`, `npm run build`, `npm run start`, `npm run lint` (`eslint`), `npm run typecheck` (`tsc --noEmit`), `npm run test:e2e` (`playwright test`).
- **Existing Shared Components Inspected:**
  - `src/app/globals.css`: Currently hardcodes `color-scheme: dark` and Obsidian `#060911` background/theme tokens.
  - `src/app/layout.tsx`: Loads `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` cleanly via `next/font/google` (`display: "swap"`), injects LocalBusiness JSON-LD and skip link, hardcodes dark `themeColor` (`#060911`) and `bg-obsidian text-ink-light` body classes.
  - `src/components/brand/BlsMark.tsx` & `BlsLogo.tsx`: Crisp geometric `BLS` monogram + 4-device outline, but `BlsMark` hardcodes `fill="#060911"` knockout boxes inside device shapes (incompatible with `#F5F3EE`/`#FFFFFF` Light Mode).
  - `src/components/layout/SiteHeader.tsx`: Collapses desktop WhatsApp button label prematurely between `md` (`768px`) and `lg` (`1024px`) (e.g., `942px`), renders asymmetrical `grid-cols-2` 5-category list inside mobile drawer, has no `ThemeToggle`.
  - `src/components/layout/SiteFooter.tsx` & `MobileActionBar.tsx`: Hardcoded dark tokens instead of Light-Default + Dark-Studio token parity.
  - `src/components/ui/Button.tsx` & `SectionHeading.tsx`: Missing `outline` variant, icon/disabled/loading states, centered heading alignment, and `tone="auto"` dual-theme adaptation; zero form primitives module exists yet.

---

## 2. Architecture & Reuse Strategy

1. **Non-Destructive Dual-Layer Token Strategy (`globals.css`):**
   - Author the exact Phase 2 Layer 1 (`--raw-*`), Layer 2 Light Default (`:root`) & Independent Dark Studio (`[data-theme="dark"]`), and Layer 3 Component CSS variables (`--navbar-height-*`, `--button-radius`, `--input-border`, etc.).
   - Map all new semantic tokens into Tailwind CSS v4 `@theme inline` (`canvas`, `surface`, `surface-recessed`, `surface-elevated`, `surface-footer`, `ink`, `ink-secondary`, `ink-muted-ui`, `brand`, `brand-hover`, `brand-link`, `signal`, `signal-text`, `gold`, `gold-text`, `whatsapp-fill`, `whatsapp-ink`, `hairline`, `field-border`, `ring`) **while preserving existing legacy token names** (`obsidian`, `alabaster`, `slate-deep`, `cobalt`, `ink-light`, `ink-dark`, `border-dark`, `border-light`, `whatsapp`) so untouched Phase 4–5 page sections and all existing Playwright E2E checks remain 100% functional during Phase 3.
2. **Zero-FOUC Theme Engine:**
   - Pre-paint blocking inline `<script>` in `RootLayout` `<head>` (`suppressHydrationWarning` on `<html>`) reads `localStorage.getItem("bls-theme")` safely inside `try/catch`; strictly falls back to `"light"` on first visit regardless of OS preference.
   - `ThemeProvider` (`useSyncExternalStore` + `CustomEvent` + `storage` listener) prevents hydration mismatches and React ESLint `setState-in-effect` warnings.
3. **File-Level Scope (Strictly Bounded to Phase 3):**
   - Create: `src/components/theme/ThemeProvider.tsx`, `src/components/theme/ThemeToggle.tsx`, `src/components/ui/FormPrimitives.tsx`, `tests/phase3-design-system.spec.ts`.
   - Update: `src/app/globals.css`, `src/app/layout.tsx`, `src/components/brand/BlsMark.tsx`, `src/components/brand/BlsLogo.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/layout/MobileActionBar.tsx`, `src/components/ui/Button.tsx`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/TechnicalLabel.tsx`, `src/components/ui/Breadcrumb.tsx`.
   - Leave untouched: `src/app/page.tsx`, `src/components/sections/*` (except where shared `ActionLink`/`Button`/`SectionHeading` props remain backwards-compatible), inner service pages, `CustomPcConfigurator`, and `EnquiryBuilder`.

---

## 3. Risks & Mitigations
- **CSP Inline Script Risk:** Verify `next.config.ts` permits `'unsafe-inline'` scripts cleanly without browser console violations. Confirmed present in `next.config.ts`.
- **Legacy Contrast Regressions:** Keep `Button` (`primary`, `secondary`, `whatsapp`), `MobileActionBar`, and `SiteHeader` using Phase 2 accessibility-checked `#0D7A54` (Light WhatsApp), `#10B981` + `#101827` (Dark WhatsApp), `#878379` / `#5F6E87` (`>=3.0:1` interactive form borders).
- **SSR Hydration Warning:** Use `suppressHydrationWarning` on `<html>` + external-store subscription in `ThemeProvider` so server HTML matches client first render seamlessly.
