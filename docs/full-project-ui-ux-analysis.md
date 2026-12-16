# BLS Laptop Service ("The Precision Bench") — Comprehensive Multi-Skill UI, UX, Interaction & Engagement Audit Report

**Audit Date:** December 16, 2026  
**Workspace Audited:** `d:\My Project\bls-laptop-service` (Next.js App Router, Tailwind CSS v4, React Three Fiber, Three.js, GSAP ScrollTrigger)  
**Live Deployment Audited:** `https://bls-laptop-service.vercel.app` (Vercel `dpl_EJhgC37o3XKbsDvhetzzNFN2GwQ1`, HTTP `200`, pushed at commit `e25ebb1`)  
**Scope:** Every route (`/`, `/services`, `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`, `/about`, `/contact`), shared shell (`SiteHeader`, `SiteFooter`, `MobileActionBar`, `BlsLogo`, `FaqAccordion`, `CopyButton`, `SectionHeading`), interactive 3D studio (`LaptopExperience`, `LaptopScene`, `CameraPresetControls`, `InspectionPanel`, `LaptopFallback`, `useLaptopInteraction`), and client-side conversion flow (`EnquiryBuilder`).

---

## 1. Executive Summary & Overall Verdict

BLS Laptop Service achieves **zero horizontal overflow across 10 viewports (`320px` to `1920px`)**, **Accessibility 100 / Best Practices 100 / SEO 100** in Lighthouse 13.8.0 across all audited routes, **zero runtime console/page errors** on the live Vercel deployment, and an original **3D Precision Bench showcase** that cleanly isolates the `1,017.6 KB` Three.js/R3F chunk to `/` alone while keeping service pages at `Perf 100` (Desktop) / `85–94` (Mobile).

At the same time, multi-skill static, runtime, accessibility, and visual analysis identified **high-impact structural, accessibility, and engagement gaps** that directly affect assistive-technology landmark announcements, mobile/tablet 3D discoverability, end-to-end `#anatomy` → `#triage` conversion continuity, and `/` mobile Total Blocking Time (TBT) when loading the WebGL canvas.

### Audit Scorecard Across Dimensions

| Dimension | Current Rating | Strengths Observed | Primary Friction / Gaps Found |
|---|---:|---|---|
| **Visual UI & Brand Identity** | **8.8 / 10** | Cohesive Obsidian / Alabaster cadence, crisp custom `BlsLogo` SVG emblem, Space Grotesk + Plus Jakarta Sans + JetBrains Mono hierarchy | `ServiceCategoryView` reuses one template across all 5 service pages; raw internal state enum (`cameraTransitioning`, `assembled`) exposed in UI (`CameraPresetControls.tsx:162-164`); About page uses 3 identical `ShieldCheck` cards (`about/page.tsx:105-138`) |
| **Accessibility & Semantics (Code + Screen Reader)** | **7.5 / 10** | Lighthouse A11y `100` on automated surface checks; `skip-to-content`; `:focus-visible` cyan ring; `aria-expanded`/`role="region"` in `FaqAccordion` | **Defect:** `SectionHeading.tsx` lacks `id` support, leaving 5 `<section aria-labelledby="...">` IDREFs dangling (`HomepageSections.tsx:48, 291, 403, 517, 650`); `CameraPresetControls.tsx:76-154` uses `32px`/`34px` touch targets; `EnquiryBuilder.tsx:243,256` uses `38px` channel buttons |
| **User Experience & Friendliness** | **8.3 / 10** | Instant Click-to-Call, WhatsApp, and Maps access above fold (`390×844` and `1280×800`), persistent `MobileActionBar`, zero dark patterns, client-side privacy clarity | No `<form>` wrapper / Enter-to-submit in `EnquiryBuilder.tsx`; missing `name` & `autoComplete` on inputs; ASCII `...` instead of `…`; secondary line WhatsApp missing in `LocationSection` (`HomepageSections.tsx:602-620`) |
| **3D Interaction & User Engagement** | **7.9 / 10** | Demand rendering, 8 selectable subsystems, 5 smooth camera presets, safe desktop orbit with mobile `touch-pan-y` preservation | **Disconnect:** Selecting a component in `#anatomy` does **not** carry over to `#triage` (`EnquiryBuilder`); no drag/click hint badge on `LaptopScene`; tablet (`768–1023px`) hides `CameraPresetControls` 4 scenes down until `#anatomy` |
| **Performance & Runtime Responsiveness** | **7.2 / 10** *(avg across `/` + subpages)* | Subpages score **Perf 100** desktop (`TBT 30–60ms`, `CLS 0`), WebGL strictly lazy-loaded on `/`, `npm audit` clean (`0` vulns) | Homepage `/` main-thread TBT is `4,110–7,680ms` Desktop (`Perf 60`) and `12,590–28,520ms` Mobile (`Perf 61`) due to initial WebGL shader/mesh initialization |

---

## 2. Skill-by-Skill Analysis Matrix

Every installed skill inspected and applied during this audit is accounted for below, distinguishing **executed tool/script checks**, **direct code/screenshot audits**, and **deliberate tensions with Phase 2 approved rules** (`DESIGN.md`, `design-system.md`).

### 2.1 `web-design-guidelines` (`references/command.md` exact `file:line` rules)
- **Accessibility / ARIA:**
  - **FAIL (`file:line`):** `src/components/ui/SectionHeading.tsx:12-41` renders `<h2>` without accepting an `id` prop, yet `src/components/sections/HomepageSections.tsx:48, 291, 403, 517, 650` bind `aria-labelledby="services-heading"`, `"triage-heading"`, `"process-heading"`, `"location-heading"`, and `"faq-heading"`. Those 5 target IDs do not exist in the DOM.
  - **FAIL:** `src/components/sections/EnquiryBuilder.tsx:105` puts `role="tablist"` on `<div ...>` with `role="tab"` buttons, without arrow-key (`ArrowLeft`/`ArrowRight`) focus management or `role="tabpanel"` / `aria-controls` association.
  - **PASS:** `FaqAccordion.tsx:30-60` correctly wires `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`, and `hidden={!isOpen}`. `CopyButton.tsx:55` includes an `aria-live="polite"` status region.
- **Forms & Inputs (`EnquiryBuilder.tsx`):**
  - **FAIL (`EnquiryBuilder.tsx:73-336`):** Wrapped in `<div>` rather than `<form>`, so pressing Enter inside text inputs does not validate or trigger preparation feedback.
  - **FAIL (`EnquiryBuilder.tsx:174-205`):** `<input>` elements lack `name` and `autoComplete` (`"Your Name (Optional)"` at lines `196-204` has neither `name="customerName"` nor `autoComplete="name"`; `"Brand / Model"` at lines `174-186` lacks `name="brand"` and `autoComplete="off"`).
  - **FAIL (`EnquiryBuilder.tsx:280-288`):** On validation failure (`selectedSymptom` empty and `notes` blank), error banner shows `role="alert"`, but focus does not move to the missing control/chip group for keyboard/mobile users.
  - **FAIL (`EnquiryBuilder.tsx:227`):** Placeholder `"Describe what happened, or share preferred visit timing..."` uses three ASCII periods `...` instead of typographic ellipsis `…`.
- **URL Sync & State Shareability:**
  - **Gap (`LaptopExperience.tsx:48-60`, `EnquiryBuilder.tsx:23`):** Selected 3D anatomy module (`selectedModule`) and homepage triage category (`categoryId`) are ephemeral React state only. Deep links like `/services/laptop-repair` → `/#anatomy` (`ServiceCategoryView.tsx:111, 207`) always land on Scene 5 neutral rather than pre-selecting a subsystem (e.g., `?module=motherboard`). *(Note: `/contact?device=` cleanly pre-selects category via server `searchParams` in `contact/page.tsx:36-47`.)*
- **Touch, Typography & CSS:**
  - **PASS:** `touch-manipulation` on triage/copy controls (`EnquiryBuilder.tsx:119,152`, `CopyButton.tsx:42`), `tabular-nums` on all phone numbers, ratings, and hours (`EnquiryBuilder.tsx:243,329`, `HomepageSections.tsx:452,474,580`), `touch-pan-y` on mobile 3D stage (`LaptopScene.tsx:116`), no `transition: all` in stylesheets, `overflow-x: clip` in `globals.css`.

### 2.2 `hallmark` (`scripts/sloplint.mjs` executed mechanically)
Command executed: `node "C:\Users\Mujahith\.gemini\config\skills\hallmark\scripts\sloplint.mjs" "d:\My Project\bls-laptop-service\src" --scope app --tier floor --json`  
**Observed Result:** `79` findings across `51` scanned files (`render: off`):

| Gate | Count | What It Flagged | Assessment |
|---|---:|---|---|
| **Gate `67`** | `44` | Uppercase tracked `font-mono` micro-labels (`TechnicalLabel`, section metadata, chip headers) | **Design-system tension:** Phase 2 (`DESIGN.md` / `design-system.md`) intentionally specifies tracked uppercase `JetBrains Mono` labels for engineering hardware nomenclature; keep primary section identifiers but reduce excessive micro-uppercase inside form helper labels (`EnquiryBuilder.tsx:100,134,170,192,212`). |
| **Gate `63`** | `11` | Middle-dot (`·`) joined strings (e.g., `"Laptop · Mobile · Custom PC"` in `BlsLogo.tsx:102-144`, `"01 · All Major Brands"` in `HomepageSections.tsx`) | Editorial polish opportunity: replace multi-dot header tagline rows with crisp spacing or column rules if tightening copy minimalism. |
| **Gate `48`** | `12` | Color literals outside CSS tokens: `globals.css:175` (`rgba(13, 74, 143, 0.28)` etc. in `.precision-grid-bg`) and `opengraph-image.tsx` | `opengraph-image.tsx` runs in Edge image generation without DOM CSS variables (expected); `globals.css:175` `rgba(...)` values can cleanly be hoisted into `:root` tokens (`--grid-glow-cobalt`, `--grid-line-cyan`). |
| **Gate `54`** | `6` | Uppercase eyebrows placed immediately before `<h2>` / `<h3>` (`services/page.tsx:87`, `EnquiryBuilder.tsx:79`, `HomepageSections.tsx:135,173,682`, `ServiceCategoryView.tsx:142`) | Worth auditing: inside `EnquiryBuilder` and `HomepageSections` card headers, two stacked labels (`02 · DESKTOPS` above `Desktop Services`) add slight vertical chrome without adding scannability. |
| **Gate `19`** | `4` | Typographic em-dashes `—` (`about/page.tsx:43`, `services/page.tsx:53`, `EnquiryBuilder.tsx:334`, `InspectionPanel.tsx:101`) | Aesthetic preference (`em-dash` punctuation cleanup if desired; `EnquiryBuilder.tsx:334` `"Client-side message formatter only — no personal data..."` reads cleanly as plain text, though replaceable with a period/colon). |
| **Gate `10a`** | `1` | `SceneProgress.tsx:45` uses `transition-[width,background-color]` | True animation performance catch: animating `width` triggers layout recalculation on every scene transition; switching active dot growth to `scale-x` (`transform`) or `transition-colors` avoids layout thrashing. |
| **Gate `20`** | `1` | Missing Hallmark CSS header stamp comment | Tool-specific convention, non-defect. |

### 2.3 `ui-ux-pro-max` (`scripts/search.py` executed + 119 UX rules)
Executed `python search.py` queries (`ux` domain):
1. **Forms & Submit Feedback (High):** Inputs all have explicit `<label htmlFor={...}>` associations (`EnquiryBuilder.tsx:168-217`), and WhatsApp launch sets a visible `preparedNotice` (`role="status"`). However, because launching `<a target="_blank">` doesn't reset/indicate when the browser blocked a popup or when a user simply wants to copy without clicking WhatsApp, feedback relies on noticing the small green banner beneath the `<pre>` box.
2. **Heading Hierarchy (Medium):** Sequential `h1` → `h2` → `h3` verified on `/` (`h1` Scene 1 → `h2` Scenes 2–6 / sections → `h3` cards & FAQs) and `/services`, `/services/*`, `/about`, `/contact`.
3. **Sustainability / Asset Weight (Medium):** Procedural Three.js geometry completely avoids `50MB` GLB/HDR texture bloat (`1,017.6 KB` JS-only lazy chunk on `/`, zero heavy images on routes).
4. **Navigation Back Button & Breadcrumbs (High / Low):** Native Next.js `<Link>` routes + breadcrumbs cleanly preserve back history without `location.replace()` traps.

### 2.4 `impeccable` & `design-taste-frontend` (`tasteskill 2.5.1`)
- **Viewport Framing & Anti-Slop Craft:** Visually inspected screenshots `01-homepage-hero.png` (`1440×900`ish / desktop hero) and `17-mobile-homepage.png` (`390×844`):
  - **Strength:** Hero copy (`~15ch` display headline, 12-word subtitle), 3D laptop stage, primary WhatsApp button, Secondary Explore CTA, phone, and workshop area **all sit cleanly above the fold on both Desktop and 390px Mobile**, with Scene 02 visibly peeking at bottom-left on Desktop to invite scrolling.
  - **Critique (`impeccable` / `distill`):**
    1. **Card repetition on `/about` (`about/page.tsx:104-138`) & `/services` (`services/page.tsx:81-129`):** `/about` renders three uniform white cards each topped by an identical `<ShieldCheck />` icon. `/services` repeats 5 identically proportioned 7:5 horizontal rows. Contrast with `/` (`02-homepage-services.png`), which uses a genuine Asymmetric Precision Bento grid!
    2. **Diagram caption tension (`design-taste-frontend`):** `ServiceCategoryView.tsx:124-129` places a caption footer row (`Illustrative Laptop Internal Subsystem Map`) underneath the schematic inside a bordered card (`card-inside-card` border stacking feel).
    3. **Internal state jargon exposed to customers (`CameraPresetControls.tsx:162-164`):** Displays raw state keys like `assembled` or `cameraTransitioning` in the public UI bar (`01-homepage-hero.png` bottom-right corner). Replace with human-readable status labels (`"Studio View"`, `"Transitioning…"`, `"Exploded Layers"`, `"Inspecting Module"`).
    4. **Intentional Divergence Noted:** `design-taste-frontend` forbids displaying street/house numbers; BLS **must** display `Plot No. 78, 3rd Main Road` per verified local business identity and Google Maps NAP consistency. Keep the verified full address.

### 2.5 `design-system`, `ui-styling` & `awesome-design-md`
- **3-Layer Token Integrity (`globals.css`, `DESIGN.md`, `design-system.md`):** Properly implements Primitive → Semantic → Component CSS custom properties mapped via `@theme inline` into Tailwind v4. Token discipline holds across React components (zero scattered arbitrary colors in TSX except inline SVG stroke/fill palettes inside brand `BlsLogo` / `ServiceDiagram` / `LaptopFallback`).
- **Benchmark vs `awesome-design-md/design-md/vercel/DESIGN.md`:** Like Vercel's structural system, BLS pairs stark dark/light polarity (`#060911` Obsidian vs `#F4F6FA` Alabaster), crisp `1px` structural hairlines (`#1E293B` / `#DCE3EE`), negative display tracking (`-0.03em` / `-0.025em`), geometric sans headlines (`Space Grotesk`) + monospace technical telemetry (`JetBrains Mono`), and `tabular-nums` alignment on specs/phones. Where BLS trails `vercel/DESIGN.md` polish:
  - Secondary inline text links beneath hero buttons on service pages (`ServiceCategoryView.tsx:101-118`) lack `min-h-[44px]` touch comfort and sit too close visually.
  - White space imbalance on `/` Bento Laptop card (`02-homepage-services.png`): `sm:items-center` floats the `ServiceDiagram` mid-height leaving excessive blank margin below the 2-column checklist before the card footer border.

### 2.6 `21st-ui-review`, `motionsites-web-builder`, `react-best-practices`, `verification` & `playwright-cli`
- **`21st-ui-review` (`21st` CLI installed at `AppData\Roaming\npm\21st.ps1`; no `.21st/design.json` present in repo):** Manual structured code + screenshot review classifies findings cleanly into **Deterministic Defects** (Section 4A), **Responsive & Touch Risks** (Section 4B), and **Subjective Upgrades** (Section 4C).
- **`react-best-practices` (8 performance categories):**
  - **Done well:** `dynamic(() => import(...), { ssr: false })` on `LaptopScene` (`LaptopExperience.tsx:21-27`) prevents SSR crashes and isolates WebGL bundle (`1,017.6 KB` strictly to `/`). `useSyncExternalStore` avoids hydration mismatch in `useIsDesktop` (`LaptopExperience.tsx:36-42`). `IntersectionObserver` pauses R3F demand loop off-screen (`LaptopScene.tsx:78-91`).
  - **Bottleneck observed:** Lighthouse 13.8.0 recorded `TBT 4,110–7,680ms` (Desktop) and `12,590–28,520ms` (Mobile) on `/` even though `FCP`/`LCP` stayed crisp (`0.4s`/`0.9s`). Why? Once the lazy Three.js/R3F chunk mounts on initial paint, procedural geometry creation + shader compilation + DPR canvas setup blocks the main thread synchronously on load. Deferring non-critical WebGL warm-up past idle (`requestIdleCallback` / post-FCP yield) or instancing/merging static sub-meshes further can cut Mobile TBT dramatically without removing the 3D hero.
- **`verification` (End-to-End Flow):**
  - *UI → Client formatter → WhatsApp (`wa.me`) / `tel:` / Google Maps:* End-to-end verified in `tests/` (`12/12` Playwright tests passing) and live browser subagent inspection (`0` console errors, `0` failed requests).
  - *Missing Link in Flow:* `#anatomy` (`InspectionPanel.tsx`) and `#triage` (`EnquiryBuilder.tsx`) run independent client states, breaking the ideal inspect-to-enquire conversion funnel.
- **`playwright-cli` & Browser Evidence:** Cross-referenced existing Phase 5/6 Chromium screenshots (`01`, `02`, `04`, `10`, `16`, `17`, `18`) + live production run (`final_step_10.png`, `<canvas>` `663.53 × 518.4 px`). *(Honest coverage limit: host Windows environment failed to launch Playwright Firefox `firefox-1586` and WebKit `webkit-2405`, so Gecko/Safari rendering remains unverified locally.)*

---

## 3. Page-by-Page & Component UI/UX Breakdown

### 3.1 Global Shell (`SiteHeader`, `SiteFooter`, `MobileActionBar`)
- **Desktop Header (`SiteHeader.tsx` + `01-homepage-hero.png`):** Clean ~72px bar, stacked `BlsLogo` emblem on left, 5 centered nav links with bottom cyan active bar (`Home`, `Services`, `About BLS`, `How It Works`, `Contact`), single sharp Cobalt CTA (`Enquire / Visit ↗`). No visual bloat.
- **Mobile Header & Drawer (`18-mobile-navigation.png`):** Compact `BLS SERVICE` mark, one-tap `Phone` icon button, and hamburger drawer button (`min-h-[44px]`). Inside the open drawer: main nav + 2-col `SERVICE CATEGORIES` shortcuts + WhatsApp/Call bar.
  - **UX Defect (`Mobile Drawer`):** 5 items in a 2-column grid leaves **"Tablet Services"** dangling at half-width (`18-mobile-navigation.png`). Spanning item 5 (`col-span-2`) or switching to compact full-width pills removes orphan asymmetry.
- **Mobile Action Bar (`MobileActionBar.tsx` + `17-mobile-homepage.png`):** Fixed 3-action dock (`Call`, `WhatsApp`, `Directions`) with `min-h-[44px]`. Crisp contrast, non-cramped spacing, matches user intent immediately on mobile.
- **Footer (`SiteFooter.tsx`):** Includes `pb-24` on mobile so `MobileActionBar` never covers footer links/copyright. Dynamic `new Date().getFullYear()` prevents stale dates. Lists 9 Chennai surrounding neighborhoods cleanly.

### 3.2 Homepage `/` (`page.tsx` + `LaptopExperience.tsx` + `HomepageSections.tsx`)
1. **Cinematic 3D Hero (`#hero`, `01-homepage-hero.png`, `17-mobile-homepage.png`):**
   - **Above-the-fold composition:** Both Desktop (`1280×800`) and Mobile (`390×844`) pass visual fold criteria without pushing primary WhatsApp/Services/Phone/Location CTAs below fold.
   - **Mobile Sticky Viewport Squeeze (`LaptopExperience.tsx:87`):** Header (`64px`) + sticky `LaptopScene` stage (`220px` + `12px` pad) + bottom `MobileActionBar` (`~68px`) leave ~`480px` on an `844px` phone (and only `~303px` on smaller `667px` phones) while scrolling Scenes 02–06. Adding a subtle minimize/collapse toggle or releasing sticky above `#services` sooner eases small-screen reading.
   - **Discovery Gap on 3D Stage (`LaptopScene.tsx:104-120`):** Zero overlay micro-hint informs first-time visitors they can **drag to orbit** (desktop/tablet) or **click hardware parts directly** to inspect them.
   - **Tablet Dead-Zone (`LaptopExperience.tsx:31, 312` + `LaptopScene.tsx:71, 164`):** Between `768px` and `1023px`, orbit dragging is enabled (`!isMobile`), yet `CameraPresetControls` are hidden from the sticky stage (`!isDesktop`) and only appear scrolled all the way down at Scene 5 (`#anatomy`).
2. **6-Scene Storytelling (`LaptopExperience.tsx:135-375`):**
   - Clear progressive narrative (`Scene 01 Reveal` → `Scene 02 Precision` → `Scene 03 Cooling` → `Scene 04 Logic Board` → `Scene 05 Anatomy` → `Scene 06 Complete Machine`).
   - `SceneProgress.tsx:45` uses `transition-[width,background-color]`; should use GPU-composited `transform`/`opacity` or discrete color transitions.
3. **Confirmed Services Bento (`#services`, `02-homepage-services.png`):**
   - Best visual layout section on the site: featured 7-col Laptop card with internal diagram, stacked 5-col Desktop + Obsidian-accented Custom PC card, and balanced 6+6 Mobile/Tablet pair.
   - Minor polish: `Laptop` card checklist grid aligns `ServiceDiagram` with `sm:items-center`, creating awkward empty vertical whitespace beneath the 10-item bullet list on desktop (`02-homepage-services.png`).
4. **Hardware Bridge & 5-Device Triage (`#triage`, `04-homepage-why-bls-triage.png`, `EnquiryBuilder.tsx`):**
   - Interactive live WhatsApp preview updates instantaneously as users click Device Category tabs and Symptom/Workload chips.
   - **Engagement Opportunity:** Selecting `Cooling` or `Motherboard` in Scene 5 (`InspectionPanel`) does **not** expose an `"Enquire About This Part →"` button that pre-selects Laptop + matching symptom in `#triage` right below. Adding that bridge creates a direct 3D-to-WhatsApp conversion flywheel.
   - **Formatting Rough Edge (`EnquiryBuilder.tsx:272-277`):** `<pre>` renders literal WhatsApp `*asterisks*` (e.g., `*BLS LAPTOP SERVICE*`). While valid WhatsApp markup, rendering bold styling visually in preview (while copying/sending WhatsApp `*markdown*`) looks far more polished.
5. **Process, Trust Snapshot, Workshop Location, FAQ & Final CTA (`HomepageSections.tsx`):**
   - **ARIA Defect (`HomepageSections.tsx:48,291,403,517,650`):** Broken `aria-labelledby` IDREFs on 5 `<section>` tags.
   - **Channel Parity Gap (`HomepageSections.tsx:602-620`):** `LocationSection` Secondary Line (`+91 84281 86305`) displays a Call button only, omitting its confirmed WhatsApp Business action (`ContactPage` already provides both!).
   - **FAQ & Trust:** Transparent Google Maps snapshot (`4.9 / 5 (84)` dated attribution, external link), honest standard check-in policy, accessible accordion (`FaqAccordion.tsx`).

### 3.3 Services Directory (`/services`) & All 5 Dedicated Service Pages (`/services/*`)
- **`/services` (`src/app/services/page.tsx`):** Comprehensive directory with direct per-category links (`/contact?device=...`) and 2D technical SVG schematics. Visually, 5 identical stacked horizontal cards feel slightly repetitive compared to `/`’s Bento hierarchy.
- **5 Individual Service Pages (`src/components/sections/ServiceCategoryView.tsx`, `10-laptop-service-page.png`):**
  - Clean breadcrumb (`Home > Services > ...`), strong dark Hero (`<h1>` + dual WhatsApp/Call CTAs + `ServiceDiagram`), light subsystem breakdown + 4 focus cards + preparation checklist + cross-sell footer.
  - **UX & Engagement Gaps:**
    1. All 5 pages share the exact same layout cadence, reducing visual distinctiveness between **Custom PC Builds** (workload/budget consultation) vs **Mobile / Tablet Service** vs **Chip-level Laptop Repair**.
    2. Secondary hero links (`Prepare detailed enquiry brief ->` & `Inspect all 8 laptop subsystems...` at lines `101-118`) sit tightly stacked in `text-xs` with `< 44px` tap target height.
    3. On `/services/laptop-repair`, the 8 clickable-looking subsystem cards (`MOD-01`..`MOD-08` at lines `213-223`) are **static `<div>`s**, not clickable links to inspect that module in 3D on `/`! Turning them into links (`/ #anatomy` or `/?module=display#anatomy`) makes that block immediately actionable.

### 3.4 About BLS (`/about`) & Contact (`/contact`)
- **`/about` (`src/app/about/page.tsx`):** Refreshingly honest — zero fabricated awards, fake founding stories, or stock team photos.
  - **UI/UX Improvements Needed:**
    - Phone numbers inside the dark `BlsLogo` studio summary box (`lines 89-95`) are static text rather than interactive `tel:` links.
    - Lower section (`lines 104-138`) renders 3 identical cards each prefixed by `<ShieldCheck />` (`Multi-Device Scope`, `Confirmation Before Work`, `Open Local Access`), creating mild SaaS-card repetition.
- **`/contact` (`src/app/contact/page.tsx`, `16-contact-page.png`):** Strongest utility page on the site.
  - Supports `?device=laptop|desktop|custom-pc|mobile|tablet` deep-linking via SSR `Suspense` slot.
  - Clearly distinguishes Primary Voice + WhatsApp (`+91 97898 60286`) and Secondary Voice + WhatsApp (`+91 84281 86305`), workshop address with one-tap `Copy Address`, `X54C+4G` Plus Code, 7-day hours, and Google Maps link beside the `EnquiryBuilder`.
  - **Small Gap:** Lacks an embedded lightweight interactive map preview toggle (or static street-context pin graphic) for first-time Old Pallavaram visitors beyond the text Plus Code / external Maps link.

---

## 4. Prioritized Defect & Improvement Roadmap

*(Grouped cleanly so fixes can be approved and executed incrementally without regressing Phase 1–6 guarantees.)*

### Priority A — Deterministic Defects & Accessibility Fixes (High Impact, Low Risk)
1. **Fix Dangling `aria-labelledby` Landmarks on `/`:** Add optional `id?: string` to `SectionHeading` (`src/components/ui/SectionHeading.tsx:4-29`) and wire `headingId="services-heading"`, `"triage-heading"`, `"process-heading"`, `"location-heading"`, `"faq-heading"` across `src/components/sections/HomepageSections.tsx`.
2. **Raise Sub-44px Interactive Touch Targets:**
   - Update preset/assembly/zoom controls in `src/components/ui/CameraPresetControls.tsx:76,102,117,131,144,154,170` from `32px/34px` to `min-h-[44px]` (`min-w-[44px]` for icon buttons, especially critical on tablets).
   - Update Primary/Secondary line switcher buttons in `src/components/sections/EnquiryBuilder.tsx:243,256` from `min-h-[38px]` to `min-h-[44px]`.
   - Give secondary inline hero links in `src/components/sections/ServiceCategoryView.tsx:101-118` comfortable `min-h-[44px] py-2` hit areas.
3. **Fix Form Semantics, Autocomplete & Typographic Ellipsis (`EnquiryBuilder.tsx`):**
   - Wrap interactive enquiry controls in `<form onSubmit={...}>` with proper `name` (`brand`, `customerName`, `notes`) and `autoComplete` (`"off"` / `"name"`) attributes (`EnquiryBuilder.tsx:174-229`).
   - Add Arrow-key keyboard navigation (`ArrowLeft`/`ArrowRight`) on the 5-device `role="tablist"` (`EnquiryBuilder.tsx:103-129`).
   - Focus/scroll to validation error banner or missing symptom group when triggered; replace `"..."` with `"…"` at `EnquiryBuilder.tsx:227`.
4. **Replace Raw Internal Enum Text in Public UI (`CameraPresetControls.tsx:162-164`):** Map `phase` enum (`"assembled"`, `"cameraTransitioning"`, `"componentSelected"`, etc.) to human-friendly copy (e.g., `"Assembled"`, `"Adjusting View…"`, `"Inspecting Part"`, `"Exploded View"`).

### Priority B — Engagement, 3D Discoverability & Conversion Continuity (Medium-High Impact)
5. **Connect 3D Component Inspection (`#anatomy`) → Triage Enquiry (`#triage`):** Add an `"Enquire About This Part"` button inside `InspectionPanel.tsx` that maps the inspected module (e.g., Cooling → `"Overheating / loud fan"`, Battery → `"Battery draining / not charging"`, Display → `"Screen flicker / no display"`) directly into `EnquiryBuilder` and smoothly scrolls to `#triage`.
6. **Deep-Link 3D Modules via URL (`/?module=...`):** Support reading `?module=` in `LaptopExperience.tsx` so clicking any of the 8 module tiles on `/services/laptop-repair` (`ServiceCategoryView.tsx:213-223`) opens `/` directly focused on that exact 3D component.
7. **Add Non-Intrusive 3D Stage Interaction Hint (`LaptopScene.tsx`):** Display a subtle single-line bottom overlay pill inside the stage corner (`"Drag to orbit · Click part to inspect"` on desktop; `"Scroll to animate · Explore parts below"` on mobile) that dismisses cleanly once the user interacts.
8. **Expose `CameraPresetControls` for Tablets (`768–1023px`):** Render a compact preset bar right under the sticky stage on `md` viewports (`LaptopExperience.tsx:101`) instead of hiding controls until Scene 5 (`#anatomy`).
9. **Add Missing Secondary WhatsApp Action in `LocationSection` (`HomepageSections.tsx:602-620`):** Expose `WhatsApp` next to `Call` on `+91 84281 86305` for full parity with `/contact`.
10. **Polish Mobile Nav Drawer & About/Footer Touch Points:** Span item 5 (`Tablet Services`) `col-span-2` in `SiteHeader.tsx` mobile drawer (`18-mobile-navigation.png`); make phone numbers in `/about` (`about/page.tsx:91-95`) clickable `tel:` links; polish `EnquiryBuilder` preview rendering (visual bold header while keeping clean plain/WhatsApp copy payload).

### Priority C — Performance & Structural Polish (Medium Effort, High Reward)
11. **Reduce Homepage `/` Main-Thread TBT (`Perf 60/61` → target `85+`):** Defer non-essential WebGL material compilation / secondary mesh mounting by one idle tick after first Hero paint, and merge static small repetitive hardware details (e.g., keyboard keycap instances / PCB trace decals) to reduce initial GPU shader setup spikes on mobile CPUs.
12. **Eliminate Layout-Triggering Width Transition (`SceneProgress.tsx:45`):** Replace `transition-[width,background-color]` with fixed-width pill + `scale-x` or color/opacity transition to pass Hallmark gate `10a` and eliminate layout repaints.
13. **Hoist Grid Color Literals into `:root` (`globals.css:175`):** Move `.precision-grid-bg` `rgba(...)` values into semantic CSS custom properties so 100% of stylesheet palette colors flow from tokens.
14. **Differentiate `/services` & `/about` Layouts:** Vary card visual rhythm on `/services` (e.g., compact quick-compare jump bar + distinct Custom PC dark showcase banner) and replace 3 identical `ShieldCheck` cards on `/about` with distinct numbered/border-accent blocks so secondary pages match the bespoke standard of `/`.
15. **Verify Cross-Browser Firefox & WebKit:** Re-test Playwright Chromium/Firefox/WebKit on a machine or CI runner with full browser binaries (`Phase 6` noted local Windows failures on Firefox `firefox-1586` and WebKit `webkit-2405`).

---

## 5. Verification Ledger (Observed Evidence Only)

- **Codebase Inspection:** Read `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/loading.tsx`, `src/app/error.tsx`, `src/app/services/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/layout/MobileActionBar.tsx`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/CameraPresetControls.tsx`, `src/components/ui/InspectionPanel.tsx`, `src/components/ui/SceneProgress.tsx`, `src/components/ui/FaqAccordion.tsx`, `src/components/ui/CopyButton.tsx`, `src/components/sections/LaptopExperience.tsx`, `src/components/sections/HomepageSections.tsx`, `src/components/sections/EnquiryBuilder.tsx`, `src/components/sections/ServiceCategoryView.tsx`, `src/components/three/LaptopScene.tsx`, `src/components/three/LaptopFallback.tsx`, `src/hooks/useLaptopInteraction.ts`, `src/data/business.ts`, `src/lib/contact.ts`, `src/lib/seo.ts`.
- **Visual Screenshots Reviewed:** `01-homepage-hero.png`, `02-homepage-services.png`, `04-homepage-why-bls-triage.png`, `10-laptop-service-page.png`, `16-contact-page.png`, `17-mobile-homepage.png`, `18-mobile-navigation.png`, plus live Vercel `final_step_10.png`.
- **Static & Skill Scripts Executed:**
  - `node sloplint.mjs d:\My Project\bls-laptop-service\src --scope app --tier floor --json` (`51` files, `79` findings across gates `10a, 19, 20, 48, 54, 63, 67`).
  - `python ui-ux-pro-max\scripts\search.py` (`ux` domain queries for forms, asset weight, accessibility, navigation, and hero hierarchy).
- **Previously Recorded Phase 6 Runtime Metrics Cited:** Playwright Chromium `12 / 12` passed (`4.0m`), Lighthouse 13.8.0 (`/` Perf `60/61`, A11y `100`, BP `100`, SEO `100`, CLS `0`; `/services`, `/services/laptop-repair`, `/contact` Perf `85–100`, A11y `100`, BP `100`, SEO `100`), `npm audit` (`0` vulnerabilities), `.next/static/chunks` (`1,884.2 KB` total uncompressed, `1,017.6 KB` lazy 3D chunk).
