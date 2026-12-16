# BLS Laptop Service — Phase 2 Decisions, Alternatives & Phase 3 Roadmap

> **Phase:** 2 — Architecture Decisions & Design Review  
> **Project:** `d:\My Project\bls-laptop-service`

---

## 1. Final Locked Decisions

1. **Brand & Logo Identity:** Reimagine the uploaded `BLS LAPTOP MOBILE SERVICE` card emblem as pure scalable SVG components (`BlsLogo.tsx`), preserving the slanted geometric `BLS` monogram, 4-device wireframe (Desktop, Laptop, Smartphone, Tablet), and Royal Cobalt / Electric Cyan / Precision Gold DNA.
2. **Colour System:** **Direction A — BLS Precision Cobalt** (`#060911` Obsidian, `#0D1320` Precision Slate, `#0D4A8F` Royal Cobalt, `#1D6FD1` Interactive Cobalt, `#0095D9`/`#22B8F0` Cyan, `#F2C924`/`#9A7400` Gold, `#F4F6FA` Alabaster) with verified WCAG AA/AAA contrast pairings.
3. **Typography:** `Space Grotesk` (display/headings), `Plus Jakarta Sans` (body/UI), `JetBrains Mono` (diagnostics/hours/coordinates/phones with `tabular-nums`), loaded via `next/font/google`.
4. **Architecture:** Focused single-page app (`/`) with 9 cohesive sections plus a sticky mobile bottom action bar (`Call` | `WhatsApp` | `Directions`) hidden over Hero and Contact sections.
5. **3D Hardware Engine:** Pure procedural Three.js / React Three Fiber multi-part laptop (`8` modular `THREE.Group` assemblies + instanced keycaps/SMDs + procedural `CanvasTexture` PCB & diagnostic display), paired with a lightweight SVG/CSS fallback when WebGL is unavailable.
6. **Motion & Scroll Sync:** Unified GSAP ticker coordinating `ScrollTrigger` + R3F invalidation (`frameloop="demand"` / visibility-gated via `IntersectionObserver`), with `Lenis` enabled **exclusively** on fine-pointer desktop devices and native scroll preserved on touch devices.
7. **Data & Conversion:** Centralized `src/data/business.ts` feeding Click-to-Call (`+91 97898 60286` primary, `+91 84281 86305` secondary), pre-filled WhatsApp Business builder, Google Maps directions, and client-side enquiry summary—zero backend/database required in v1.

---

## 2. Alternatives Considered & Why Rejected

| Area | Alternative Considered | Reason Rejected |
|---|---|---|
| **Palette** | Midnight Circuit / Titanium Studio | Diluted the distinct Royal Cobalt (`#0D4A8F`) + Precision Gold (`#F2C924`) recognition from the owner's actual logo card. |
| **Body Font** | `Inter` | Too ubiquitous across generic SaaS templates; `Plus Jakarta Sans` feels warmer and sharper alongside `Space Grotesk`. |
| **3D Delivery** | Pre-rendered HEVC video segments (`genzwebdeveloper.com`) or 300-frame JPEG scroll (`cafe-3d-scroll`) | Heavy bandwidth cost, slow mobile connection warnings, and inability to let visitors click/explode individual hardware zones dynamically. |
| **3D Asset Source** | External downloaded `.glb` model | Higher network weight, potential licensing ambiguity, and inconsistent internal mesh hierarchy compared to a clean procedural assembly. |
| **Navigation Model** | Multi-page site (`/services`, `/custom-pc`, `/about`, `/contact`) | Adds page-load friction for urgent mobile repair visitors; single-page anchor flow converts faster and keeps 3D state continuous. |
| **State Management** | Zustand | Unnecessary dependency overhead when React Context + ref-based Three.js scroll state handles triage + anatomy selection cleanly. |

---

## 3. Unresolved Questions & Optional Future Inputs

- **Owner Optional Media:** Authentic high-resolution photographs of the Old Pallavaram storefront, soldering bench, or completed Custom PC builds can be placed in `public/images/workshop/` anytime in Phase 4+ without blocking Phase 3.
- **Custom Terms / Inspection Fee / Warranty:** Standard neutral workflow wording is prepared for `src/data/business.ts`; the owner can update exact pricing, inspection policies, or warranty notes whenever ready.
- **Deployment Target & CodeRabbit Auth:** Hosting target (e.g., Vercel vs. Cloudflare Pages) and signing into `coderabbit` CLI (`coderabbit auth login`) should be confirmed prior to Phase 5 review/deployment.

---

## 4. Key Risks & Phase 3 Mitigations

| Risk | Mitigation in Phase 3/4 |
|---|---|
| Procedural laptop geometry appearing blocky | Use beveled `ExtrudeGeometry`, chamfered metallic trims, `InstancedMesh` keycaps/SMDs, copper `TubeGeometry` heatpipes, and crisp procedural `CanvasTexture`s. |
| Mobile GPU throttling or WebGL context loss | Cap mobile DPR (`<= 1.35`), simplify instanced detail on `<768px`, bake `ContactShadows` (`frames={1}`), pause off-screen canvases via `IntersectionObserver`, and provide full-featured SVG fallback. |
| Mobile scroll fighting 3D touch controls | Keep `OrbitControls` disabled or locked behind explicit inspect mode on mobile (`touch-action: pan-y` on canvas wrapper) and rely on crisp tap pills for anatomy selection. |
| Hero CTAs pushed below fold on `1280×800` | Enforce `Hero` max `h1` scale (`<= 60px`), 1 supporting sentence, and asymmetric 2-column grid verified via Playwright screenshot at `1280×800` and `390×844`. |

---

## 5. Phase 3 Implementation Recommendations (Next Phase)

Phase 3 (**Core App Scaffold & Original Procedural 3D Laptop Studio Prototype**) should execute in this exact sequence once approved:

1. **Scaffold Project:** Initialize Next.js (App Router, TypeScript, Tailwind CSS v4, ESLint) inside `d:\My Project\bls-laptop-service` using `npm` (not `pnpm`/`yarn`).
2. **Install Core Dependencies:** `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `@gsap/react`, `lenis` (and Playwright dev/QA alignment).
3. **Configure Design System:** Implement `src/app/globals.css` 3-layer CSS tokens + Tailwind v4 `@theme` from `docs/design-tokens.json`, and wire `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` in `src/app/layout.tsx`.
4. **Create Brand & Data Foundation:** Implement `src/data/business.ts` per `docs/business-data-schema.md` and `src/components/brand/BlsLogo.tsx` per `docs/brand-guidelines.md`.
5. **Build Procedural 3D Laptop (`src/components/three/`):** Construct the 8 `THREE.Group` hardware layers, procedural `CanvasTexture`s (PCB traces + BLS diagnostic screen), `Lightformer` studio environment, 5 clamped camera presets, and SVG/WebGL error fallback.
6. **Build Hero + Interactive Anatomy Prototype + Unified Clock:** Connect GSAP `ScrollTrigger` + desktop-only `Lenis` + `IntersectionObserver` pausing across `#hero` and `#anatomy`, then verify visually via `playwright-cli` at `1440×900`, `1280×800`, `768×1024`, and `390×844`.

---

## 6. Phase 2 Approval Checklist

- [x] Phase 1 `docs/project-discovery.md` preserved intact.
- [x] Reimagined BLS logo direction, variations, and SVG plan documented.
- [x] Final Direction A palette with exact HEX and WCAG contrast review documented.
- [x] Typography scale (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) finalized.
- [x] 3-layer token architecture documented in `docs/design-system.md` & valid `docs/design-tokens.json`.
- [x] Complete 9-section single-page IA, 5 user journeys, and 4-viewport wireframes documented.
- [x] Procedural 8-group 3D laptop, 5 camera presets, unified motion clock, and fallback documented.
- [x] Centralized `src/data/business.ts` schema and client-side enquiry/WhatsApp spec documented.
- [x] Zero application source files or npm packages added in Phase 2.
