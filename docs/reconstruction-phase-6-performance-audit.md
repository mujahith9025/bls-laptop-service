# Phase 6 — Performance & Bundle Audit Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Measurements Source:** Local production `npm run start` server (`Next.js 16.5.1` Turbopack build) + Playwright `PerformanceObserver` Web Vitals (`tests/phase6-production-audit.spec.ts`) + `.next/static/chunks/` inspection.

---

## 1. Empirical Performance & Web Vitals Results (`/`)

| Metric | Observed Measurement | Target | Result |
|---|---:|---:|---|
| **LCP (`largest-contentful-paint`)** | **`280 ms`** | `<= 2500 ms` | **Passed** |
| **CLS (`layout-shift`)** | **`0`** | `<= 0.1` | **Passed** |
| **DOM Interactive (`domInteractive`)** | **`105 ms`** | Fast load | **Passed** |
| **Initial JS Requests (Hero)** | **`13` scripts / `195.8 KB` transferred** | Lean critical path | **Passed** |
| **Hero WebGL `<canvas>` Count** | **`0`** | Deferred until Section 05 | **Passed** |
| **Inner Routes `<canvas>` Count** | **`0`** on all `8` inner routes | Zero 3D leakage | **Passed** |

> *Tooling note:* Standalone `lighthouse` CLI was not installed in PATH on this machine; Core Web Vitals (`LCP`, `CLS`), script transfer size, and chunk breakdown were measured directly via Chromium PerformanceObserver & `PerformanceResourceTiming` APIs against the production `next start` server.

---

## 2. Production Static Chunk Composition (`.next/static/chunks/`)

Top static JavaScript chunks after the final build:
1. `1_q4tluat148q.js` — `538.88 KB` (Dedicated lazy `three@0.187.0` + `PrecisionReveal3D` async chunk; never loaded at homepage top paint or on `/services/*`, `/about`, `/contact`)
2. `1gyf99v0xm-hn.js` — `223.95 KB` (React / framework runtime)
3. `3s36tl2-_917d.js` — `161.74 KB` (Next.js router/client runtime)
4. `0cz1d0mv5g_q7.js` — `109.96 KB` (Shared client UI bundle)

---

## 3. Image Assets Audit (`public/images/workshop/`)

| File | File Size | Used On | Notes |
|---|---:|---|---|
| `motherboard-heatpipe-bench.jpg` | `229.8 KB` | `/`, `/services`, `/services/laptop-repair`, `/about` | Next.js `Image` optimizes AVIF/WebP + `sizes`; `priority` used only above the fold on `/services`, `/services/laptop-repair` |
| `imac-disassembly-bench.jpg` | `210.77 KB` | `/`, `/services/desktop-repair`, `/about` | Cropped cleanly (`scale-[1.15]`) |
| `mobile-foldable-repair.jpg` | `146.96 KB` | `/`, `/services/mobile-repair`, `/about` | Scaled cleanly (`scale-[1.08]`) |
| `storefront-exterior.jpg` / `workshop-interior.jpg` | `296.77 KB` / `181.96 KB` | Unused (archived) | Intentionally omitted from active UI; zero broken or oversized runtime downloads |
