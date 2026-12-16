# BLS Laptop Service — Phase 3 Architecture & Technical Decisions

> **Phase:** 3 — Core App Scaffold & Procedural 3D Laptop Studio Prototype  
> **Project Root:** `d:\My Project\bls-laptop-service`  
> **Date:** 2026-12-14

---

## 1. Phase 2 Document Verification

All 12 Phase 2 documents were present and verified in `d:\My Project\bls-laptop-service\docs\`:
- `project-discovery.md`, `DESIGN.md`, `design-system.md`, `design-tokens.json`, `brand-guidelines.md`, `visual-art-direction.md`, `information-architecture.md`, `wireframes.md`, `3d-laptop-architecture.md`, `motion-design-spec.md`, `business-data-schema.md`, `phase-2-decisions.md`.

No Phase 2 documents were missing or modified.

---

## 2. Structural & Technical Adjustments Recorded in Phase 3

| Area | Phase 2 Target | Phase 3 Implementation Decision & Rationale |
|---|---|---|
| **ESLint Config** | Legacy `FlatCompat` wrapper | Switched `eslint.config.mjs` to Next.js 16 native flat config (`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`) because `eslint-config-next@16.5.1` already ships flat config objects. |
| **React 19 WebGL Detection** | `useEffect` `setState` check | Implemented `useWebGLSupport` via `useSyncExternalStore` to satisfy React 19's `react-hooks/set-state-in-effect` compiler rule with zero cascading re-renders. |
| **Camera Mutation Rule** | Mutating `useThree().camera` inside `useEffect` | Moved camera position/FOV updates into `useFrame((state) => ...)` in `LaptopCamera.tsx` triggered by ref flags (`needsSnap`, `isTransitioning`) to satisfy React Compiler `react-hooks/immutability`. |
| **On-Demand Rendering & Shadows** | Continuous Hero idle `invalidate()` + R3F directional shadow map | Removed directional `castShadow` pass (kept baked `<ContactShadows frames={1} />` and `<Environment resolution={256} frames={1}>`) and eliminated endless Hero RAF invalidation so the 3D scene rests at 0% GPU idle once settled, avoiding Three.js `0.187.0` `PCFSoftShadowMap` deprecation warnings and SwiftShader CPU saturation. |
| **Internal Component Clearance** | `Motherboard` / `CoolingAssembly` / `RamStorage` base Y offsets | Adjusted `BaseChassis` thickness (`0.11`) and recessed internal groups (`Motherboard` `y=0.008`, `CoolingAssembly` `y=0.024`, `RamStorage` `y=0.026`) beneath `KeyboardDeck` (`y=0.062`) so zero internal parts protrude through keycaps when assembled. |
| **Omitted Optional Files** | `LaptopHotspots.tsx` | Deferred floating 3D HTML pins inside `<Canvas>` in favor of direct mesh click/tap handlers on all 8 groups + accessible keyboard-navigable HTML `tablist` (`LaptopAnatomyPanel.tsx`), avoiding clutter on small `390px` viewports. |
| **App Router Favicon** | `src/app/favicon.ico` | Implemented `src/app/icon.svg` directly from the Cobalt-tile `BLS` identity so Next.js serves crisp vector favicons at every resolution. |
| **Phase 4 Anchor Continuity** | Empty page below `#anatomy` | Added a minimal, strictly factual Phase 3 anchor band (`#services`, `#triage`, `#visit`) with verified address, `Plus Code`, Maps snapshot attribution, and primary/secondary Call & WhatsApp buttons so navbar links do not jump to dead targets while keeping full 9-section implementation cleanly scoped to Phase 4. |
