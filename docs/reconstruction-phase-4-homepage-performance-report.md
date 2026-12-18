# Phase 4 — Homepage Performance & Bundle Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 4 — Homepage Reconstruction Performance Measurements

---

## 1. Bundle & Asset Weight Comparison (Measured Post-Build)

| Metric | Historical Three.js Phase 6 Build | Current Phase 4 Reconstructed Build | Measured Delta |
|---|---:|---:|---|
| **Total `.next/static/chunks` (Uncompressed)** | `1,884.2 KB` | **`798.3 KB`** *(16 files)* | **`-1,085.9 KB` (`-57.6%`)** |
| **Largest JS Chunk** | `1,017.6 KB` *(lazy 3D WebGL chunk)* | **`223.9 KB`** | **`-78.0%`** (Zero Three.js on Phase 4 `/`) |
| **Compiled CSS Bundle** | `62.3 KB` | **`74.2 KB`** *(includes Light Default + Dark Studio dual semantic rules)* | `+11.9 KB` for dual-theme engine |
| **Mounted `<canvas>` Count on `/`** | `1` *(WebGL heavy)* | **`0`** *(Phase 5 3D Reveal deferred cleanly)* | Zero WebGL shader compilation stall |

---

## 2. Image Loading, Aspect Ratios & Layout Stability (`CLS`)

- **LCP Hero Image:** `motherboard-heatpipe-bench.jpg` (`675×1200`, `229.8 KB`) inside `HomeHero` carries `priority` + responsive `sizes="(max-width: 640px) 100vw, 260px"` inside a fixed container aspect (`aspect-[4/3] sm:h-full sm:min-h-[210px]`), served cleanly in AVIF/WebP formats via Next.js `<Image>` config.
- **Below-the-Fold Gallery (`WorkshopGallery.tsx`):** `imac-disassembly-bench.jpg` (`1200×900`, `210.8 KB`) and `mobile-foldable-repair.jpg` (`1200×542`, `147.0 KB`) plus `motherboard-heatpipe-bench.jpg` default to lazy loading inside fixed `aspect-[16/10]` containers (`sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"`), preventing post-paint reflow (`CLS`).
- **On-Demand Map (`WorkshopMapEmbed.tsx`):** External Google Maps `<iframe>` mounts only upon explicit `"Load Workshop Map"` tap, keeping initial page load free of third-party map scripts/tiles.

---

## 3. Page Vertical Height Observation

- **Desktop (`1440×900`) `scrollHeight`:** **`7,378 px`** (trimmed from legacy `~7,776 px`, zero horizontal overflow).
- **Mobile (`390×844`) `scrollHeight`:** **`14,562 px`** *(Honest measurement note: while overlapping hero tabs/safe-care widgets were removed, expanding Light cards cleanly across 5 Service cards, 4 Trust pillars, 3 How-It-Works steps, full Quick Enquiry builder, 5-layer Cutaway + 5 Zone tabs, 3 vertical Workshop photos, Dual Phones + Map card, 5 FAQ rows, CTA & Footer still creates long single-column stacking. Phase 5/6 optimization could optionally collapse below-the-fold workshop gallery cards into a horizontal swipe strip on mobile `<640px` if shorter mobile scroll height is prioritized).*
- **Browser Runtime Verification (`Chromium` Playwright):** Zero runtime JS `pageerror` and zero `console.error` across Light, Dark, and reload passes. (Note: dedicated Lighthouse CLI pass is scheduled alongside final Phase 5/6 pre-launch profiling.)
