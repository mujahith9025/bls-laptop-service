# BLS Laptop Service — Phase 4 Technical Architecture

> **Phase:** 4 — Cinematic 3D Experience & Scroll Storytelling Architecture  
> **Project Root:** `d:\My Project\bls-laptop-service`

---

## 1. Architectural Shift: Single Unified 3D Studio Stage

Phase 3 mounted two separate `<Canvas>` elements (`HeroLaptopViewer` + `LaptopStudio`). Phase 4 replaces that split with **one persistent `LaptopScene` inside a single unified scrollytelling experience (`LaptopExperience`)**:

- **Desktop / Laptop (`>= 1024px`):**
  - Left column (`5 cols`): 6 sequential narrative story chapters (`PrecisionReveal` → `InternalArchitecture` → `CoolingSystem` → `LogicBoard` → `ComponentInspection` → `CompleteMachine`) plus direct inspection panel in Scene 5.
  - Right column (`7 cols`): **Sticky `LaptopScene` (`lg:sticky lg:top-[84px]`)** occupying `calc(100svh - 108px)` (`min: 480px`, `max: 640px`), staying continuously visible while all 6 scenes transform the same single laptop smoothly.
- **Tablet (`768px – 1023px`) & Mobile (`< 768px`):**
  - Compact top sticky stage (`height: 250px` on `390×844`, `340px` on `768×1024`) with `touch-action: pan-y` on canvas wrapper when in scroll mode so native vertical finger scrolling never stalls, plus full interactive controls in Scene 5 (`ComponentInspection`) and Scene 1 Hero CTAs immediately reachable above the fold!
- **Result:** Single WebGL context (50% less GPU memory), zero jump between Hero and Anatomy, continuous camera & exploded-layer choreography, and clean backward-scroll reversal.

---

## 2. Module Map (Adapted cleanly to existing `src/` tree)

```text
src/
├── components/
│   ├── three/
│   │   ├── LaptopScene.tsx            # Single R3F Canvas + Visibility Observer + WebGL Fallback + ErrorBoundary
│   │   ├── LaptopModel.tsx            # 8-group procedural laptop driven by unified animation target refs
│   │   ├── LaptopMaterials.tsx        # Cached PBR materials + procedural bump/trace/screen CanvasTextures
│   │   ├── LaptopCameraController.tsx # Central 5-preset camera choreography + clamped orbit & zoom
│   │   ├── LaptopLighting.tsx         # Studio Lightformers + key/cobalt-rim/cyan/gold lights + floor bench
│   │   ├── LaptopExplodedView.tsx     # Deterministic state-to-offset resolver (zero transform drift)
│   │   ├── AirflowCue.tsx             # Lightweight 32-particle thermal airflow stream (Scene 3 / cooling)
│   │   ├── LaptopFallback.tsx         # SVG schematic fallback preserving full inspection & CTAs
│   │   └── models/                    # Refined 8 hardware groups (BaseChassis, Motherboard, CoolingAssembly,
│   │                                  # BatteryPack, RamStorage, KeyboardDeck, HingeAssembly, DisplayAssembly)
│   ├── motion/
│   │   └── LaptopScrollTimeline.tsx   # GSAP ScrollTrigger + desktop-only Lenis driving 6 scenes cleanly
│   ├── sections/
│   │   ├── LaptopExperience.tsx       # Orchestrates 6 story sections + sticky LaptopScene + mobile HUD
│   │   └── story/                     # PrecisionReveal, InternalArchitecture, CoolingSystem,
│   │                                  # LogicBoard, ComponentInspection, CompleteMachine
│   └── ui/
│       ├── CameraPresetControls.tsx   # 5 presets + Explode + Reset + Resume Story pill
│       ├── ComponentSelector.tsx      # Accessible 8-module keyboard/touch selector
│       ├── InspectionPanel.tsx        # Illustrative educational description + WhatsApp/Call CTA
│       └── SceneProgress.tsx          # Subtle 6-scene indicator (01..06)
├── data/
│   ├── business.ts                    # Preserved untouched single source of truth
│   └── laptop-components.ts           # Typed camera presets, 6 story scenes & 8 illustrative module specs
└── hooks/
    ├── useLaptopInteraction.ts        # Central state machine & priority arbiter (scroll vs inspect vs manual)
    ├── useReducedMotion.ts
    └── useWebGLSupport.ts
```

---

## 3. Priority Arbitration Rules (Scroll vs. Direct Interaction)

1. **Inspection (`componentSelected` / `inspection`):** Selecting any module (3D click or HTML button) overrides scroll transforms so the camera holds focus on that component until the user clicks **Exit Inspection**, **Reset**, or **Resume Story**.
2. **Manual Control (`manual`):** Clicking any Camera Preset (`Full Chassis`, `Thermal System`, `Logic Board`, `Display & Hinge`, `Exploded View`), toggling Explode, or orbiting manually pauses scroll overrides and shows a clean `"Manual View · Resume Story"` button.
3. **Scroll Story (`scroll`):** When active, GSAP `ScrollTrigger` maps the active story chapter (`sceneIndex` `0..5` and continuous progress `0..1`) smoothly onto lid angle, explode amount, highlight target, and camera preset—working identically forward, backward, and on fast jumps.
