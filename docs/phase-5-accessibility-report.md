# Phase 5 — Accessibility Report

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. Semantic Landmarks, Headings & Navigation

- **Single `<h1>` Per Page:** Verified on `/`, `/services`, all five `/services/*` category pages, `/about`, and `/contact`, paired with logical `<h2>` and `<h3>` sections.
- **Skip Link:** Global skip-to-content link (`<a href="#main-content">`) in `src/app/layout.tsx` reveals visibly on keyboard focus.
- **Landmarks & Breadcrumbs:** Semantic `<header>`, `<nav aria-label="Primary navigation">`, `<nav aria-label="Breadcrumb">` (`aria-current="page"` on active item), `<main id="main-content">`, `<aside>`, and `<footer>`.
- **Keyboard Drawer Controls (`SiteHeader.tsx`):** Mobile navigation button declares `aria-expanded` + `aria-controls="mobile-nav-drawer"`, supports `Escape` key dismissal, and respects focus order.

---

## 2. Interactive Controls, Forms & Reduced Motion

- **Accessible Accordions (`FaqAccordion.tsx`):** Every FAQ toggle uses native `<button type="button">` with `aria-expanded`, `aria-controls`, minimum `56px` vertical tap height, and `role="region"`.
- **Accessible Multi-Device Triage (`EnquiryBuilder.tsx`):** Uses `role="tablist"` / `role="tab"` / `aria-selected`, explicit `<label htmlFor>` bindings on all text inputs/textareas, accessible `role="alert"` validation feedback when empty, and `aria-live="polite"` status feedback on prepare/copy actions (`CopyButton.tsx`).
- **3D & Motion Safeguards Preserved:**
  - Keyboard arrow navigation (`ArrowRight` / `ArrowLeft` tested cleanly in Playwright) across all 8 hardware anatomy tabs (`ComponentSelector.tsx`).
  - `prefers-reduced-motion` (`useReducedMotion`) snaps 3D transforms immediately, falls back to an `IntersectionObserver` scroll handler in `LaptopScrollTimeline.tsx`, disables idle thermal particle cues (`AirflowCue.tsx`), and clamps CSS transition/animation durations (`src/app/globals.css`).
  - WebGL disabled/lost environments render `<LaptopFallback>` cleanly with all business copy, module tabs, and contact CTAs intact.
- **Touch Targets & Focus Rings:** Interactive buttons enforce `min-h-[44px]` (`min-h-[48px]` on primary actions) across desktop/mobile and visible `2px solid #22B8F0` focus rings via `:focus-visible`.
