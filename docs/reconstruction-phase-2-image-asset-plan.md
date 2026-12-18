# Phase 2 — Image, 3D & Visual Asset Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 2 — Complete Asset Audit & Missing Photography Checklist  
> **Policy:** Zero stock repair clichés or fabricated shop images. Authentic workshop assets are verified on disk; missing clean assets carry explicit `[REAL WORKSHOP PHOTO REQUIRED]` markers.

---

## 1. Existing Authentic Assets Audited (`public/images/workshop/`)

Verified directly in repository (`public/images/workshop/*.jpg` + `WorkshopGallery.tsx`):

| Existing File | Verified Dimensions & Size | Visual Assessment & Suitability for Reconstruction | Required Action |
|---|---|---|---|
| `motherboard-heatpipe-bench.jpg` | `675 × 1200` (`9:16` vertical, `229.8 KB`) | Sharp closeup of laptop motherboard, dual copper heatpipes & fan on blue ESD mat — fits Light/Dark studio engineering mood cleanly. | **KEEP:** Use thoughtful vertical/square crop (`4:5` or `4:3` `object-center`) or portrait card inside `/services/laptop-repair` & `#workshop`. |
| `imac-disassembly-bench.jpg` | `1200 × 900` (`4:3` horizontal, `210.8 KB`) | Real open Apple iMac logic/thermal bench (`object-[50%_78%]`). High authenticity for Desktop & Apple capability. | **KEEP:** Ideal `4:3` visual for `/services/desktop-repair` and `/about` gallery. |
| `mobile-foldable-repair.jpg` | `1200 × 542` (`~2.2:1` wide banner, `147.0 KB`) | Disassembled foldable phone housing & hinges. Clean hardware proof. | **KEEP:** Render in `16:9` or `2:1` card on `/services/mobile-repair` so `2.2:1` photo isn't harshly cropped vertically! |
| `workshop-interior.jpg` | `1200 × 900` (`4:3` horizontal, `182.0 KB`) | Shows service counter and towers, **HOWEVER** carries a burned-in orange digital date stamp (`2022.12.10 14:05`) in bottom-right corner. | **REPLACE / RE-CROP (`[REAL WORKSHOP PHOTO REQUIRED]`):** Request fresh high-res un-timestamped interior studio photo from owner (temporary `object-left-top` edge crop avoids stamp if needed temporarily). |
| `storefront-exterior.jpg` | `800 × 1200` (`2:3` vertical, `296.8 KB`) | Real storefront helpful for street recognition, though daylight posters feel busy inside refined Light/Dark editorial grids. | **KEEP FOR LOCATION HELP OR REFRESH (`[REAL WORKSHOP PHOTO REQUIRED]`):** Request calmer, wide landscape (`16:9` / `4:3`) daylight exterior shot showing Plot No. 78 signboard clearly. |

---

## 2. Complete Visual & Asset Plan (Per Route & Section)

| Asset Name | Intended Page & Section | Purpose & Style | Aspect Ratio & Dimensions | Light / Dark Theme Notes | Status |
|---|---|---|---|---|---|
| **BLS Brand Lockup (`BlsLogo` / `BlsMark`)** | Header, Footer, `/about`, `favicon`/`icon.svg` | Clean scalable SVG (`<=10 KB`); slanted `BLS` + 4-device wireframe | Intrinsic vector (`viewBox`) | Automatic semantic switch: Cobalt/Navy on `#F5F3EE`; White/Cyan on `#101827` | **REFINE EXISTING SVG** |
| **OG Social Card (`opengraph-image`)** | Social share metadata | Light-first Alabaster or Cobalt crisp card with phone + Pallava Garden | `1200 × 630` PNG | Matches Light Studio brand evolution | **UPDATE IN PHASE 5** |
| **Signature 3D Studio Poster & Canvas (*The Precision Reveal*)** | `/` Hero Visual & Section 05 Studio | Procedural Three.js lightweight chassis (`0` heavy `.glb` download unless owner provides lightweight model) + crisp SVG pre-paint poster | `16:10` desktop (`~720×450`), `4:3` mobile | Soft warm studio floor shadow in Light Mode; subtle cyan rim in Dark Mode | **DESIGNED PHASE 4** |
| **Category Custom Line Schematics (`ServiceDiagram`)** | `/services` & 5 `/services/*` subpages | Minimalist `1.5px` stroke vector diagrams (Laptop, Desktop, Custom PC, Mobile, Tablet) | `16:10` SVG | Uses CSS variables (`--color-accent-primary`, `--color-border-interactive`) | **REFINE EXISTING SVG** |
| **Clean Storefront Wide Shot** | `/` Section 06 `#visit` & `/contact` | Helps walk-in customers recognize Pallava Garden shop entrance from 3rd Main Road | `4:3` or `16:9`, `>=1600×900` `.webp`/`.avif` | Crisp neutral border (`1px #DFDBD2`) | **`[REAL WORKSHOP PHOTO REQUIRED]`** |
| **Clean Bench / Interior Wide Shot** | `/` Section 05 `#workshop` & `/about` | Shows organized ESD bench, diagnostic workstation, and real tools without `2022` watermark | `4:3`, `>=1600×1200` `.webp`/`.avif` | Balanced exposure works on Alabaster & Obsidian | **`[REAL WORKSHOP PHOTO REQUIRED]`** |
| **Custom PC Build Showcase Shot** | `/services/custom-pc-builds` & `/` Card | Real clean assembled desktop tower interior photographed at BLS workshop | `4:3`, `>=1200×900` | Clean cable/fan highlight | **`[REAL WORKSHOP PHOTO REQUIRED]`** |
| **Icon Set (`lucide-react`)** | Nav theme toggle, phone, WhatsApp, chevrons, FAQ `+` | Unified `1.5px–1.75px` stroke consistency; zero emojis anywhere | `16px–20px` inline SVG | Inherits `currentColor` cleanly | **AVAILABLE** |

---

## 3. Owner Photography Request Checklist (For Phase 5/6 Readiness)
1. **Clean Storefront Photo (`16:9` or `4:3` horizontal):** Taken in bright morning/daylight from across 3rd Main Road without lens distortion.
2. **Clean Interior Workbench Photo (zero camera date stamp!):** Wide horizontal shot showing main desk and repair bench.
3. **1–2 Clean Custom PC / Upgraded Desktop Photos (optional):** Real tower build assembled at BLS for `/services/custom-pc-builds`.
*(All photos exported via Next.js `<Image>` with `image/avif` + `image/webp` and explicit container `aspect-ratio` to preserve `CLS = 0.000`.)*
