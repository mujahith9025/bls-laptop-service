# Phase 5 — Performance & Bundle Isolation Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*

---

## 1. Production Build & Chunk Measurements

Measured directly from `.next/static/chunks/` following `npm run build` (`Next.js 16.5.1 Turbopack`, `15/15` static routes prerendered):

| Async / Static Chunk | Raw Size | Role & Isolation Guarantee |
|---|---:|---|
| `39dqxm99rek5r.js` | `538.86 KB` | **Dedicated Lazy Three.js Chunk** (`PrecisionReveal3D` + `three@0.187.0` `WebGLRenderer`). Loaded ONLY via `next/dynamic(..., { ssr: false })` when desktop/tablet visitor scrolls near `/#precision-reveal`. |
| `1gyf99v0xm-hn.js` | `223.95 KB` | Framework / React runtime chunk |
| `3s36tl2-_917d.js` | `161.74 KB` | Core Next.js client chunk |
| `0cz1d0mv5g_q7.js` | `109.96 KB` | Shared application vendor chunk |

**Verified via `Select-String` on `.next/static/chunks/*.js`:** `WebGLRenderer` appears exclusively inside `39dqxm99rek5r.js`.

---

## 2. Safeguards Implemented

1. **Zero 3D on Inner Routes:** Playwright verified `page.locator("canvas").count() === 0` across all 8 inner routes (`/services`, `/services/*`, `/about`, `/contact`).
2. **Zero 3D on Homepage Initial Paint:** Playwright verified `page.locator("canvas").count() === 0` on `/` above the fold before scrolling down to Section 05 (`IntersectionObserver` with `220px` rootMargin).
3. **Mobile Protection:** Mobile widths (`< 768px`) default to lightweight static layer diagram (`PrecisionRevealFallback`) with opt-in 3D launch button (`reveal-launch-3d`).
4. **GPU Efficiency:** DPR clamped (`<= 1.75` desktop, `<= 1.35` mobile), demand-driven RAF halts when settled or tab-hidden, and full geometry/material/renderer disposal on route navigation.

> *Note on Lighthouse:* Full CLI Lighthouse runs were not invoked separately; static Next.js production prerendering, lazy chunk isolation, and headless Chromium E2E checks served as empirical verification in this phase.
