# BLS Laptop Service — Procedural 3D Laptop Architecture

> **Phase:** 2 — Procedural Three.js Hardware Blueprint  
> **Locked Decision:** Pure procedural Three.js / React Three Fiber multi-part model (zero external `.glb` download, zero licensing risk)  
> **Project:** `d:\My Project\bls-laptop-service`

---

## 1. Scene Hierarchy

```text
laptopRoot (THREE.Group)
├── baseChassis (Machined unibody base, beveled palm-rest recess, rubber feet, I/O port cutouts)
├── motherboardGroup (Dark-cobalt PCB, CPU/GPU silicon dies, SMD capacitors, VRM inductors, DC/USB-C headers)
├── coolingGroup (Radial blower fan hub + blades, dual copper heatpipes, anodized fin stack)
├── batteryGroup (4-cell lithium polymer pack, foil seam grooves, ribbon connector)
├── ramStorageGroup (Dual SO-DIMM DDR4/DDR5 modules with chips + M.2 2280 NVMe SSD with controller)
├── keyboardDeckGroup (Top deck frame, recessed 78-key matte PBT keycap instanced grid, glass trackpad)
├── hingeGroup (Twin machined aluminum torque barrels aligned along rear Z-pivot)
└── lidDisplayGroup (Pivoting lid shell, slim black bezel, glossy display glass, procedural BLS screen CanvasTexture)
```

---

## 2. Procedural Component Specifications

*(Proportions modeled after a realistic 14–16 inch precision workstation laptop: width `3.20` units, depth `2.20` units, closed thickness `0.16` units, scale `1 unit ≈ 10 cm`.)*

| Group | Geometry Construction Strategy | Material Assignment | Key Visual Details |
|---|---|---|---|
| **`baseChassis`** | Extruded rounded-rectangle profile (`THREE.ExtrudeGeometry`, `bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3`), underside corner rubber pads (`CylinderGeometry`), left/right I/O port dark recesses (`BoxGeometry`). | Anodized Aluminum (`#141923`, `metalness: 0.78`, `roughness: 0.34`) + Machined Chamfer Trim (`#8B95A5`, `metalness: 0.9`, `roughness: 0.22`). | Clean chamfer catching studio rim light; visible USB-C, HDMI, and DC port cutouts. |
| **`motherboardGroup`** | Custom stepped `ExtrudeGeometry` L/U-shaped PCB sitting inside `baseChassis` cavity; central metallic CPU + GPU dies (`BoxGeometry` + mirror silicon shader); `InstancedMesh` array of SMD capacitors & VRM inductors (`16–24` instances in 1 draw call). | Dark-Cobalt PCB (`#0B274C`, `roughness: 0.45`, `metalness: 0.15`) + procedural `CanvasTexture` copper/gold circuit trace lines (`512×512`). | Echoes BLS Royal Cobalt brand DNA while reading unmistakably like a real logic board. |
| **`coolingGroup`** | Extruded/curved `TubeGeometry` along `CatmullRomCurve3` for dual copper heatpipes connecting cold-plates to rear exhaust fin stack (`InstancedMesh` of 18 thin fins) + cylindrical radial fan shroud with curved impeller blades. | Copper Heatpipes (`#B86B3B`, `metalness: 0.88`, `roughness: 0.26`); Matte Carbon Fan Shroud (`#11151E`, `roughness: 0.65`). | Subtle slow fan spin **only** when `Thermal` is selected or during active inspection (never idle loop under reduced motion). |
| **`batteryGroup`** | Rounded-bevel multi-cell pouch cluster (`4` segmented `RoundedBox` / extruded cells) seated across front palm-rest bay with matte label strip and cable header. | Matte Charcoal Polymer (`#1A2232`, `roughness: 0.72`, `metalness: 0.05`) + crisp procedural cell spec stripes (`CanvasTexture`). | Realistic lithium-pack proportion occupying front internal volume. |
| **`ramStorageGroup`** | Two green/cobalt SO-DIMM PCB sticks (`BoxGeometry` + `InstancedMesh` DRAM ICs + gold contact edge pins) + one M.2 2280 NVMe SSD stick with copper/graphite thermal spreader label. | Cobalt/Black Stick PCB + Gold Contacts (`#F2C924`, `metalness: 0.92`, `roughness: 0.2`) + Graphite Label. | Distinct staggered lift in exploded view so users clearly distinguish RAM vs SSD. |
| **`keyboardDeckGroup`** | Upper aluminum C-deck plate with recessed key well (`ExtrudeGeometry` cutout), `InstancedMesh` of `~78` beveled keycaps (`1` draw call!) over subtle cyan-lit membrane plane, and recessed glass trackpad (`MeshPhysicalMaterial`). | Aluminum C-Deck (`#161D2A`) + Matte PBT Keycaps (`#161B24`, `roughness: 0.82`) + Backlight Accent (`#0095D9`, emissive intensity `0.22`). | Crisp key matrix without polygon bloat or separate mesh draw calls per key. |
| **`hingeGroup`** | Dual metallic hinge barrels (`CylinderGeometry` rotated on X-axis) + bracket arms anchored at `z = -1.06, y = 0.08`. | Machined Silver Metal (`#8B95A5`, `metalness: 0.92`, `roughness: 0.2`). | Realistic mechanical pivot matching `lidDisplayGroup` origin so lid never floats detached. |
| **`lidDisplayGroup`** | Pivoted around `hingeGroup` axis: thin aluminum A-cover with etched/inlaid subtle `BLS` emblem on back lid + slim matte inner bezel + recessed display plane with procedural `CanvasTexture` (`512×320` crisp BLS Diagnostic Boot UI) + thin `MeshPhysicalMaterial` glass reflection sheet (`clearcoat: 0.9`, `roughness: 0.08`). | Lid Shell (`#141923`), Bezel (`#090C12`), Screen Emissive (`CanvasTexture`, `emissiveIntensity: 0.75`). | Lid opens smoothly from `0°` (closed) to `108°` (open workstation pose). |

---

## 3. Lighting, Procedural Textures & Shadow Approach

- **Zero External HDRI / Texture Downloads:**
  - Studio reflections generated via `@react-three/drei`'s `<Environment resolution={256}>` containing 4 procedural `<Lightformer>` panels (overhead cool softbox, left Royal Cobalt `#0D4A8F` rim strip, right Electric Cyan `#22B8F0` diagnostic edge strip, subtle front warm bounce).
  - PCB traces, keyboard backlight mask, battery markings, and display screen UI are generated once at mount in lightweight `<canvas>` `THREE.CanvasTexture` buffers (`<= 512px`, `anisotropy: 4`), then disposed cleanly on unmount.
- **Shadows:** Grounded soft `<ContactShadows position={[0, -0.18, 0]} opacity={0.55} scale={7} blur={2.2} frames={1} />` (`frames={1}` bakes shadow once or refreshes only when pose shifts, avoiding costly per-frame shadow re-renders!).

---

## 4. Model Interaction States

| State ID | Description | Lid Angle (`rad`) | Vertical Explode (`0..1`) | Shell Opacity | Trigger / Transition |
|---|---|---|---|---|---|
| `S1_CLOSED` | Sleek closed aluminum slab at subtle 3/4 angle | `0` | `0` | `1.0` | Pre-scroll initial pose / reset |
| `S2_HERO` | Partially open (`98°`) floating in Precision Bench studio, screen lit | `1.71` (`98°`) | `0` | `1.0` | Default Hero load pose (smooth pointer parallax on desktop) |
| `S3_OPENING` | Scroll-driven transition opening lid to `108°` and tilting toward overhead angle | `1.88` (`108°`) | `0` | `1.0` | Hero → Anatomy scroll transition |
| `S4_OPEN_FULL` | Full workstation view ready for internal inspection | `1.88` | `0` | `1.0` | Entering Anatomy section |
| `S5_INTERNAL_PEEK` | Keyboard deck lifts and fades slightly (`opacity: 0.25`) revealing internal board/cooling | `1.92` | `0.35` | `keyboardDeck` translucent | Scroll Chapter 2 |
| `S6_EXPLODED` | Clean vertical strata separation across `lidDisplay`, `keyboardDeck`, `cooling/ramStorage`, `motherboard/battery`, `baseChassis` | `1.95` | `1.0` | `base`/`keyboard` `0.45` | Scroll Chapter 3 or `Exploded Overview` preset |
| `S7_SELECTED` | Active module elevated slightly further + emissive `#22B8F0` / `#F2C924` outline/tint; non-selected layers dim gently (`opacity: 0.35`) | `1.95` | `0.85` | Dimmed on non-target | Clicking 3D hotspot OR clicking HTML module tab |
| `S8_RESET` | Smooth eased return to `S4_OPEN_FULL` or `S2_HERO` | `1.71–1.88` | `0` | `1.0` | `Reset View` button or scrolling back to Hero |

---

## 5. Selectable Laptop Anatomy Specifications (8 Modules)

All 8 modules support **both** 3D raycast tap/click hotspots AND synchronized accessible HTML tab buttons (`#anatomy` panel). Hovering highlights subtly on desktop pointer devices, **never** gating information behind hover.

| ID | Module Name | 3D Group | Highlight & Exploded Offset (`Y`) | Camera Preset | Information Panel Content & Confirmed Service Link |
|---|---|---|---|---|---|
| `MOD-01` | **Display Panel** | `lidDisplayGroup` | Bright Cyan bezel pulse; lid raises `+0.42` | `Display & Hinge` | Flickering, cracked LCD/LED, dim backlight, dead pixels → *Screen & display replacement (all brands)* → Pre-fills WhatsApp/Enquiry. |
| `MOD-02` | **Keyboard & Input Deck** | `keyboardDeckGroup` | Cyan keycap glow; deck lifts `+0.65` | `Exploded Overview` | Non-working keys, liquid spill keys, erratic trackpad → *Keyboard replacement & input deck service*. |
| `MOD-03` | **Battery Pack** | `batteryGroup` | Precision Gold `#F2C924` rim tint; lifts `+0.22` | `Exploded Overview` | Rapid drain, battery not charging, swollen pack → *Battery replacement & power diagnostics*. |
| `MOD-04` | **Thermal Fan & Copper Heatpipe** | `coolingGroup` | Copper thermal glow + impeller spin; lifts `+0.48` | `Thermal & Fan Zone` | Overheating, thermal throttling, loud fan noise → *Thermal repaste & cooling system cleaning*. |
| `MOD-05` | **Motherboard** | `motherboardGroup` | Cyan trace highlight on cobalt PCB; lifts `+0.28` | `Logic Board` | No power, sudden shutdown, dead USB/charging IC, liquid damage → *Chip-level motherboard repair & liquid damage recovery*. |
| `MOD-06` | **SSD & Storage** | `ramStorageGroup` (NVMe mesh) | Gold M.2 highlight; lifts `+0.45` | `Logic Board` | Slow boot, drive not detected, OS corruption → *SSD upgrades & data recovery*. |
| `MOD-07` | **RAM (Memory)** | `ramStorageGroup` (SO-DIMM meshes) | Cyan edge glow; lifts `+0.45` | `Logic Board` | Multitasking lag, memory errors, upgrade request → *RAM upgrades & memory diagnostics*. |
| `MOD-08` | **Hinge Assembly** | `hingeGroup` | Silver/Cyan metallic rim pulse; subtle `+0.18` | `Display & Hinge` | Loose lid, creaking hinge, broken corner mount → *Hinge & chassis repair*. |

---

## 6. Performance, Mobile Simplification & WebGL Fallback

### Performance Guardrails
- **Dynamic Loading:** Hero and Anatomy 3D `<Canvas>` loaded via `next/dynamic(..., { ssr: false })` inside a React ErrorBoundary + `Suspense`. Text, services, and Call/WhatsApp buttons render in SSR HTML at `t = 0`.
- **DPR Scaling:** Desktop `dpr={[1, 1.75]}` (capped `<= 2.0`), Mobile `dpr={[1, 1.35]}`.
- **Visibility & On-Demand Rendering:** `IntersectionObserver` tracks canvas visibility; when off-screen, `frameloop="never"` / paused tick stops all GPU draws completely. When stationary on screen, `invalidate()` only runs during active pointer parallax, animations, or fan inspection.
- **No Per-Frame Geometry Rebuilds:** Zero `computeVertexNormals()` or geometry instantiation inside `useFrame`. All geometries and `CanvasTexture`s are memoized once with `useMemo` and disposed on unmount.

### Mobile Simplification (`< 768px`)
- Reduce SMD `InstancedMesh` count (`24 → 12`) and keycap bevel segments (`3 → 1`).
- Disable continuous pointer parallax and disable `ContactShadows` live re-baking (`frames={1}` only).
- Compact fixed-height `260px` canvas (`touch-action: pan-y` on canvas wrapper) paired with horizontal pill buttons below so finger scrolling never stalls on the 3D canvas.

### WebGL Fallback Strategy
Triggered automatically if:
1. WebGL2/WebGL1 context creation fails (`!isWebGLAvailable()`),
2. `webglcontextlost` fires and fails to recover, or
3. `prefers-reduced-motion: reduce` prefers minimal 3D overhead (renders static 3D snap or static SVG/CSS Precision Bench hardware schematic).
- **Fallback Render:** A crisp, layered SVG + CSS dark anodized laptop architectural blueprint card preserving the `#0D4A8F` / `#22B8F0` / `#F2C924` aesthetic and clickable module buttons—keeping **100% of Anatomy information, Triage, Services, and Call/WhatsApp conversion** fully functional.
