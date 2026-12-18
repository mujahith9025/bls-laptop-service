# Phase 1 — Website Information Architecture & Sitemap

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 1 — Information Architecture Specification

---

## 1. Strategic Architecture Principles

1. **Preserve All 9 Public URLs for SEO Continuity:** Every route indexed today remains at the exact same URL path (`/`, `/services`, five `/services/*`, `/about`, `/contact`), avoiding broken backlinks or sitemap churn.
2. **Concise Top Navigation (`5` Items + Theme Toggle + `1` Primary Action):** Light, single-row header keeping mobile and desktop effortless to scan.
3. **Calm Depth Separation:** The homepage (`/`) stays light, readable, and compact (~7 focused sections, trimming bloated duplicate widgets), while deep repair breakdowns, hardware guides, and custom PC consultation tools live cleanly on dedicated spoke pages.
4. **Zero Heavyweight Script Bloat on Secondary Routes:** Only `/` mounts the lazy-loaded **Signature 3D Experience** (*The Precision Reveal*); all other routes load instantaneously as lightweight SSR HTML/CSS + bespoke vector diagrams.

---

## 2. Complete Sitemap & Endpoint Map

| Route Path | Page Role | Render Strategy | Theme Support | SEO Endpoint / Role |
|---|---|---|---|---|
| `/` | Homepage (*The Modern Precision Studio*) | Static Prerender (`○`) | Light default + Dark toggle | Primary `LocalBusiness` (`ComputerRepair`) + `FAQPage` JSON-LD |
| `/services` | All Services Directory | Static Prerender (`○`) | Light default + Dark toggle | `BreadcrumbList` JSON-LD + hub to 5 device categories |
| `/services/laptop-repair` | Laptop Repair & Upgrades | Static Prerender (`○`) | Light default + Dark toggle | `Service` + `BreadcrumbList` JSON-LD |
| `/services/desktop-repair` | Desktop Repair & Upgrades | Static Prerender (`○`) | Light default + Dark toggle | `Service` + `BreadcrumbList` JSON-LD |
| `/services/custom-pc-builds` | Custom PC Build Studio | Static Prerender (`○`) | Light default + Dark toggle | `Service` + `BreadcrumbList` JSON-LD |
| `/services/mobile-repair` | All-Brand Mobile Repair | Static Prerender (`○`) | Light default + Dark toggle | `Service` + `BreadcrumbList` JSON-LD |
| `/services/tablet-repair` | All-Brand Tablet Repair | Static Prerender (`○`) | Light default + Dark toggle | `Service` + `BreadcrumbList` JSON-LD |
| `/about` | About BLS Studio | Static Prerender (`○`) | Light default + Dark toggle | `BreadcrumbList` JSON-LD + factual identity |
| `/contact` | Contact, WhatsApp Builder & Directions | Static Prerender (`○`) with client searchParam prefill | Light default + Dark toggle | `BreadcrumbList` JSON-LD + interactive WhatsApp brief |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg` | Crawler & Social Infrastructure | Edge / Static | Brand-matched OG image | Search & rich social previews |

*(Zero extra pages like fake blog posts, fake login portals, or account dashboards are introduced.)*

---

## 3. Navigation Strategy & Chrome Rules

### 3.1 Desktop & Tablet Header (`>= 768px`)
- **Left:** Refined `BLS` logo emblem (Light-mode cobalt/gold plate on light canvas; Dark-mode glowing cobalt plate on dark canvas) linking to `/`.
- **Center (Clean 5 Links):** `Home` · `Services` · `About` · `How It Works` (`/#how-it-works`) · `Contact`. Active state uses crisp underline in `#2458D3` (Light) or `#35BDEB` (Dark) with `aria-current="page"`.
- **Right Controls (`2` Controls):**
  1. **Theme Switcher (`Sun / Moon` pill or clean icon button, `44×44 px`):** Clear `aria-label` (`"Switch to dark theme"` / `"Switch to light theme"`).
  2. **Primary CTA (`WhatsApp Us` or `Contact` cleanly styled without label-hiding bugs across tablet widths `768px–1024px`).** Fix the current `~942px` issue where `WhatsApp` loses its label prematurely.

### 3.2 Mobile Header & Sticky Utility Bar (`< 768px`)
- **Mobile Top Header (`64 px`):** Compact `BLS` mark (left) + Theme Toggle (`44×44 px`) + Direct Call icon (`44×44 px`) + Hamburger Menu (`44×44 px`).
- **Mobile Slide/Drop Drawer:** Clean vertical list of the 5 top links + compact full-width category links (`Laptop`, `Desktop`, `Custom PC`, `Mobile`, `Tablet` — fixing current half-width dangling 5th card in 2-col grid) + Call & WhatsApp buttons.
- **Persistent Sticky Bottom Bar (`MobileActionBar`):** 3 equal `44 px+` tap buttons anchored above bottom edge (`Call` · `WhatsApp` · `Directions`), styled cohesively in both Light (`#FFFFFF` backdrop + border) and Dark (`#101827`) themes.

### 3.3 Footer Architecture
Balanced 3–4 column layout matching Warm Alabaster or crisp dark anchor band cleanly across devices, containing only verified essentials:
- Column 1: `BlsLogo`, 1-sentence local tagline, Pallava Garden surrounding areas (`Old Pallavaram`, `Pallavaram`, `Tirusulam`, `Chromepet`, `Kovilambakkam`, `Madipakkam`, `Nanganallur`, `Pammal`, `Tambaram`).
- Column 2: Core navigation links (`Home`, `Services`, `About`, `How It Works`, `Contact`).
- Column 3: 5 service category links.
- Column 4: Address + Plus Code `X54C+4G`, Primary & Secondary phone/WhatsApp links, Mon–Sun hours, dynamic `© {year} BLS Laptop Service`.

---

## 4. Page-by-Page Specifications (All 9 Routes)

### Page 1: `/` — Homepage (*Detailed across Sections 01–07 in `reconstruction-phase-1-homepage-blueprint.md`*)
- **Purpose:** Instant brand credibility, 5-category overview, *The Precision Reveal* signature showcase, real shop trust, 3-step clarity, and low-friction WhatsApp/Call/Directions conversion.
- **Target Visitor:** Any local customer looking to check capabilities quickly or reach out immediately.

### Page 2: `/services` — All Services Directory
- **Main Question:** *"Can BLS handle my specific device problem or custom build?"*
- **CTAs:** Primary `WhatsApp Workshop`, Secondary `Quick Enquiry` (`/contact`).
- **Section Flow:**
  1. Compact Light Hero (`All Brands Serviced`) + 5 quick anchor tabs (`Laptop`, `Desktop`, `Custom PC`, `Mobile`, `Tablet`).
  2. Clean visual directory differentiating layouts cleanly instead of repeating 5 identical cards (e.g., Featured Laptop showcase + paired Desktop/Custom PC row + paired Mobile/Tablet row).
  3. Direct `"Not sure what's wrong?"` prompt linking to interactive WhatsApp builder / phone numbers.

### Pages 3–7: Dedicated Service Category Routes (`/services/*`)
*(Avoid generic cloned pages—give each route a distinct visual framing and customer checklist while sharing consistent header/footer/CTA tokens.)*

| Route | Target Visitor & Core Question | Distinct Page Focus & Sections | Primary & Secondary CTA |
|---|---|---|---|
| `/services/laptop-repair` | Urgent laptop user (*"Dead board, broken screen/hinge, slow disk, liquid spill?"*) | Hero + crisp vector layer map + confirmed 10 capabilities grouped intuitively (`Power & Logic Board`, `Display & Hinges`, `Speed & Upgrades`, `Spills & Data Recovery`) + **deep link** back to Homepage `#precision-reveal` + WhatsApp CTA prefilled with Laptop. | Primary: `WhatsApp Laptop Issue` · Secondary: `Call +91 97898 60286` |
| `/services/desktop-repair` | Home/office PC user (*"Tower won't boot, PSU/GPU fault, thermal noise, need upgrade?"*) | Hero + ATX/airflow clean diagram + 4 clear desktop problem buckets + preparation notes before bringing tower in (`iMac/Desktop` bench photo where suitable). | Primary: `WhatsApp Desktop Issue` · Secondary: `Quick Enquiry` (`/contact?device=desktop`) |
| `/services/custom-pc-builds` | Gamer / Creator / Developer (*"Can BLS assemble a balanced PC within my budget?"*) | Editorial Hero + **Interactive Custom PC Requirement Selector** (`CustomPcConfigurator`: Workload, Display Target, Chassis Airflow, Budget & Apps note → 1-click WhatsApp brief) + transparent non-packaged consultation policy (zero fake fixed price bundles). | Primary: `Send Custom Build Brief` (WhatsApp) · Secondary: `Call Workshop` |
| `/services/mobile-repair` | Phone owner (*"Cracked screen, battery drain, charging port, foldable/hinge care?"*) | Hero + modular smartphone visual + all-brand coverage + real mobile repair bench photo + fast check-in tips (`backup reminder` / `WhatsApp check`). | Primary: `WhatsApp Phone Issue` · Secondary: `Get Directions` |
| `/services/tablet-repair` | iPad / Android tablet owner (*"Broken glass/touch, battery, port issue?"*) | Hero + tablet layout visual + all-brand service clarity + lightweight preparation tips + direct WhatsApp/directions bar. | Primary: `WhatsApp Tablet Issue` · Secondary: `Call Workshop` |

### Page 8: `/about` — About BLS Studio
- **Main Question:** *"Who runs this shop, where is it located, and why should I trust them with my device?"*
- **Section Structure (Editorial Rhythm, zero identical icon-card repetition):**
  1. Light Hero (`"Technology deserves a second life."`) with crisp local Old Pallavaram framing.
  2. Workshop Identity & Principles *(Clean asymmetric 2-column narrative explaining all-brand care, upfront customer approval before repair, and transparent local access — strictly factual, zero fabricated years-in-business or fake certs)*.
  3. Authentic Workshop Gallery Strip + Google Maps `4.9 / 5 (84)` snapshot attribution + Mon–Sun hours & `Get Directions`.

### Page 9: `/contact` — Contact, Enquiry Studio & Location
- **Main Question:** *"How do I message, call, or reach BLS Laptop Service right now?"*
- **Section Structure:**
  1. Compact Header (`"Call, WhatsApp, or visit BLS."`) + Live IST `Open Now / Closed` badge.
  2. Two balanced Direct Line Cards (Primary `+91 97898 60286` Voice + WhatsApp, Secondary `+91 84281 86305` Voice + WhatsApp — both equal parity).
  3. Full **WhatsApp Enquiry Builder** (supports `?device=` & `?issue=` URL prefill cleanly inside light/dark theme) side-by-side with Pallava Garden Address card (`Plot No. 78`, `X54C+4G`, Copy Address, on-demand Google Maps embed).

---

## 5. Internal Cross-Linking Flow

- **Homepage (`#services`)** → Each service card links directly to `/services/<slug>` AND has quick pathway to **Section 04 Enquiry**.
- **Signature 3D (*The Precision Reveal*)** → Selecting a laptop problem (e.g., *Overheating / Fan*, *Screen*, *SSD/RAM*) lets visitors jump cleanly into pre-filled WhatsApp summary without scrolling back to search.
- **`/services/*` pages** → Pre-fill `/contact?device=<id>` so users don't have to re-select their category.
- **All pages** → Shared `<SiteHeader>`, `<SiteFooter>`, and mobile sticky `MobileActionBar` guarantee `<= 1` click to WhatsApp, Phone, or Maps everywhere.
