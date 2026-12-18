# Phase 2 — Unified Component Design System

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 2 — Complete Component Library Specification (Blueprint Only — Zero TSX Edits)

Every component below adheres to `>=44×44 px` minimum touch comfort, `1px` structural hairline borders, crisp `:focus-visible` `3px` outlines, `0` hardcoded colour values, and equal intentional design across Light Default and Dark Mode.

---

## 1. Global Navigation & Layout Components

### 1.1 Main Navigation (`SiteHeader`) & Desktop Nav
- **Purpose:** Instant brand recognition, 5-link wayfinding (`Home`, `Services`, `About`, `How It Works`, `Contact`), theme switcher, and immediate contact reachability.
- **Visual Structure & Dimensions:** Sticky full-width bar (`64px` mobile, `72px` desktop), max inner width `1280px`, blurred translucent backdrop (`--color-surface-nav`), bottom border `1px solid var(--color-border)`.
- **Theme Colours:**
  - Light: `rgba(245, 243, 238, 0.90)` backdrop, `#182235` active text, `#657083` inactive links, `#2458D3` active `2px` bottom bar, dark-ink light-variant `BlsLogo`.
  - Dark: `rgba(16, 24, 39, 0.90)` backdrop, `#F5F7FA` active text, `#B8C5D8` inactive links, `#35BDEB` active `2px` bottom bar, light-ink dark-variant `BlsLogo`.
- **Responsive Behaviour:**
  - Desktop (`>=1024px`): Full `BLS Laptop Service` horizontal lockup + 5 inline links (`24px` gap) + **Theme Toggle** + **`WhatsApp Us`** compact pill + **`Visit / Contact`** Cobalt CTA.
  - Tablet (`768px–1023px`) *Explicit fix for existing `942px` collapse*: Keep compact horizontal lockup + tighter nav spacing (`16px` gap) + Theme Toggle + **`Contact`** button (always keep text visible, never strip button label into bare icon above `768px`).
  - Mobile (`<768px`): Compact `BLS` mark + Theme Toggle (`44×44px`) + Phone icon (`44×44px`) + Menu toggle (`44×44px`).
- **Interactive & A11y States:** Hover darkens/brightens text smoothly (`160ms`); `:focus-visible` shows `3px` ring; active route uses `aria-current="page"`.

### 1.2 Mobile Navigation Drawer (`MobileDrawer`)
- **Structure:** Full-width slide-down / top-sheet overlay below `64px` header with `--color-overlay-backdrop` scrim. Vertical stack: 5 clean route links (`min-h-[48px]`), single-column or full-width 5 category shortcuts (eliminating orphan 5th card in old 2-column grid!), and bottom dual `WhatsApp` + `Call` full-width buttons.
- **Keyboard & Focus:** `aria-expanded` & `aria-controls`; traps/cycles cleanly or closes on `Escape` and scrim click, returning focus to hamburger trigger button cleanly.

### 1.3 Brand Logo Presentation (`BlsLogo` / `BlsMark`)
- **Design Rule:** Retains the slanted geometric `BLS` monogram and 4-device wireframe group (Monitor, Laptop, Phone, Tablet) without cluttered tiny monospace strips on small lockups.
- **Theme Variants:**
  - `tone="light"` (on `#F5F3EE` / `#FFFFFF`): `#2458D3` Royal Cobalt plate/accent, `#182235` monogram, `#855E14` / `#D6AD63` crisp device outlines.
  - `tone="dark"` (on `#101827` / `#162238` / Footer): `#35BDEB` subtle cyan trim, `#F5F7FA` monogram, `#D6AD63` 4-device emblem.
- **Clear Space:** Minimum padding `>= 0.25 × emblem height` on all 4 sides; zero stretched SVGs.

### 1.4 Theme Toggle (`ThemeToggle`)
- **Purpose:** Smooth switch between **Light Default** and **Dark Studio**.
- **Dimensions & Touch:** `44×44 px` clean icon button in Header (or labeled `Dark Mode` / `Light Mode` toggle item inside mobile menu as well).
- **Colours:** Light: `#EDEAE2` subtle pill on `#F5F3EE`, `#182235` Sun/Moon icon; Dark: `#1E2E4A` pill, `#D6AD63` Sun / `#35BDEB` accent.
- **A11y:** `<button type="button">` with `aria-pressed={isDark}` and dynamic `aria-label` (*"Switch to dark theme"* / *"Switch to light theme"*).

### 1.5 Buttons, Links, Breadcrumbs, Badges, Dividers & Floating Mobile Bar
- **Primary Button (`WhatsApp` or `Brand Cobalt`):** `min-h-[48px]` (`lg`) or `min-h-[44px]` (`md`), `px-5`, `8px` radius, `15px Plus Jakarta Sans 600`.
  - Light Cobalt: `#2458D3` bg / `#FFFFFF` ink (`6.16:1`), Hover `#1B46B0`. Light WhatsApp: `#0D7A54` bg / `#FFFFFF` ink (`5.34:1`), Hover `#0A6142`.
  - Dark Cobalt: `#2458D3` bg / `#FFFFFF` ink, Hover `#3572F0`. Dark WhatsApp: `#10B981` bg / `#101827` dark ink (`7.00:1`).
  - Disabled state: `opacity: 0.55`, `cursor-not-allowed`, retains readable ink contrast (`>=4.5:1`).
- **Secondary Button:** `1px solid var(--color-border-interactive)`, `bg: var(--color-surface)`, ink `--color-text-primary`, Hover `--color-surface-elevated`.
- **Text Link / Icon Button:** Inline links enforce underlined hover + `44px` vertical padding wrapper when standalone in hero/footers (`min-h-[44px] inline-flex items-center`). Icon buttons fixed `44×44 px` minimum.
- **Breadcrumb:** Semantic `<nav aria-label="Breadcrumb">`, `13px Plus Jakarta Sans 500`, separators `aria-hidden="true"`, active segment `aria-current="page"`.
- **Section Heading (`SectionHeading`):** Accepts mandatory `headingId` (preventing broken `aria-labelledby` IDREFs), optional `12px` Overline, `<h2>` (`36px`→`26px`), optional 1–2 line subtitle (`<=58ch`).
- **Badge & Divider:** Clean `9999px` pill with `<=1px` border (`3.0:1+` contrast if interactive) or `1px solid var(--color-border)` horizontal rule.
- **Footer (`SiteFooter`) & Mobile Sticky Action Bar (`MobileActionBar`):** Footer rests on `#182235` (Light Mode) / `#0B111C` (Dark Mode) with `pb-24` clearance above mobile `64px` fixed dock (`Call | WhatsApp | Directions`, crisp `44px+` taps).

---

## 2. Service Showcase & Subpage Components

*(Distinct layout composition per page type — never clone the same template 5 times.)*

- **Homepage Service Overview Card (`ServiceBentoCard`):** Flat `1px solid var(--color-border)`, `16px` radius, `24–28px` padding. Contains: thin-stroke `1.5px` icon in `#2458D3`/`#35BDEB`, `20px` title, **1 plain sentence**, max **3 short capability bullets**, and `Explore <Device> ->` footer link (`min-h-[44px]`).
- **Service Category Navigation Pill Bar (`/services`):** Horizontal scrollable pill jumper (`min-h-[44px]`) snapping smoothly without wrapping clutter.
- **Laptop Repair Layout (`/services/laptop-repair`):** Grouped **4-Domain Fault Grid** (`Power & Logic Board`, `Screen & Hinges`, `Cooling & Fan`, `Speed & Data`) + compact urgent care checklist + cross-link into `/#precision-reveal`.
- **Desktop Repair Layout (`/services/desktop-repair`):** Clean **2-Column Diagnostic Bench + Tower Upgrades Split** + authentic iMac/Desktop photo showcase.
- **Custom PC Build Layout (`/services/custom-pc-builds`):** Interactive **Workload & Budget Brief Studio (`CustomPcConfigurator`)** as page hero/centerpiece + zero fixed price bundles note.
- **Mobile & Tablet Layouts (`/services/mobile-repair`, `/services/tablet-repair`):** Distinct light symptom check-in matrix + verified foldable/mobile bench photography (`mobile-foldable-repair.jpg`).

---

## 3. Form & Enquiry Conversion Components

- **Text Input & Textarea:** `min-h-[44px]` (`textarea` `rows={2}` / `min-h-[84px]`), `8px` radius, `1px solid var(--color-border-interactive)` (`#878379` Light / `#5F6E87` Dark -> verified `>3.0:1` UI contrast!), Focus `2px solid var(--color-accent-primary)` + soft ring, `15px` input value ink (`16px` mobile font-size prevents iOS Safari auto-zoom!).
- **Device Tabs & Problem Chips (`Radio` / Toggle Chips):** Semantic `role="tablist"` with `ArrowLeft`/`ArrowRight`/`Home`/`End` support for device selector (`Laptop | Desktop | Custom PC | Mobile | Tablet`) and `aria-pressed` problem chips (`min-h-[44px]`).
- **Validation, Error & Success States:** Wrapped inside semantic `<form noValidate>`. Empty submit focuses inline `role="alert"` error box (`#FEF2F2` / `#B91C1C` Light; `#1E2E4A` + `#FCA5A5` Dark) directly linking to step 2. Ready confirmation updates `aria-live="polite"` status banner.
- **Enquiry Summary Preview & WhatsApp Action:** Displays bold visual formatting (*"Device: Laptop"*) without showing raw WhatsApp `*markdown*` asterisks in the UI while encoding clean WhatsApp text into `https://wa.me/919789860286?text=...` (or Secondary `+91 84281 86305` toggle), paired with `Copy Summary` + direct `Call`.

---

## 4. Content & Proof Components

- **3-Step Process Timeline (`HowItWorks`):** Clean horizontal 3-column numbered sequence (`1 · 2 · 3`) on Desktop, tidy vertical rail on Mobile, accompanied by `1`-line neutral check-in confirmation note.
- **Trust Information Block (`GoogleMapsSnapshotCard`):** Displays `4.9 / 5 (84)` star indicator (`#D6AD63` icon + `#182235` / `#F5F7FA` text), explicit dated attribution (`Google Maps listing snapshot · 2026-12-13`), Mon–Sun hours, and direct Google Maps external link. Zero fabricated individual reviews.
- **Workshop Image Gallery (`WorkshopGallery`):** Responsive `3`-up desktop / `2`-up tablet / single-col mobile grid (`4:3` `aspect-[4/3]`, explicit captions).
- **FAQ Accordion (`FaqAccordion`):** Native `<button type="button">` rows (`min-h-[56px]`, clean `1px` dividers between items rather than nested boxes), `aria-expanded`, `aria-controls`, rotating `+` / chevron (`<=180ms`), `role="region"` content.

---

## 5. Signature Experience Components — *The Precision Reveal*

1. **Main Visual Stage (`PrecisionRevealCanvas`):** Single lazy-loaded R3F `<Canvas>` mounted only on `/` after idle or viewport approach, inside a `4:3` (mobile) / `16:10` (desktop) framed studio box (`20px` radius, `#101827` dark slate inner stage framed cleanly in `#F5F3EE` or matching Dark Mode so hardware metallic highlights stay crisp in both themes). Static crisp studio poster renders immediately on SSR (`CLS = 0`).
2. **Lid / Inside Mode Switch (`ViewModeToggle`):** Clean pill switch (`Closed / Outside` ↔ `Open & Inside Layers`) animating smoothly with `demand` invalidation.
3. **5 Hardware Zone Selectors (`RevealZoneSelector`):** Tactile `44px+` tab buttons (`1. Screen & Hinges`, `2. Keyboard & Trackpad`, `3. Cooling Fan & Vents`, `4. Motherboard`, `5. Battery, RAM & Storage`) synchronized bi-directionally with 3D click targets and subtle unobtrusive zone labels.
4. **Plain-English Info Panel (`RevealDetailCard`):** Displays selected zone title, 1-sentence human explanation (*what it does & common warning sign*), confirmed BLS service summary, `Ask WhatsApp About This` (bridges straight to WhatsApp / Section 04), and `Reset View`.
5. **Fallback & Reduced-Motion Modes:** When `prefers-reduced-motion: reduce` is active, camera/layer states snap cleanly; when WebGL fails/unavailable, an interactive **2D Crisp Vector Cutaway Fallback** provides all 5 zones identically.
