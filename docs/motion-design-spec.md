# BLS Laptop Service — Motion Design & Camera Choreography Specification

> **Phase:** 2 — Motion System, Unified Clock & Camera Presets  
> **Project:** `d:\My Project\bls-laptop-service`

---

## 1. Motion Principles

1. **Purpose Over Spectacle:** Every motion clarifies hardware anatomy, guides attention to a repair capability, or confirms a user click.
2. **Three Strictly Separated Channels:**
   - **Scroll-driven** (reversible, tied to scroll progress `[0..1]`),
   - **Trigger-based** (fires once cleanly on enter/click—never leaves a modal or card half-stuck),
   - **Pointer / Touch** (subtle desktop delight only; never required on mobile).
3. **Never Delay Conversion:** Hero headline, Old Pallavaram address, and Call/WhatsApp CTAs appear immediately (`opacity: 1` or `<250ms` crisp settle) without waiting for multi-second preloaders.
4. **Desktop-Only Lenis:** Smooth scroll (`Lenis`) initializes **only** when `window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion`. Touch devices (`iOS`, `Android`) retain native hardware scrolling.

---

## 2. Unified Animation Clock Architecture

Adapted from `perfume-ecorce-showcase`'s single-clock principle to guarantee zero frame drift between DOM overlays and the procedural Three.js scene:

```text
GSAP Ticker (single master RAF loop)
  ├── 1. lenis.raf(time * 1000)       [desktop fine-pointer only, when not reduced-motion]
  ├── 2. ScrollTrigger.update()       [reads unified scroll position; writes shared progress state]
  └── 3. R3F / Three.js invalidate()  [only when visible via IntersectionObserver AND state/camera changed]
```

- **Shared Mutable Store (Zero React Re-Render Loops):** Scroll progress (`heroProgress`, `anatomyProgress`) and active camera/explode targets live in a lightweight ref/observable object read inside R3F `useFrame` (with `MathUtils.damp` interpolation), keeping React `useState` strictly for discrete UI selection (`activeModuleId`, `activeDeviceTab`).
- **Mobile Resize Stability:** Configure `ScrollTrigger.config({ ignoreMobileResize: true })` so mobile browser URL-bar collapse/expand never triggers timeline jumps.

---

## 3. Camera Presets & Strict Clamping Boundaries

All camera positions operate in laptop-root local space (`laptopRoot` centered at `[0, 0, 0]`, width `3.2`, depth `2.2`) with strict spherical/box clamping (`radius >= 2.6` units, `y >= 0.45` units, `z >= 0.6` units) so camera interpolation **never passes through or clips inside laptop meshes**.

| Preset Name | Camera Position `[x, y, z]` | LookAt Target `[x, y, z]` | Distance | FOV | Duration & Easing | Screen Composition & Focus | Mobile Adaptation |
|---|---|---|---|---|---|---|---|
| **1. Full Chassis** | `[2.4, 1.85, 3.6]` | `[0.0, 0.25, 0.0]` | `4.7` | `36°` | `950ms` · `power3.out` | 3/4 Hero framing showing aluminum lid, backlit keyboard & BLS display | Pulled back (`z: 4.3`, `fov: 40°`) to fit narrow `390px` frame |
| **2. Thermal & Fan Zone** | `[-1.5, 2.35, 2.1]` | `[-0.35, 0.18, -0.35]` | `3.3` | `34°` | `850ms` · `power3.inOut` | Angled close-up over dual copper heatpipes, fin exhaust & radial fan | Centered target `[0, 0.2, -0.2]`, `distance: 3.8` |
| **3. Logic Board** | `[0.35, 2.75, 1.85]` | `[0.0, 0.12, -0.1]` | `3.3` | `34°` | `850ms` · `power3.inOut` | High-angle inspection of dark-cobalt PCB, CPU/GPU dies, RAM & NVMe slots | `distance: 3.9`, `fov: 38°` |
| **4. Display & Hinge** | `[2.6, 1.35, 2.4]` | `[0.0, 0.72, -0.75]` | `3.8` | `35°` | `900ms` · `power3.inOut` | Side-three-quarter angle spotlighting twin machined hinges & display bezel | `distance: 4.2`, `fov: 39°` |
| **5. Exploded Overview** | `[2.9, 2.45, 3.8]` | `[0.0, 0.42, 0.0]` | `5.3` | `36°` | `950ms` · `power3.inOut` | Elevated wide angle capturing all separated strata from base to display | `distance: 5.9`, `fov: 41°` so full vertical stack stays unclipped |

---

## 4. Scroll Storytelling Sequence (5 Chapters)

Rather than pinning multiple heavy sections (which hurts mobile usability), scroll storytelling uses **clean continuous scroll-scrubbed progress** across `#hero → #anatomy` and discrete interactive controls inside `#anatomy`:

| Chapter | Scroll Range | 3D Laptop State | DOM / UI Synchronization |
|---|---|---|---|
| **Hero Entry** | Page load (`0%`) | `S2_HERO`: laptop gently presented at `98°` open, subtle BLS screen boot glow | Hero headline, copy & WhatsApp/Call CTAs immediately visible & clickable |
| **Chapter 1 — Opening** | Hero bottom → Anatomy top | Lid eases from `98°` → `108°` (`S3_OPENING`); camera glides smoothly toward upper overview | Trust strip (`#trust`) transitions naturally from dark to crisp alabaster |
| **Chapter 2 — Internal Reveal** | Entering `#anatomy` (`0.0–0.45`) | `S5_INTERNAL_PEEK`: keyboard deck lifts slightly and becomes translucent (`0.25` opacity) revealing PCB & copper cooling | *"Inside Your Machine"* header settles in; module tabs become active |
| **Chapter 3 — Exploded Assembly** | `#anatomy` active (`0.45–0.85`) | `S6_EXPLODED`: clean vertical separation of display, keyboard, cooling, RAM/SSD, motherboard, battery, and base | Active module card slides/updates in sync (`MOD-01..08`) |
| **Chapter 4 — Component Focus** | User clicks module or hotspot | `S7_SELECTED`: camera eases to target preset (`Thermal`, `Logic Board`, `Display & Hinge`, `Exploded Overview`); selected layer pulses cyan/gold | Inspector panel updates symptoms, confirmed service & *"Ask on WhatsApp"* action |
| **Chapter 5 — Multi-Device Transition** | Leaving `#anatomy` → `#triage` | Off-screen `IntersectionObserver` pauses `#anatomy` WebGL; `#triage` displays 5-device selector (`Laptop`, `Desktop`, `Custom PC`, `Mobile`, `Tablet`) | Smooth handoff from laptop-specific inspection into full all-device enquiry builder |

---

## 5. Animation Specifications by Category

### A. Scroll-Driven Motion
| Element | Trigger | Duration / Scrub | Easing | Start → End State | Mobile Behaviour | Reduced Motion |
|---|---|---|---|---|---|---|
| **Lid Opening & Explode** | Scroll `#hero` → `#anatomy` | Scrubbed (`scrub: 0.6` smooth) | `linear` (damped in R3F) | `lid: 98°→108°`, `explode: 0→1` | Smooth scrub disabled on low-end; snaps cleanly or uses discrete chapter toggle | Static exploded/assembled state by tab click |
| **Camera Preset Flight** | Scroll transition or preset button | `850–950ms` | `power3.inOut` | Current pose → Preset pose | Slightly wider FOV (`+3°`) to prevent edge clipping | Instant camera cut (`0ms`) |
| **Process Connector Line** | `#process` enters viewport | `700ms` once (`top 80%`) | `power2.out` | `scaleX: 0 → 1` | Vertical `scaleY: 0 → 1` | Static visible line |

### B. Trigger-Based Motion
| Element | Trigger | Duration | Easing | Start → End State | Mobile Behaviour | Reduced Motion |
|---|---|---|---|---|---|---|
| **Hero Copy Entrance** | Initial mount (`[data-enter]`) | `420ms` (`60ms` stagger) | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity: 0, translateY(14px)` → `1, 0` *(CTAs always >= `100ms` fast)* | Same crisp short entrance | Immediate (`0ms`) |
| **Service Bento Reveal** | `#services` enters viewport (`once: true`) | `450ms` (`50ms` stagger) | `power2.out` | `opacity: 0, y: 18` → `1, 0` | Single-card stagger on scroll | Immediate (`0ms`) |
| **Anatomy Inspector Switch** | Click 3D part or tab button | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Content cross-fade `opacity: 0.4→1, y: 6→0` | Identical | Instant text swap (`0ms`) |
| **Mobile Action Bar** | `#hero` exits top & `#visit` not visible | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `translateY(100%)` → `translateY(0)` | `<768px` only | Instant show/hide (`0ms`) |
| **Copy Toast Feedback** | Click `Copy Summary` / `Copy Address` | `200ms` in, `2s` hold | `ease-out` | `opacity: 0, scale(0.96)` → `1, 1` | Identical | Instant state text |

### C. Pointer & Touch Interactions
| Element | Trigger | Duration | Easing | Start → End State | Mobile Behaviour | Reduced Motion |
|---|---|---|---|---|---|---|
| **Hero 3D Parallax** | Desktop pointer move over `#hero` | Continuous damp (`lambda: 4`) | Smooth damp | `rotY: ±0.08 rad`, `rotX: ±0.04 rad` | **Disabled** on touch devices | **Disabled** |
| **Service Card Elevation** | Desktop hover (`@media (hover: hover)`) | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `translateY(0)` → `translateY(-2px)`, border highlight `#0D4A8F` | **Disabled** (tap highlight instead) | No transform; border highlight only |
| **Primary CTA Feedback** | Hover / Active press | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hover subtle brightness + press `scale(0.98)` | Active press `scale(0.98)` | Color change only |

---

## 6. Explicit Motion Anti-Patterns Avoided
- Never use `transition: all`. Always animate compositor-safe `transform` and `opacity` (plus explicit `border-color`/`background-color` on buttons).
- Never run unpaused `requestAnimationFrame` loops when the 3D section is off-screen.
- Never allow continuous idle spinning or bouncy springs that fight reading technical copy.
- Never hijack vertical touch scrolling on mobile.
