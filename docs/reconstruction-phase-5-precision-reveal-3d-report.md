# Phase 5 — Signature 3D Precision Reveal Upgrade Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Updated Files:**  
> - `src/components/home/precision-reveal-zones.ts`  
> - `src/components/home/PrecisionRevealFallback.tsx`  
> - `src/components/three/PrecisionReveal3D.tsx`  
> - `src/components/home/PrecisionRevealPreview.tsx`

---

## 1. Architecture & Dependency Discipline

- **3D Engine:** Minimal imperative `three@0.187.0` (`+ @types/three@0.187.0` dev dependency) wrapped cleanly inside `PrecisionReveal3D.tsx`, loaded via `next/dynamic(() => import(...), { ssr: false })`.
- **Zero React-Reconciler Overhead:** Avoided `@react-three/fiber` / `@react-three/drei` to eliminate React 19 peer conflicts and keep Three.js isolated exclusively inside async chunk `39dqxm99rek5r.js` (`538.86 KB` raw), never downloaded on `/services/*`, `/about`, `/contact`, or homepage initial hero paint.

---

## 2. Procedural 5-Zone Hardware Model & Studio Lighting

1. **`01 · Screen & Hinges`:** Brushed metallic lid shell, twin barrel torque hinges pivoting smoothly open (`-111°`) / closed (`+1°`), dark glass IPS panel, subtle gold monogram bar.
2. **`02 · Keyboard & Trackpad`:** Sculpted palmrest deck lifting cleanly away during exploded view, key-row geometry, glass trackpad recess.
3. **`03 · Cooling Fan & Vents`:** Twin turbine blower housings with 8 impeller blades and dual brushed copper heatpipes.
4. **`04 · Motherboard`:** Royal cobalt logic PCB, CPU/GPU silicon packages, and 5 gold VRM chokes.
5. **`05 · Battery, RAM & Storage`:** Triple-cell battery array, dual DDR SO-DIMM modules, and M.2 NVMe SSD stick.

Studio lighting uses three-point directional/point fill lighting (`AmbientLight` + cool white key light + `#35BDEB` cyan rim + `#D6AD63` warm fill) plus `ACESFilmicToneMapping` inside an Obsidian studio stage frame that contrasts smoothly in both Light and Dark page modes.

---

## 3. Interaction, Performance & Accessibility Safeguards

- **Lazy Viewport Activation:** `IntersectionObserver` (`rootMargin: "220px"`) delays dynamic chunk loading until Section 05 nears viewport (`<canvas>` count at homepage hero initial load confirmed `0` in Playwright).
- **Demand-Based Rendering:** Custom `requestAnimationFrame` driver settles smoothly during camera drag / inside-shell transitions and **halts completely (`0%` idle GPU)** once deltas reach `<= 0.001`; pauses automatically when hidden (`visibilitychange`) or scrolled out of view.
- **No Scroll-Wheel Hijacking:** Pointer drag (`theta` / `phi` clamped) omits wheel listeners and sets `touch-action: pan-y` on canvas so normal vertical scrolling never traps the visitor.
- **Clean Mobile & Reduced-Motion Behaviour:**
  - `prefers-reduced-motion: reduce` automatically selects `PrecisionRevealFallback` (5-layer accessible cutaway, zero `<canvas>`).
  - Mobile (`< 768px`) defaults to lightweight `PrecisionRevealFallback` with an explicit `"Interactive 3D View"` opt-in button (`data-testid="reveal-launch-3d"`).
  - WebGL initialization failures or `webglcontextlost` invoke `onWebGLError()` cleanly to render the static fallback without console errors.
- **GPU Cleanup:** React unmount cancels pending RAF frames, disconnects `ResizeObserver`, strips event listeners, disposes every tracked `BufferGeometry` & `Material`, and calls `renderer.dispose()`.
