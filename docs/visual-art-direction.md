# BLS Laptop Service — Visual Art Direction

> **Concept:** **BLS — The Precision Bench**  
> **Phase:** 2 — Visual Language & Art Direction  
> **Project:** `d:\My Project\bls-laptop-service`

---

## 1. The Precision Bench Creative Concept

Instead of framing computer repair as a crowded retail counter or a stock-photo desk, **The Precision Bench** treats BLS Laptop Service as a calm, dimly lit precision engineering bay.

- **Visual Metaphor:** A custom-machined laptop rests on an anti-static dark graphite diagnostic mat. Overhead studio light strips reveal chamfered aluminum edges, while Royal Cobalt and Electric Cyan key lights illuminate the internal logic board, copper heatpipes, and storage modules as the user scrolls or inspects components.
- **Emotional Goal:** Turn visitor anxiety (*"My laptop died / screen cracked — can I trust this shop?"*) into immediate calm confidence (*"These engineers actually understand hardware down to the chip level, and I can WhatsApp or visit them right now."*).

---

## 2. Reference Inspiration & Original BLS Transformation

| Reference Study | Underlying Quality Borrowed | Original BLS Transformation (Zero Copying) |
|---|---|---|
| `perfume-ecorce-showcase` | Single shared animation clock, unobstructed center 3D subject lane, editorial typography rhythm. | Unbranded procedural laptop assembly centered in a dark studio bay; side columns hold crisp diagnostic specs instead of editorial fragrance notes. |
| `lipstick-3d-site-notes` | Procedural multi-part geometry driven by normalized `[0,1]` parameters (`open`, `explode`). | Multi-part procedural aluminum laptop with parametric hinge rotation (`0° → 108°`) and vertical layer separation (`0 → 1`) for motherboard/cooling inspection. |
| `ktm-bikeville-showcase` | Desktop-only Lenis, separation of scroll vs. trigger vs. pointer motion, pausing off-screen WebGL. | Native mobile touch scroll preserved; off-screen 3D canvas pauses completely to keep mobile phones cool and fast. |
| `matchday-arena-showcase` | Smooth straight-line clamped camera presets (`Overview`, `Zone`, `Detail`) and on-demand rendering. | 5 hardware inspection camera presets (`Full Chassis`, `Thermal & Fan Zone`, `Logic Board`, `Display & Hinge`, `Exploded Overview`) clamped safely outside mesh bounds. |
| `restaurant-premium` | Content-first single data source and dark/light section rhythm without bloated assets. | Single `src/data/business.ts` truth module feeding triage pills, services, hours, and WhatsApp links across alternating Dark Obsidian and Crisp Alabaster bands. |
| `genzwebdeveloper.com` | Crisp chapter HUD discipline & persistent conversion clarity (while avoiding slow multi-segment HEVC video lag). | Lightweight procedural Three.js + instant SSR HTML/CTAs—zero multi-megabyte video buffering banners. |

---

## 3. Colour, Material & Texture Direction

### Hardware Material Language (3D & UI)
1. **Dark Anodized Aluminum (`#141923`):** Main laptop base & lid shell; `metalness: 0.78`, `roughness: 0.34`.
2. **Machined Silver Chamfer (`#8B95A5`):** Beveled palm-rest trim, trackpad perimeter, hinge barrels; `metalness: 0.9`, `roughness: 0.22`.
3. **Dark-Cobalt Logic Board PCB (`#0B274C`):** Internal motherboard substrate echoing BLS Royal Cobalt, layered with subtle procedural gold/cyan trace maps (`CanvasTexture`).
4. **Copper Heatpipes (`#B86B3B`):** Dual thermal pipes linking CPU/GPU cold-plate to radial fin stack; `metalness: 0.88`, `roughness: 0.26`.
5. **Matte PBT Keycaps (`#161B24`):** Recessed keyboard matrix with crisp cyan-white subtle backlight bleed (`emissive: #0095D9`, low intensity `0.25`).
6. **Glossy Display Glass (`#04070D`):** Slim-bezel panel displaying a sharp procedural `BLS Diagnostic OS` screen texture (waveform + device status graphic).

---

## 4. Lighting Direction

- **Studio Lightformers (Procedural, Zero External HDRI Download):**
  - Overhead soft cool-white strip (`#EAF2FF`) for clean chamfer highlights across the lid and palm rest.
  - Left-rear **Royal Cobalt (`#0D4A8F`)** rim light separating dark aluminum silhouettes from `#060911` background.
  - Right-front **Electric Cyan (`#22B8F0`)** diagnostic accent light catching internal copper fins and PCB edges during exploded inspection.
  - Restrained **Precision Gold (`#F2C924`)** warm micro-bounce reserved strictly for active component selection highlights.
- **Shadows & Reflections:** Grounded `ContactShadows` under the laptop chassis (`opacity: 0.55`, soft blur) with **no** heavy post-processing bloom or screen-space glare.

---

## 5. Section-by-Section Visual Rhythm

| Section | Surface Polarity | Background & Grid Treatment |
|---|---|---|
| **1. Navbar** | Dark Translucent | `rgba(6, 9, 17, 0.84)` + subtle `1px` bottom hairline `#1E293B` + crisp backdrop blur (`12px`). |
| **2. Hero — The Precision Bench** | Dark Cinematic | `#060911` with faint `40px` precision engineering grid (`rgba(34, 184, 240, 0.04)`) fading radially around the 3D laptop. |
| **3. Verified Local Trust** | Light Alabaster | `#F4F6FA` flat crisp surface with `#DCE3EE` vertical hairline dividers—instant breath and scannability. |
| **4. Interactive Laptop Anatomy** | Dark Cinematic | `#060911` to `#0D1320` radial studio glow centered behind the exploded 3D laptop; frosted slate info panel (`#0D1320`) on right/bottom. |
| **5. Multi-Device Triage** | Dark Elevated | `#0D1320` precision workbench panel with crisp device pills and live monospace summary preview. |
| **6. Confirmed Services** | Light Alabaster | `#F4F6FA` canvas with `#FFFFFF` flat bento cards (`1px` border `#DCE3EE`), crisp `1.5px` custom SVG technical icons. |
| **7. Standard Repair Process** | Light Alabaster | `#FFFFFF` subtle contrast strip with numbered `01–04` monospace step indices connected by a thin `#0D4A8F` progress line. |
| **8. Contact & Enquiry Hub** | Dark Cinematic | `#060911` closing workbench with dual phone/WhatsApp cards (`#0D1320`) and crisp Maps location module. |
| **9. Footer** | Dark Obsidian | `#060911` with restrained architectural `BLS` wordmark and 4-device gold wireframe emblem. |

---

## 6. Logo SVG Implementation Direction

- **Component Files (Phase 3):**
  - `src/components/brand/BlsLogo.tsx` supporting `variant="horizontal" | "stacked" | "compact" | "icon"` and `tone="dark" | "light" | "mono"`.
- **Geometry Fidelity:**
  - Recreate the distinctive slanted geometric `B`, `L`, and `S` paths directly in SVG `<path>` primitives matching the uploaded card's exact proportions (extended `B` top-left spur, continuous diagonal cut between `L` base and `S` lower loop).
  - Recreate the 4-device wireframe (`Desktop Monitor`, `Laptop`, `Smartphone`, `Tablet`) using crisp `strokeWidth="1.8"` vector `<rect>` and `<path>` elements with `vectorEffect="non-scaling-stroke"` on smaller viewports where needed.
- **No Raster Card Scans:** Do not embed the uploaded `.jpg` photo in the production UI—use pure crisp SVG so the logo scales infinitely with zero compression blur.

---

## 7. Image & Illustration Rules

- **No Stock Technician Photos:** Never display generic stock people holding soldering irons or smiling in a fake shop.
- **Real Owner Photos (Optional Slot):** Design an optional future gallery/workshop photo frame in the Visit section that stays cleanly hidden unless authentic owner photos are added to `public/images/workshop/`.
- **Iconography:** Custom inline SVG technical icons (microchip, display panel, thermal fan, battery cell, custom PC tower, smartphone, tablet, map pin) aligned to a `24×24` pixel grid.
