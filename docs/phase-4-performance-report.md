# Phase 4 — Performance Report

**Project:** BLS Laptop Service — *The Precision Bench*  
**Root:** `d:\My Project\bls-laptop-service`

---

## 1. Asset & Network Footprint

- **External 3D models (`.glb` / `.gltf`):** `0` bytes (100% procedural geometry constructed in TypeScript / Three.js).
- **External HDR maps (`.hdr` / `.exr`):** `0` bytes (procedural Drei `<Environment resolution={256}>` with `<Lightformer>` panels in `src/components/three/LaptopLighting.tsx`).
- **Procedural `CanvasTexture` budgets (`src/components/three/LaptopMaterials.tsx`):**
  - Brushed metal micro-bump: `256 × 256`
  - Speaker acoustic perforation mask: `128 × 256`
  - Dark-cobalt PCB trace + bump maps: `512 × 512`
  - BLS diagnostic screen graphic: `512 × 320`
  - Neutral battery cell markings: `256 × 128`
- **Production static bundle output (`.next/static/chunks`, measured post-build):**
  - Total uncompressed `.next/static/chunks` across all chunks: `1,841.6 KB` (`10` largest files measured, including dynamic WebGL/Three/R3F chunk `2hkcnk2kryxzv.js` at `1,017.4 KB` loaded lazily via `next/dynamic(..., { ssr: false })` inside `src/components/sections/LaptopExperience.tsx`).
  - Compiled Tailwind CSS v4 bundle (`3wzsxmyylcd7f.css`): `52.7 KB` uncompressed.

---

## 2. Rendering & Frame-Loop Controls

1. **Demand Rendering (`frameloop={isVisible ? "demand" : "never"}`):**
   - Configured in `src/components/three/LaptopScene.tsx` paired with an `IntersectionObserver` (`rootMargin: "140px"`).
   - Scenes pause cleanly when scrolled out of view and stop calling `invalidate()` once `LaptopModel` (`stillConverging`) and `LaptopCameraController` (`isTransitioning`) reach target thresholds.
   - Note: `gl.preserveDrawingBuffer` is enabled (`true`) on `<Canvas>` alongside `frameloop="demand"` so static frame buffers remain intact between composited frames and screenshots.
2. **DPR & Shadow Caps:**
   - Desktop DPR cap: `[1, 1.75]`
   - Mobile DPR cap: `[1, 1.35]` (`(max-width: 767px)`)
   - Ground shadows: `<ContactShadows frames={1} resolution={isMobile ? 256 : 512} ... />` baked to avoid per-frame shadow-map re-renders.
3. **Instancing & Material Reuse:**
   - `LaptopMaterials.tsx` instantiates one shared `LaptopMaterialSet` per scene mount via `useMemo` and disposes all materials and textures on unmount.
   - Repeated geometry uses `InstancedMesh` (keycaps, keyboard cavity keys, PCB SMD components, VRM inductors, thermal fin stack, radial fan blades).
   - Ambient radial fan spin (`CoolingAssembly.tsx`) and subtle thermal particle drift (`AirflowCue.tsx`, desktop-only and omitted on mobile / reduced motion) throttle `invalidate()` updates instead of triggering unbounded React re-renders.
4. **Software WebGL (SwiftShader) Observations:**
   - Headless Chromium CI runs against SwiftShader software WebGL (`--use-gl=angle --use-angle=swiftshader`). Early testing exposed per-frame invalidation loops from `OrbitControls.onChange` causing slow frames; removing the redundant `onChange={() => invalidate()}` feedback loop and raising damping convergence (`dampLambda = 7.8` in `LaptopCameraController.tsx`, `k = 9.2` in `LaptopModel.tsx`) reduced full 7-test Playwright suite runtime to `2.6m` under SwiftShader.

---

## 3. Accessibility & Graceful Degradation Impact

- **`prefers-reduced-motion`:** `LaptopCameraController` and `LaptopModel` snap deterministically to target states (`needsSnap`), `LaptopScrollTimeline` falls back from GSAP/Lenis to a lightweight `IntersectionObserver`, and `AirflowCue` is omitted (`null`).
- **WebGL Disabled / Unavailable:** `useWebGLSupport` detects missing WebGL context and swaps `<Canvas>` for `<LaptopFallback>`, keeping navigation, all 8 interactive anatomy modules, story copy, and click-to-call / WhatsApp / Maps actions fully usable.
- **Responsive Viewport Scaling:** On viewports `< 768px`, small chassis detail complexity (e.g. underside screws, port collars, SMD counts, reduced fan/fin counts) is simplified automatically without blocking native touch scrolling (`Lenis` is strictly restricted to `(pointer: fine)` desktop devices).
