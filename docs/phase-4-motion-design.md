# BLS Laptop Service — Phase 4 Motion Design & 6-Scene Choreography

> **Phase:** 4 — Scroll Storytelling, Camera Transitions & Motion System  
> **Project Root:** `d:\My Project\bls-laptop-service`

---

## 1. Six-Scene Scroll Storytelling Sequence

| Scene | Anchor & Title | Copy Direction | Laptop State & Explode | Camera Preset | Visual Behaviour |
|---|---|---|---|---|---|
| **01** | `#hero` — **The Precision Reveal** | *"Precision begins beneath the surface."* + *"Every machine has a complex system working beneath its surface. Explore the engineering that keeps technology moving."* | `assembled` (`lid: 1.70 rad`, `explode: 0`) | **Full Chassis** (`[2.85, 2.08, 4.3]`) | 3/4 exterior studio reveal; brushed aluminum chamfer & backlit keyboard lit by Royal Cobalt rim; Hero CTAs (`WhatsApp`, `Explore Hardware`, `Call`, `Maps`) immediately clickable. |
| **02** | `#precision-inside` — **Built from Precision** | *"Every component has a purpose."* + concise illustrative explanation of layered internal engineering. | `exploded` (`lid: 1.92 rad`, `explode: 0.72`) | **Exploded Overview** (`[3.2, 2.65, 4.45]`) | Keyboard deck fades translucent and rises; internal layers separate cleanly along vertical Y axes in staggered sequence. |
| **03** | `#cooling-story` — **The Cooling System** | *"Thermal performance starts with intelligent design."* | `cooling` emphasized (`explode: 0.48`) | **Thermal System** (`[-1.65, 2.35, 2.25]`) | Camera glides smoothly to left-rear blower fan & dual copper heatpipes; subtle radial fan spin & restrained 32-particle airflow cue (desktop only, off in reduced-motion). |
| **04** | `#logic-board-story` — **The Logic Board** | *"Precision engineering connects every part."* | `motherboard` emphasized (`explode: 0.44`) | **Logic Board** (`[0.45, 2.75, 2.05]`) | Camera moves over dark-cobalt PCB exposing CPU/GPU dies, EMI shields, VRM inductors, capacitors, RAM & NVMe SSD connectors. |
| **05** | `#anatomy` — **The Components That Matter** | *"Understand your machine, one component at a time."* | `inspection` / `exploded` (`explode: 0.85`) | **Exploded Overview** or selected component preset | Interactive inspection hub: users pick Display, Keyboard, Battery, Cooling, Motherboard, RAM, SSD, or Hinges via 3D mesh click or accessible HTML tabs, with a clear **Exit Inspection / Reset** control. |
| **06** | `#complete-machine` — **Return to the Complete Machine** | *"Care for every connection. Respect every component."* + *"Professional laptop, desktop, custom PC, mobile and tablet service in Old Pallavaram, Chennai."* | `assembled` (`lid: 1.72 rad`, `explode: 0`) | **Full Chassis** (`[2.75, 2.0, 4.15]`) | All groups smoothly reassemble back into the machined aluminum unibody; studio key light reveals the finished chassis and hands off cleanly into BLS services/contact actions. |

---

## 2. Reversible Deterministic Transforms (Zero Drift)

Every component transform in `LaptopExplodedView.ts` is computed **purely as a function** of `(explodeProgress, selectedModule)` from fixed canonical home coordinates—never additive `+=` mutations. Repeatedly toggling Explode/Assemble or scrolling forward/backward 100 times always returns every group to its exact millimeter-accurate home coordinate.

---

## 3. Unified Clock & Performance Discipline

- **Single GSAP Ticker:** Coordinates desktop-only `Lenis` (`pointer: fine` and `!reducedMotion`), `ScrollTrigger.update()`, and discrete React scene-state updates (`onEnter` / `onEnterBack` callbacks with `ScrollTrigger.config({ ignoreMobileResize: true })`).
- **On-Demand R3F Rendering (`frameloop="demand"`):** Calls `invalidate()` inside `useFrame` **only** while `MathUtils.damp` values are still converging (`> 0.001`), during active pointer/orbit interaction, or while the cooling fan/airflow is active in Scene 3 / `cooling` inspection.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables Lenis, disables `ScrollTrigger` continuous animation, snaps camera/layers immediately (`0ms`) when clicking tabs or presets, stops fan rotation & airflow particles, and preserves full access to all 6 scene explanations and 8 component specs.
