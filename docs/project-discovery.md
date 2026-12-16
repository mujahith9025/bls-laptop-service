# BLS Laptop Service — Phase 1: Project Discovery, Reference Analysis & Requirements

> **Phase:** 1 — Discovery, Reference Analysis & Requirements (Locked Baseline — No Application Code Written)  
> **Date:** 2026-12-13  
> **Project Root:** `d:\My Project\bls-laptop-service`  
> **Document Path:** `d:\My Project\bls-laptop-service\docs\project-discovery.md`

---

## 1. Project Overview

### Objective
Plan an original, high-craft, 3D-enhanced web presence for **BLS Laptop Service** (Old Pallavaram, Chennai) that elevates a local multi-device hardware repair and custom PC workshop into a trustworthy, precision-engineered digital brand — converting local visitors into genuine enquiries via Click-to-Call, WhatsApp Business, Google Maps directions, and a structured client-side enquiry summary.

### Core Positioning
- **Category:** Laptop, Desktop, Mobile & Tablet Repair Center + Custom PC Builder (B2C & local SMB walk-in / enquiry service).
- **Strategic Shift:** Move away from generic template repair sites (stock photos of smiling technicians, unverified discount badges, cluttered pricing tables) toward a **precision-workshop digital showroom** inspired by the motion discipline, single-scene storytelling, and hardware tactility of the studied 3D references — while keeping fast load times, mobile reliability, and clear conversion paths front and center.
- **Fact-Integrity Rule:** Confirmed facts are strictly separated from unverified assumptions throughout this document. No unconfirmed history, certifications, turnaround SLAs, pricing, warranties, staff profiles, or fabricated testimonials are invented.

---

## 2. Business Requirements

### Confirmed Business & Google Maps Facts
| Field | Confirmed Value | Source |
|---|---|---|
| **Business Name** | BLS Laptop Service (`BLS Laptop service` on Maps; brand badge reads `BLS LAPTOP MOBILE SERVICE`) | Project brief, Google Maps, uploaded logo |
| **Category** | Laptop, Desktop, Mobile, Tablet Repair & Custom PC Building (`Computer repair service` on Maps) | Owner confirmation + Google Maps |
| **Address** | Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu – 600117 | Project brief + Google Maps |
| **Plus Code & Coordinates** | `X54C+4G Tambaram, Tamil Nadu` (`12.9553337, 80.1713548`) | Google Maps |
| **Primary Phone & WhatsApp Business** | `+91 97898 60286` *(primary for both voice calls and WhatsApp Business)* | Owner confirmation |
| **Secondary Phone & WhatsApp** | `+91 84281 86305` *(secondary for both voice calls and WhatsApp; listed as `084281 86305` on Google Maps)* | Owner confirmation + Google Maps |
| **Weekly Operating Hours** | **Mon–Sat:** `10:00 AM – 9:00 PM` · **Sun:** `10:30 AM – 9:00 PM` | Google Maps |
| **Google Maps Rating** | `4.9` stars across `84 reviews` (5★: 77, 4★: 5, 3★: 1, 2★: 1, 1★: 0); no website currently linked | Google Maps |
| **Nearby Landmarks / Service Radius** | Pallavaram, Tirusulam, Chennai International Airport, Chromepet, Kovilambakkam, Madipakkam, Nanganallur, Pammal, Tambaram | Google Maps labels |

### Confirmed Service Scope (All Brands)
1. **Laptops (All Brands):** Chip-level motherboard repair, screen/display replacement, keyboards, batteries, thermal repaste & cooling, SSD & RAM upgrades, hinge/chassis repair, liquid damage recovery, data recovery, and general hardware/software troubleshooting.
2. **Desktops (All Brands):** Full desktop diagnostics, motherboard/component repair, storage/memory/GPU upgrades, thermal maintenance, and power/display troubleshooting.
3. **Custom PC Builds:** Custom desktop PCs configured and built to each customer's performance needs, workload, and budget requirements.
4. **Mobiles & Tablets (All Brands):** Complete mobile phone and tablet repair and service solutions across all brands.

### Brand Logo & Standard Terms Policy
- **Logo & Visual Identity:** Reimagine the uploaded BLS card emblem—preserving the slanted geometric `BLS` monogram, the 4-device wireframe silhouette (Desktop Monitor, Laptop, Smartphone, Tablet), and the **Royal Cobalt (`#0D4A8F`) + Electric Cyan (`#0095D9`) + Precision Gold (`#F2C924`)** color DNA—upgraded into a crisp vector SVG and dark precision-studio system.
- **Standard Terms:** Use clean, neutral **standard repair workflow terms** (upfront inspection, customer approval before repair/parts replacement, standard handling notes) centralized in `src/data/business.ts` so the owner can modify pricing, diagnostic fees, or warranty wording anytime later.

### Primary Business Objectives & Guardrails
1. **Immediate Local Trust:** Communicate technical competence, verified Google Maps standing (`4.9★ · 84 reviews`), and Old Pallavaram workshop legitimacy.
2. **Clear Multi-Device Discovery:** Help customers identify Laptop, Desktop, Custom PC, Mobile, or Tablet needs quickly.
3. **Frictionless Client-Side Conversion:** Convert visitors via **Click-to-Call**, **pre-filled WhatsApp Business builder**, **Google Maps directions**, and a **client-side enquiry summary**.
4. **Guardrails:** No invented pricing tables, fixed turnaround SLAs, fake testimonials, or unconfirmed certifications; no heavy 3D bottlenecks blocking mobile callers.

---

## 3. Existing Codebase & Environment Audit

### Workspace Inspection (`d:\My Project` & `d:\Project`)
| Path | Observed Contents | Status for BLS Laptop Service |
|---|---|---|
| `d:\My Project` | Parent workspace holding an unrelated `.git` repo (HEAD `1350502`: deleted `RepairFirst AI/` files) and separate folders (`.playwright-cli`, `BuildMyRig`, `HabitFlow`, `nukepc-reverse-engineering`, `Safe Steps`, `Streak & Spend`, `WebInspect AI`). No `package.json` at root. | Parent workspace only; unrelated files untouched. |
| `d:\Project` | Contains unrelated folders (`ai-health-assistant`, `deenly`, `DemandIQ`, `HabitFlow`, `local_rag_app`, `student_performance_predictor`). No `package.json` at root. | Empty of BLS project. |
| `d:\My Project\bls-laptop-service` | **Locked target project root** (initialized in Phase 1 with `docs/project-discovery.md` only; no app code or `node_modules` yet). | Ready for Phase 2 design system & Phase 3 scaffold. |

### Baseline Environment Summary
- **Existing Framework / Version / Dependencies / Backend / Deployment:** None (greenfield project).
- **Package Manager:** `npm 11.21.3` installed (`pnpm`, `yarn`, `bun` are **not** installed).
- **Runtime & VCS:** `node v26.14.0`, `git`, `gh` (GitHub CLI), `python 3.11` installed.
- **QA & Design CLIs:** `playwright-cli.ps1`, `21st.ps1`, `gsd-sdk.ps1` installed globally.
- **3D & Hosting CLIs Not Installed:** `blender` (`NOT FOUND`), `vercel` (`NOT FOUND`). *(Note: Blender is not needed for v1 because the procedural Three.js model strategy was selected.)*
- **Code Review CLI:** `coderabbit.exe` installed, currently **signed out** (`Status: signed out`).

---

## 4. Reference Analysis

All 11 references were inspected within their actual access boundaries. Eight GitHub showcase repositories intentionally omit source code (providing architecture notes, design docs, prompts, pseudocode, and screenshots), one repository (`cafe-3d-scroll`) contains full Next.js source code, and the two live web URLs were inspected in a headless browser.

### Reference Inspection Matrix

| Reference | Access Status & Limitation | Key Technical & Creative Findings |
|---|---|---|
| **[perfume-ecorce-showcase](https://github.com/alagappan567/perfume-ecorce-showcase)** | Public showcase repo (`README.md`, `DESIGN.md`, `PSEUDOCODE.md`, `PROMPTS.md`, screenshots). **Source code is private.** | Next.js + React + R3F/Three.js + GSAP ScrollTrigger + Lenis. **Single shared clock** (`GSAP tick` drives Lenis, ScrollTrigger, and `renderer.advance()` so DOM and 3D stay frame-locked). **One persistent 3D hero object** follows DOM placeholder bounding rects via `screen_to_world` + `IntersectionObserver`. Preloader pre-compiles shaders & uploads textures across frames. Device-tier resolution scaling. |
| **[genzwebdeveloper.com](https://www.genzwebdeveloper.com/)** | Live site inspected via browser subagent (HTTP 200). Compiled Next.js bundles; source private. | **Screenplay-chapter portfolio** (`01 Sunrise` to `09 That's a Wrap`) on `#05060a` obsidian ground using `InstrumentSerif-Italic` + geometric sans HUD. Renders **0 `<canvas>` elements** — streams 20 pre-rendered HEVC `.mp4` segments (`s00.hevc.mp4`–`s09.hevc.mp4`) synchronized with `film.json`, plus a floating WhatsApp FAB and 5-step brief modal. **Limitation observed:** Heavy video streaming triggered a `"Slow connection"` warning banner and brief chapter-jump lag. |
| **[instagram.com/p/DanyLowPTb6/](https://www.instagram.com/p/DanyLowPTb6/)** | Public reel frame, caption & comment count (`646`) visible after dismissing signup modal. Interactive actions/logged-in views & full playback analysis gated behind login. | Posted by `genz.webdeveloper` (July 10, 2026). Visible frame shows a dark `"Fruitivo."` web presentation above a green-backlit laptop keyboard; caption highlights smooth animations, modern UI, and premium UX. Used as visual mood reference only. |
| **[ktm-bikeville-showcase](https://github.com/alagappan567/ktm-bikeville-showcase)** | Public notes/pseudocode/screenshots repo (`how-we-made.md` read). **Source private.** | Next.js App Router + plain CSS + GSAP ScrollTrigger + Lenis (desktop only; native scroll on touch) + raw Three.js shaders. Separates **scroll-scrubbed**, **timed trigger**, and **cursor-only** motion; pauses off-screen scenes; uses variable-width typography (`Saira`) for motion-linked lettering; demonstrates depth/normal-mapped real photography (~1 MB). |
| **[noolam-saree-showcase](https://github.com/alagappan567/noolam-saree-showcase)** | Public notes/prompts/screenshots repo (`HOW-WE-MADE.md` read). **Source private.** | Next.js + AI studio imagery + open-source lifestyle media. Cohesive house-style discipline across sections, drag carousels, tilting cards, lifting micro-interactions, and screenshot-verified section iteration. |
| **[lays-crunch-experience](https://github.com/alagappan567/lays-crunch-experience)** | Public notes/pseudocode/screenshots repo (`HOW-WE-DID-IT.md` read). **Source private.** | Vite + Three.js + GSAP + Lenis. Fixed WebGL canvas behind HTML reading shared scroll state; `gltf-transform` compression; ignores mobile URL-bar height resizes to prevent ScrollTrigger jumps. |
| **[lipstick-3d-site-notes](https://github.com/alagappan567/lipstick-3d-site-notes)** | Public notes/prompts/screenshots repo (`how-we-made-it.md` read). **Source private.** | Vite + Three.js + GSAP ScrollTrigger + Lenis. **Procedural geometry built in code** (lathed profiles with `open`/`twist` state parameters) eliminating heavy GLB downloads and licensing issues; single GSAP timeline writing normalized `[0,1]` chapter values into a shared state object read by both DOM and 3D; interactive stacked-SVG preview without external raster assets. |
| **[cineverse-showcase](https://github.com/alagappan567/cineverse-showcase)** | Public README + screenshots (`README.md` read). **Source private.** | Next.js + React + TypeScript + R3F/Three.js + GSAP + Motion + Lenis + Tailwind + Zustand. Features a curved 3D panorama ring (drag velocity + friction + snap) and camera-clamped 3D spatial exploration with preset viewpoints and off-axis culling. |
| **[restaurant-premium](https://github.com/alagappan567/restaurant-premium)** | Public notes/prompts/screenshots repo (`HOW-WE-MADE.md` read). **Source private.** | **Content-first single-data-file architecture** (one data module feeds all sections). Includes mobile-first adaptation and headless browser FPS profiling (removing hidden off-screen shadow redraws raised mobile scroll FPS from 19–43 to 48–54 fps). |
| **[matchday-arena-showcase](https://github.com/alagappan567/matchday-arena-showcase)** | Public notes/prompts/screenshots repo (`HOW-WE-MADE.md` read). **Source private.** | Three.js WebGL static build. **On-demand rendering** (draws only when camera/state changes), cached shadow maps, hardware-tier presets (laptop 1.5x–2x vs phone DPR/tap/no-heavy-blur), and smooth straight-line eased camera flights between presets. |
| **[cafe-3d-scroll](https://github.com/alagappan567/cafe-3d-scroll)** | **Full Next.js source repo inspected** (`package.json`, `page.tsx`, `ScrollCanvas.tsx`, `SiteAnimations.tsx`, `OceanScene.tsx`). | Next.js `16.2.9`, React `19.2.4`, Tailwind `v4`, Three.js `0.185`, R3F `9.6.1`, Drei `10.7.7`, GSAP `3.15`, Lenis `1.3.23`, Framer Motion `12.41`, Playwright `1.61`. **Anti-patterns to avoid:** `ScrollCanvas.tsx` preloads 300 JPEG frames (`ezgif-frame-001.jpg`..`300.jpg`) per canvas, and `OceanScene.tsx` runs `geo.computeVertexNormals()` on a 120×120 grid every frame. |

---

## 5. Reference Techniques Worth Adapting (Original BLS Transformations)

| # | Reference Technique | Source Inspiration | Original BLS Laptop Service Transformation |
|---|---|---|---|
| 1 | **Cinematic 3D presentation & lighting** | `perfume-ecorce`, `matchday-arena` | A precision dark-anodized & brushed-aluminum studio bay ("The Diagnostic Bench") with procedural studio lighting, royal cobalt/cyan diagnostic key lights, and warm gold circuit highlights illuminating an original procedural unbranded laptop. |
| 2 | **Smooth scroll + single-clock sync** | `perfume-ecorce` (`One clock`), `ktm-bikeville` | Unified GSAP ticker driving Lenis (desktop only; native touch scroll on mobile), `ScrollTrigger`, and R3F controlled rendering so DOM callouts and 3D laptop rotation stay locked. |
| 3 | **Scroll-triggered chapter storytelling** | `lipstick-3d` (shared `[0,1]` pose state), `ktm-bikeville` | A pinned "Diagnostic Journey" where scrolling smoothly opens the procedural laptop lid, transitions into an exploded hardware inspection view, and aligns each internal layer with plain-language service callouts. |
| 4 | **Camera movement & clamped transitions** | `matchday-arena`, `cineverse` | Smooth eased camera flights between presets (`Full Chassis` → `Thermal & Fan Zone` → `Logic Board` → `Display Hinge`) with strict bounding clamps so user drag/orbit never clips inside meshes. |
| 5 | **Interactive 3D object & exploded anatomy** | `lipstick-3d` (procedural geometry + `open`/`twist`), `perfume-ecorce` | An interactive procedural 3D laptop assembly where clicking or hovering a zone elevates that sub-assembly (Display, Keyboard Deck, Battery, Thermal Fan/Heatpipe, Motherboard, SSD, RAM, Hinges) and opens a diagnostic panel linking directly to WhatsApp/enquiry. |
| 6 | **Rich gradients & color combinations** | `perfume-ecorce`, `genzwebdeveloper.com` | **Original "BLS Precision Cobalt" Palette (Reimagined from Uploaded Logo):** Deep Obsidian Canvas (`#060911`), Dark Precision Slate (`#0D1320`), BLS Royal Cobalt (`#0D4A8F`), Electric Cyan Highlight (`#0095D9` / `#22B8F0`), Precision Gold Accent (`#F2C924`), and Crisp Alabaster (`#F4F6FA`) contrast bands. |
| 7 | **Depth, reflections, shadows & relighting** | `ktm-bikeville`, `matchday-arena` | Physically based Three.js anodized aluminum, frosted keycaps, glossy display glass, copper heatpipe, and dark-cobalt PCB materials with soft baked/contact shadows and subtle procedural PCB trace CanvasTexture. |
| 8 | **Layered visual storytelling** | `perfume-ecorce`, `restaurant-premium` | Keep the center viewport clear for the 3D laptop path while diagnostic cards, multi-device tiles (Desktop, Custom PC, Mobile, Tablet), and Chennai trust cues occupy clean side lanes. |
| 9 | **Animated typography** | `ktm-bikeville`, `perfume-ecorce` | Precision technical sans-serif display type (`Space Grotesk` or `Plus Jakarta Sans` + `JetBrains Mono` for diagnostic specs/codes) with crisp mask reveals and subtle scroll-velocity lean on ticker strips. |
| 10 | **Premium hover interactions** | `noolam-saree`, `restaurant-premium`, `genzwebdeveloper` | Magnetic subtle hover on primary CTAs, 3D-perspective tilt on service/device cards (desktop pointer only), and interactive SVG thermal/circuit pulse lines. |
| 11 | **Responsive animation techniques** | `ktm-bikeville`, `restaurant-premium`, `lays-crunch` | Separate mobile choreography: disable Lenis on touch, set `ScrollTrigger.config({ ignoreMobileResize: true })`, convert horizontal tracks to vertical tap-cards, and place the 3D canvas in a fixed top split-pane on phones. |
| 12 | **Loading & performance optimization** | `lipstick-3d`, `matchday-arena`, `cafe-3d-scroll` (anti-pattern) | Procedural geometry (< 100 KB JS, zero GLB download wait), asynchronous shader warm-up, on-demand rendering when idle, `IntersectionObserver` pausing off-screen WebGL, and instant SSR Call/WhatsApp header at `t=0`. |

---

## 6. Original BLS Creative Opportunities (Evaluated Concepts)

### A. Cinematic Hero — *"The Precision Bench"*
- **Purpose:** Establish immediate authority, Chennai workshop legitimacy, and visual craft within 2 seconds while keeping primary conversion (`Call +91 97898 60286`, `WhatsApp`, `Visit Shop`) usable above the fold (`1280×800` and `390×844`).
- **Interaction:** Controlled ambient float and subtle pointer parallax on desktop; initial scroll smoothly opens the laptop lid and powers on the screen with a reimagined `BLS` diagnostic boot graphic.
- **Visual Treatment:** Deep Obsidian `#060911` studio backdrop with Royal Cobalt/Cyan radial rim light, soft contact shadow beneath the procedural aluminum laptop, crisp headline + 1-sentence multi-device value prop + primary CTAs.
- **Technical Complexity:** **Medium** (procedural Three.js chassis/hinge/screen + procedural `CanvasTexture` screen & keyboard + `ContactShadows`).
- **Mobile Alternative:** Reduced DPR (`max 1.5`) simplified procedural scene (or high-contrast static fallback when reduced-motion/no-WebGL) with immediate pinned CTAs.

### B. Interactive Laptop Anatomy — *"Inside Your Machine"*
- **Purpose:** Help visitors visually understand confirmed laptop/desktop repair modules and send an accurate enquiry.
- **Interaction:** Clicking a component tab or tapping a 3D hotspot smoothly separates the procedural laptop layers vertically and illuminates the selected module:
  - **Display Panel**, **Keyboard & Input Deck**, **Battery Pack**, **Thermal Fan & Copper Heatpipe (Repaste)**, **Motherboard (Chip-Level Repair)**, **NVMe/SATA Storage & Data Recovery**, **Memory (RAM)**, and **Hinge Assembly**.
- **Visual Treatment:** Translucent ghosted outer chassis with Electric Cyan (`#22B8F0`) / Precision Gold (`#F2C924`) highlight on the active component and a clean spec card with *"Enquire on WhatsApp (+91 97898 60286)"*.
- **Technical Complexity:** **Medium-High** (clean hierarchical `THREE.Group` sub-assemblies driven by GSAP/lerp offsets + accessible keyboard/button tab controls).
- **Mobile Alternative:** Compact top 3D viewer paired with horizontal scrollable pill tabs below (`Motherboard`, `Screen`, `Thermal`, `Battery`, `SSD/RAM`, `Hinges`) so tapping never conflicts with page scroll.

### C. Multi-Device & Custom PC Triage — *"What Needs Fixing or Building?"*
- **Purpose:** Cover the full confirmed scope—Laptops, Desktops, Custom PC Builds, Mobiles, and Tablets across all brands—without crowding the 3D laptop section.
- **Interaction:** Interactive device-category switcher (`Laptop` | `Desktop` | `Custom PC Build` | `Mobile` | `Tablet`) + symptom/requirement pills that update a live **Client-Side Enquiry Summary** and generate a one-click pre-filled WhatsApp Business message to `+91 97898 60286`.
- **Visual Treatment:** Animated 4-device wireframe emblem (adapted from the uploaded BLS logo) + clean high-contrast cards with crisp custom technical SVG icons.
- **Technical Complexity:** **Low-Medium** (React state + GSAP transitions + URI builders).
- **Mobile Alternative:** Stacked tap-to-select pills with sticky bottom WhatsApp action.

### D. Confirmed Service Showcase & Custom PC Builder Showcase
- **Purpose:** Clearly present all confirmed capabilities: chip-level motherboard repair, screens, keyboards, batteries, thermal repaste, SSD/RAM upgrades, hinges, liquid damage, data recovery, desktop repair, all-brand mobile & tablet service, and custom PC builds tailored to user needs.
- **Interaction:** Subtle desktop 3D tilt hover + *"Add to Enquiry Summary"* button on any service card.
- **Visual Treatment:** Alternating Dark Precision Slate (`#0D1320`) and Crisp Alabaster (`#F4F6FA`) bento grids with zero nested-card clutter.
- **Technical Complexity:** **Low** (Tailwind + CSS/GSAP micro-interactions).
- **Mobile Alternative:** Single-column scannable cards with large touch targets.

### E. Customer Conversion — *"Direct Old Pallavaram Workshop Hub"*
- **Purpose:** Make contacting or visiting Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram effortless.
- **Interaction:**
  1. **Client-Side Enquiry Summary & WhatsApp Business Builder:** Device type, brand, issue/custom-PC requirement, customer name, and preferred callback/visit note compiled into a copyable summary + instant `https://wa.me/919789860286?text=...` button (with secondary option for `+91 84281 86305`).
  2. **One-Tap Voice Call & Address Copy:** Primary `+91 97898 60286`, Secondary `+91 84281 86305`, and copy-to-clipboard address button.
  3. **Verified Google Maps Location Card:** Hours (`Mon–Sat 10:00 AM–9:00 PM`, `Sun 10:30 AM–9:00 PM`), rating (`4.9★ · 84 reviews`), Plus Code (`X54C+4G`), and direct Google Maps link.
- **Technical Complexity:** **Low** (100% client-side; zero backend/DB required).
- **Mobile Alternative:** Sticky thumb-friendly bottom conversion bar (`Call` | `WhatsApp` | `Directions`) shown after scrolling past the hero.

---

## 7. Recommended Website Pages and Sections

A **focused single-page experience (`/`)** maximizes narrative flow and instant local conversion.

### Recommended Primary Landing Architecture (`/`)
1. **Top Navigation Bar:** Reimagined geometric `BLS` SVG mark, 4 anchor links (`Anatomy`, `Services`, `Custom PCs`, `Visit`), and 1 primary CTA (`WhatsApp +91 97898 60286`).
2. **Section 1 — Cinematic Hero:** Procedural 3D floating laptop + headline + 1-sentence clarity covering Laptops, Desktops, Custom PCs, Mobiles & Tablets (all brands) + `WhatsApp / Enquire` & `Explore Hardware` CTAs (100% visible above the fold at `1280×800`).
3. **Section 2 — Verified Local Trust Strip:** Old Pallavaram / Pallava Garden workshop presence, Google Maps `4.9★ (84 reviews)` rating, operating hours (`Mon–Sat 10 AM–9 PM`, `Sun 10:30 AM–9 PM`), and multi-brand capability.
4. **Section 3 — Interactive Laptop Anatomy (3D Exploded View):** Procedural 3D exploded component explorer (`Motherboard`, `Thermal`, `Display`, `Battery`, `SSD/RAM`, `Keyboard`, `Hinges`).
5. **Section 4 — Multi-Device Triage & Custom PC Configurator Brief:** Interactive selector (`Laptop`, `Desktop`, `Custom PC Build`, `Mobile`, `Tablet`) feeding the client-side enquiry summary.
6. **Section 5 — Confirmed Services Showcase:** Clean bento/grid covering Laptop & Desktop Chip-Level/Component Repairs, Mobile & Tablet Service (all brands), and Custom PC Building.
7. **Section 6 — Standard Process & Editable Terms:** Transparent 4-step workflow (*Check-in → Diagnostic Quote → Precision Repair/Build → Verification*) driven by `src/data/business.ts` for easy owner updates.
8. **Section 7 — Location, Contact & Client-Side Enquiry Summary Hub:** Live summary + WhatsApp Business launcher (`+91 97898 60286` primary, `+91 84281 86305` secondary), verified Pallava Garden address, Plus Code `X54C+4G`, hours, and Google Maps directions.
9. **Footer:** Oversized restrained reimagined `BLS` wordmark + 4-device wireframe emblem, quick links, and surrounding Chennai service areas (Pallavaram, Chromepet, Tirusulam, Tambaram, Madipakkam, Nanganallur).

---

## 8. Recommended User Journeys

1. **Urgent Breakdown User (Mobile, High Intent):**
   - Lands on Hero → sees Old Pallavaram address & instant `Call +91 97898 60286` / `WhatsApp` CTA → reaches BLS within 5 seconds without waiting for heavy assets.
2. **Symptom-Uncertain User (Desktop or Mobile, Medium Intent):**
   - Scrolls into **Interactive Laptop Anatomy** or **Multi-Device Triage** → taps their failing part or device category → clicks *"Send on WhatsApp"* with their structured summary pre-filled.
3. **Custom PC / Careful Evaluator (Desktop, Medium-High Intent):**
   - Inspects BLS's 3D engineering aesthetic, verified `4.9★ (84 reviews)` Google Maps trust signals, and standard workflow terms → selects Custom PC workload/requirements in the enquiry summary → initiates WhatsApp consultation or calls directly.

---

## 9. Recommended Technology Stack (Locked)

| Technology | Decision | Rationale |
|---|---|---|
| **Next.js (App Router)** | **Selected** | SSR/SSG HTML for instant local SEO & zero-delay first paint before WebGL hydrates. |
| **React (19.x) + TypeScript** | **Selected** | Strict type safety for `src/data/business.ts`, procedural 3D sub-assembly props, and enquiry summary builder. |
| **Tailwind CSS (v4)** | **Selected** | Clean 3-layer CSS token mapping (`@theme` / `:root`) and minimal runtime CSS overhead. |
| **Three.js + React Three Fiber + Drei** | **Selected** | Declarative procedural 3D laptop assembly (`Canvas`, `ContactShadows`, procedural PBR materials/geometries) with `Suspense` and WebGL fallback. |
| **GSAP + ScrollTrigger** | **Selected** | Frame-locked scroll scrubbing, lid/exploded-layer choreography, and `ignoreMobileResize: true`. |
| **Lenis** | **Selected (Desktop Only)** | Enabled only on fine-pointer desktop (`matchMedia("(pointer: fine)")`); native scrolling preserved on touch devices. |
| **Zustand** | **Deferred / Not Needed** | Clean React Context + URL/state hooks handle the enquiry summary and active 3D part cleanly without extra bundle weight. |
| **Supabase / Neon** | **Excluded (Not Needed)** | Confirmed v1 conversion uses Click-to-Call, WhatsApp Business builder, Google Maps directions, and client-side enquiry summary—no backend DB required. |
| **Playwright** | **Selected (Dev/QA)** | Multi-viewport screenshot and FPS verification via installed `playwright-cli` / Playwright runner. |

---

## 10. 3D and Visual Asset Requirements (Procedural Strategy)

1. **Procedural Multi-Part Three.js Laptop Assembly (Locked Choice):**
   - **Hierarchy (`THREE.Group`):** `laptopRoot` → `baseChassis` (machined aluminum unibody + rubber feet + side USB-C/HDMI port recesses), `motherboardGroup` (dark-cobalt PCB + CPU/GPU die + SMD/capacitor arrays + VRM inductors), `coolingGroup` (dual copper heatpipes + radial fin fan), `batteryGroup` (multi-cell lithium pack), `ramStorageGroup` (dual SO-DIMM sticks + M.2 NVMe SSD), `keyboardDeckGroup` (recessed backlit keycap grid + glass trackpad), `hingeGroup`, and `lidDisplayGroup` (slim bezel + glowing screen shader/CanvasTexture showing a crisp BLS diagnostic UI).
   - **Weight & Licensing:** ~0 external `.glb` download overhead, zero third-party mesh licensing risk, instant instantiation, and exact programmatic control over lid angle and vertical exploded-view separation.
2. **Procedural Textures & Lighting:**
   - Programmatic `THREE.CanvasTexture` / `DataTexture` for subtle PCB traces, brushed aluminum roughness, keycap legends, and crisp display UI—zero multi-megabyte external texture downloads.
   - Procedural Three.js `RoomEnvironment` / lightformers (`Environment` + `Lightformer` from Drei) so no external `.hdr` file fetch can stall first render.
3. **Brand Vector & Media Assets:**
   - Reimagined `BLS` SVG monogram + 4-device wireframe emblem (Desktop, Laptop, Mobile, Tablet) derived directly from the owner's uploaded card image.
   - Optional static high-res fallback still image for `prefers-reduced-motion` and WebGL-unavailable devices.

---

## 11. Performance and Responsive Requirements

| Dimension | Requirement & Concrete Target |
|---|---|
| **Core Web Vitals** | **LCP ≤ 2.5s** (SSR HTML hero text & CTAs paint immediately), **CLS < 0.05**, **INP ≤ 200ms**. |
| **WebGL & Mobile GPU Tiers** | Desktop DPR capped at `1.5–2.0`; Mobile DPR capped at `1.0–1.5`; no heavy post-processing bloom/SSAO on mobile; `frameloop="demand"` or paused RAF when stationary/off-screen (`IntersectionObserver`). |
| **Asset Loading** | Dynamic-import R3F scene (`next/dynamic(..., { ssr: false })`) so primary HTML, fonts, and Click-to-Call/WhatsApp buttons are interactive immediately; **zero** 300-frame JPEG preloads or heavy video streams. |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | Disable smooth-scroll easing, camera fly-throughs, floating idle loops, and scroll-pin scrubbing; render a clean static angled view and instant tab transitions. |
| **SEO & Local Discovery** | Semantic `<main>`, single `<h1>`, `LocalBusiness` / `ComputerRepair` JSON-LD with verified address, Plus Code, coordinates (`12.9553337, 80.1713548`), hours, and both phone numbers (`+91 97898 60286`, `+91 84281 86305`). |
| **Browser & Viewport Matrix** | Verify at `1440×900`, `1280×800` (above-the-fold hero check), `768×1024`, and `390×844` across Chromium and WebKit/Safari. |

---

## 12. Installed Skill and MCP Capability Map

Verified directly against `C:\Users\Mujahith\.gemini\`, `C:\Users\Mujahith\.agents\`, and MCP server/plugin status:

### A. Requested Skills Verification
| Requested Name | Actual Installed Status & Location | Readiness / Notes |
|---|---|---|
| `motion-sites-web-builder` | **Installed as `motionsites-web-builder`** (`C:\Users\Mujahith\.gemini\config\skills\motionsites-web-builder\SKILL.md`) | Ready (uses bundled `examples/INDEX.md` & `scripts/shoot.py`; MotionSites MCP not connected). |
| `design` | **Installed** (`C:\Users\Mujahith\.agents\skills\design\SKILL.md`) | Ready for brand identity & logo/icon direction. |
| `design-system` | **Installed** (`C:\Users\Mujahith\.agents\skills\design-system\SKILL.md`) | Ready for 3-layer CSS token architecture. |
| `design-taste-frontend` | **Installed in `taste-skill`** (`C:\Users\Mujahith\.gemini\config\skills\taste-skill\SKILL.md`, `name: design-taste-frontend`) | Ready (Node v26.14.0 present). |
| `21st-ui-explore` / `review` / `build` / `cli-use` | **Installed** (`C:\Users\Mujahith\.gemini\config\skills\21st-ui-*\SKILL.md`) | Ready via `21st.ps1` CLI (`21st` MCP not configured). |
| `impeccable` | **Installed** (`C:\Users\Mujahith\.gemini\config\skills\impeccable\SKILL.md`) | Ready (`shape`, `audit`, `polish`, `optimize`, `adapt`). |
| `hallmark` | **Installed** (`C:\Users\Mujahith\.gemini\config\skills\hallmark\SKILL.md`) | Ready (`sloplint.mjs` quality floor & critique). |
| `web-design-guidelines` | **Installed** (`C:\Users\Mujahith\.gemini\config\skills\web-design-guidelines\SKILL.md`) | Ready (bundled `references/command.md`). |
| `gsd-discuss-phase` / `plan-phase` / `execute-phase` | **Installed** (`C:\Users\Mujahith\.gemini\config\skills\gsd-*\SKILL.md` & `.gemini\antigravity\skills\gsd-*`) | Ready (`gsd-sdk.ps1` installed). |
| `gsd-verify-work` | **Installed** (`C:\Users\Mujahith\.gemini\antigravity\skills\gsd-verify-work\SKILL.md`) | Ready (located in `.gemini\antigravity\skills\`). |
| `playwright-cli` | **Installed** (`C:\Users\Mujahith\.agents\skills\playwright-cli\SKILL.md` + `playwright-cli.ps1`) | Ready for browser screenshots & QA. |
| `code-review` | **Installed (Plugin)** (`C:\Users\Mujahith\.gemini\config\plugins\coderabbit\skills\code-review\SKILL.md` + `coderabbit.exe`) | **Blocked on Auth:** `coderabbit auth status` reports `signed out`. Sign in before Phase 4/5 reviews. |
| `autofix` | **Installed (Plugin)** (`C:\Users\Mujahith\.gemini\config\plugins\coderabbit\skills\autofix\SKILL.md`) | **Blocked on Auth + GitHub PR.** |

### B. Installed MCP Servers & Bonus Relevant Skills
- **MCP Servers Found:** `coderabbit_coderabbit` (awaiting sign-in), `vercel-plugin_vercel` (available for deployment), `supabase_mcp` (not needed for v1), `rea` (reverse engineering; not needed).
- **Bonus Relevant Skills:** `img2threejs` (procedural Three.js guidance), `ui-ux-pro-max`, `ui-styling`, `awesome-design-md`, `brand`, `react-best-practices`, `verification`.

### C. Missing Capabilities Note
- **Blender / `gltf-transform`:** Not installed locally, and **not required** under the locked procedural Three.js model approach.
- **Vercel CLI (`vercel`):** Not installed locally (optional if deploying via Vercel later: `npm install -g vercel`, or use `vercel-plugin_vercel` MCP).

---

## 13. Locked Decisions & Content Truth Baseline

All discovery questions have been resolved:
1. **Project Directory:** `d:\My Project\bls-laptop-service`
2. **Primary Voice & WhatsApp Business:** `+91 97898 60286`
3. **Secondary Voice & WhatsApp:** `+91 84281 86305`
4. **Google Maps Details:** `BLS Laptop service` · `Computer repair service` · `Plot no 78, 3rd Main Rd, Pallava Garden, Old Pallavaram, Tambaram, Tamil Nadu 600117` · Plus Code `X54C+4G` · `4.9★ (84 reviews)` · `Mon–Sat 10:00 AM–9:00 PM` · `Sun 10:30 AM–9:00 PM`
5. **Service Scope:** All brands of Laptops (chip-level motherboard, screen, keyboard, battery, thermal repaste, SSD/RAM, hinges, liquid damage, data recovery), Desktops, Custom PC Builds, and Mobiles & Tablets
6. **Logo Direction:** Reimagine the uploaded BLS card emblem (italic geometric `BLS` + 4-device wireframe + Cobalt/Cyan/Gold palette)
7. **Standard Terms:** Editable standard repair terms stored in `src/data/business.ts`
8. **3D Asset Path:** Procedural Three.js multi-part laptop model
9. **Conversion Scope:** Click-to-Call, pre-filled WhatsApp Business builder, Google Maps directions, and client-side enquiry summary

*(Optional future enhancement: owner-supplied high-res photos of the workshop interior/custom PC builds can be dropped into `public/images/` anytime without blocking v1.)*

---

## 14. Technical Risks and Solutions

| Risk | Severity | Mitigation Strategy |
|---|---|---|
| **Slow First Paint / 3D Bundle Blocking Conversion** | High | Render SSR HTML hero headline, address, and Call/WhatsApp buttons immediately; lazy-load R3F `Canvas` with `next/dynamic({ ssr: false })`; procedural geometry eliminates `.glb` fetch latency. |
| **Mobile GPU Stutter or WebGL Context Loss** | High | Cap mobile DPR (`<= 1.5`), omit heavy post-processing bloom/SSAO on mobile, pause off-screen rendering via `IntersectionObserver`, disable Lenis on touch devices, and provide a clean WebGL error/fallback boundary. |
| **ScrollTrigger Jumps from Mobile Address Bar Resize** | Medium | Configure `ScrollTrigger.config({ ignoreMobileResize: true })` and size hero/pinned containers cleanly (`svh`/`dvh`). |
| **Scroll Hijacking / Reduced-Motion Accessibility** | Medium | Support keyboard/ARIA controls for every 3D anatomy layer and disable scroll-scrubbing/idle float when `prefers-reduced-motion: reduce` is enabled. |
| **Procedural Mesh Looking Too Boxy or Toy-Like** | Medium | Use beveled extruded aluminum profiles (`ExtrudeGeometry` with bevels), PBR roughness/metalness contrast, fine procedural keyboard/PCB `CanvasTexture` detail, and studio `Lightformer` reflections so it reads like machined hardware. |
| **Unverified Business Claims Slipping Into Copy** | High | Centralize all phone numbers, hours, address, services, and editable standard terms in `src/data/business.ts`. |

---

## 15. Phase-by-Phase Execution Roadmap

| Phase | Scope & Key Activities | Exit Gate / Deliverable |
|---|---|---|
| **Phase 1 (Complete)** | Project discovery, workspace/skill/MCP audit, 11-reference analysis, concept & stack evaluation, owner confirmation & Google Maps extraction. | Locked `docs/project-discovery.md` in `d:\My Project\bls-laptop-service`. |
| **Phase 2 — Brand Direction, Design System & Architecture Plan** | Define the reimagined `BLS` SVG logo & 4-device emblem, 3-layer CSS token system (`tokens.css` spec), `src/data/business.ts` schema, section wireframes, and procedural 3D laptop part/camera choreography spec (`DESIGN.md`). | Approved `docs/DESIGN.md` & Phase 2 architecture plan. |
| **Phase 3 — Core App Scaffold & 3D Studio Prototype** | Initialize Next.js + TypeScript + Tailwind v4 + R3F/Drei + GSAP/Lenis inside `d:\My Project\bls-laptop-service`, implement the procedural 3D laptop hero & interactive exploded anatomy, and verify frame-locked scroll & mobile split-screen fallback. | Working local prototype with smooth desktop & mobile rendering. |
| **Phase 4 — Services, Multi-Device Triage, Conversion & SEO** | Build confirmed Laptop/Desktop/Mobile/Tablet/Custom PC sections, client-side enquiry summary + WhatsApp Business launcher (`+91 97898 60286` / `+91 84281 86305`), Google Maps location card, editable standard terms, `LocalBusiness` JSON-LD, and reduced-motion accessibility. | Feature-complete local build ready for QA. |
| **Phase 5 — Multi-Device QA, Performance Audit & Launch Prep** | Run Playwright checks (`1440×900`, `1280×800`, `390×844`), Core Web Vitals & FPS profiling, `web-design-guidelines` / `hallmark` checks, `coderabbit` review (once signed in), and production build check. | Zero blocking UI/perf/review issues; ready for deployment. |
