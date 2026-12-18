# Phase 1 — Signature 3D Experience Specification (*The Precision Reveal*)

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Concept Name:** **The Precision Reveal**  
> **Phase:** 1 — Signature Visual Experience & Technical Contract (No Implementation in Phase 1)

---

## 1. Creative Role & Architectural Restraint

Earlier versions of BLS suffered from two extremes:
1. **Heavy Multi-Scene Scroll Overload (Historical Phase 4–6):** 6 GSAP scroll scenes pinned across half the page forced high Mobile Total Blocking Time (`12.6s–28.5s` under software WebGL) and distracted first-time visitors from finding basic contact information.
2. **Flat Schematic Replacement (`main` Live Site Today):** Pure 2D wireframe SVG boxes feel fast but lack the sculptural craft that signals *"The Modern Precision Studio"*.

**The Solution — ONE Purposeful Signature 3D Experience:**  
**The Precision Reveal** sits strictly in two focused places on `/` only (using **one shared lazy-loaded `<Canvas>` controller** or lightweight hero-render + interactive reveal stage, never two heavy canvases):
- **Hero Visual Companion (Section 01):** A calm, studio-lit precision laptop resting cleanly with subtle natural tilt/reflection and gentle cursor response (`<= 3°`), immediately showing craftsmanship without blocking text or WhatsApp CTAs.
- **Interactive Hardware Reveal Stage (Section 05):** A focused, self-contained **Studio Inspection Card** where curious visitors toggle **Open Lid / Inside Reveal**, pick **5 clear customer-friendly areas**, and learn in one plain sentence how BLS cares for that part—plus a 1-click **"Ask About This on WhatsApp"** action.

*(Urgent visitors can ignore Section 05 completely and reach WhatsApp in Hero or Section 04 in 5 seconds.)*

---

## 2. Simplified Interactive Hardware Scope (5 Customer-Friendly Parts)

Instead of 8 cryptic engineering codes (`MOD-01 .. MOD-08`) with long bullet walls, **The Precision Reveal** focuses on **5 meaningful subsystems** ordinary laptop users recognize immediately:

| Interactive Focus | Plain Customer Title | What It Explains Simply | Direct Confirmed Service Link |
|---|---|---|---|
| **01** | **Screen & Hinges** | Clear display glass, backlight cables & sturdy lid hinges (`Loose lid or cracked screen`). | Screen & display replacement; Hinge & chassis repair |
| **02** | **Keyboard & Trackpad** | Responsive key deck & precision trackpad (`Stuck keys or spill damage`). | Keyboard replacement & liquid recovery |
| **03** | **Cooling Fan & Vents** | Blower fan & copper heatpipe keeping temperatures safe (`Overheating or loud fan`). | Thermal repaste & cooling cleaning |
| **04** | **Motherboard** | The main circuit board delivering power & processing (`Won't turn on or spill short`). | Chip-level motherboard repair & liquid recovery |
| **05** | **Battery, RAM & Storage** | Battery power pack + memory/SSD speed modules (`Drains fast, slow startup, low space`). | Battery replacement, SSD & RAM upgrades, Data recovery |

*(Illustrative architecture disclaimer displayed cleanly as subtle footer note: `"Illustrative laptop model for repair guidance — your actual internal layout varies by brand and model."`)*

---

## 3. Dual-Theme Lighting & Visual Direction

### Light Mode Studio Integration (Default)
- Inside the Hero / Reveal container, render a matte studio pedestal or soft seamless floor reflection matching Warm Alabaster `#F5F3EE` or framing the procedural 3D hardware cleanly inside a crisp **Contrast Studio Frame** (`#162238` / `#101827` inset with `#DFDBD2` border) so brushed aluminum, copper heatpipes (`#D6AD63` / copper-orange metallic), and subtle `#35BDEB` cyan diagnostic rim light look sculptural rather than washed out against pale white.
- Soft studio top key light + cool cobalt rim light + subtle baked `<ContactShadows frames={1} />` underneath the chassis.

### Dark Mode Studio Integration
- Deep Obsidian `#101827` backdrop blends seamlessly into an understated radial Royal Cobalt (`#2458D3` at `12%` opacity) + Electric Cyan (`#35BDEB` at `8%`) rim illumination around chassis edges.
- Zero intense neon bloom, zero flickering particle storms, zero rotating ring UI clichés.

---

## 4. Camera Choreography & Interaction States

Use a minimal, bug-free finite state machine (`useState` / deterministic damp targets, zero scroll-hijacking):
1. **`overview` (Default):** Classic balanced 3/4 studio angle (`fov ~34–38°`), restrained user orbit (`minPolarAngle`, `maxPolarAngle`, `enableZoom={false}` to protect page wheel scrolling!).
2. **`inside-reveal` (Interactive Exploded Lift):** Single button toggles **`View Inside`** ↔ **`Closed View`**. Smoothly glides top display & keyboard deck upward along local `Y` axis (`~450ms–600ms` eased) cleanly revealing motherboard, copper heatpipe/fan, battery, and RAM/SSD bays without parts colliding or clipping out of frame.
3. **`part-focused`:** Clicking a 3D subsystem or its accessible HTML button highlights that group gently (`emissiveIntensity` bump in Cyan/Gold while slightly softening surrounding metallic luminance) and pans smoothly to its framed angle (`Full / Front`, `Thermal Zone`, `Board & Storage`, `Hinge & Screen`).
4. **Reset Action:** Clear **`Reset View`** button returns camera + assembly smoothly to `overview`.

---

## 5. Performance, Mobile & Accessibility Budget

To protect **Lighthouse `90+` Performance** and **`0.000` CLS** across devices (directly fixing the earlier Phase 6 homepage `TBT` spike):

1. **Deferred Idle Mount (`requestIdleCallback` / Viewport Intersection):** Do **not** compile WebGL shaders during initial FCP/LCP paint. Render a pixel-matched crisp Hero Studio Preview Poster (SSR SVG / light static preview frame with identical container dimensions `CLS = 0`) on initial HTML paint, and hydrate the Three.js `<Canvas>` lazily only after idle OR when scrolled into Section 05 viewport (`IntersectionObserver`, `rootMargin: "200px"`).
2. **Zero Blocking Before Interaction:** Navigation, headline, WhatsApp button, Services, and Quick Enquiry render cleanly at `0ms` JS block.
3. **One Canvas Only (`/`):** Secondary routes (`/services/*`, `/about`, `/contact`) never import Three.js, React Three Fiber, or Drei.
4. **Demand Rendering (`frameloop="demand"`):** Only invalidate frames while camera/lift damping is actively moving (`threshold > 0.0005`), then rest at `0` GPU frames. Never run infinite `useFrame` loops.
5. **Strict Hardware/Procedural Budgets:**
   - Zero external multi-megabyte `.glb` or `.hdr` downloads unless explicitly approved lightweight compressed assets; prefer clean procedural Three.js + shared `MeshStandardMaterial` + `InstancedMesh` geometry + procedural `<Lightformer resolution={64/128}>`.
   - Desktop DPR cap `[1, 1.75]`, Mobile DPR cap `[1, 1.35]`.
6. **Mobile Optimization Strategy (`< 768px`):**
   - Preserve native vertical touch scrolling (`enablePan={false}`, `enableZoom={false}`, safe tap buttons alongside canvas so fingers never get trapped).
   - Provide streamlined **Tap-to-Inspect Part Cards + SVG / lightweight static studio angle fallback** on low-power / `save-data` / slow WebGL mobile contexts so phones never stall.
7. **WebGL Fallback & `prefers-reduced-motion`:**
   - If WebGL context fails/is unavailable, seamlessly render an illustrated crisp **Studio Blueprint Fallback** with identical 5 part buttons, descriptions, and WhatsApp action.
   - Under `prefers-reduced-motion: reduce`, skip camera glide/float animations and snap cleanly between views on click.
8. **Keyboard & Screen Reader Parity:** Every inspectable part has a semantic `role="tab"` / `button` control (`min-h-[44px]`), keyboard arrow support, `aria-selected`, and a visible `#35BDEB` / `#2458D3` focus ring.
