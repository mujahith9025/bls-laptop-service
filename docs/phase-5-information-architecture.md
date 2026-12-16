# Phase 5 — Information Architecture & Hub-and-Spoke Reconciliation

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. Reconciliation Between Phase 2 Single-Page IA and Phase 5 Route Structure

### Authoritative Context
Phase 2 (`docs/information-architecture.md` and `docs/phase-2-decisions.md`) established `/` as a focused single-page conversion showroom so urgent local visitors and 3D hardware explorers experience zero navigation friction.

Phase 5 expands local SEO visibility, dedicated device depth, and explicit About / Contact destinations across dedicated Next.js App Router pages while keeping `/` as a complete, self-contained conversion experience (**Hub-and-Spoke Architecture**):

- **Flagship Hub (`/`):** Preserves the complete Phase 4 procedural 3D showroom *plus* all 11 cohesive business sections (`Navigation`, `Hero / 3D Precision Bench`, `Service Introduction`, `Interactive Multi-Device Triage & Hardware Bridge`, `Why BLS`, `How Enquiry Works`, `Workshop Location`, `Trust & Review Snapshot`, `FAQ`, `Final CTA`, `Footer` + `MobileActionBar`). Urgent visitors never have to leave `/` to call, message on WhatsApp, check services, or get directions.
- **Dedicated Spoke Routes:** Provide distinct, high-value SSR content, local SEO metadata, custom SVG hardware schematics, and category-specific WhatsApp enquiry links **without** mounting duplicate WebGL `<Canvas>` instances (deep-linking to `/#anatomy` when interactive 3D inspection is needed).

---

## 2. Final Phase 5 Route Map

| Route | Title Role | Primary Focus & Distinct Content |
|---|---|---|
| `/` | Flagship Digital Showroom | 6-scene interactive 3D Precision Bench + complete 11-section overview, multi-device triage, trust snapshot, FAQ, and conversion CTAs. |
| `/services` | All Services Directory | Cross-device overview across Laptop, Desktop, Custom PC Builds, Mobile, and Tablet + quick chooser matrix + link to 3D hardware anatomy. |
| `/services/laptop-repair` | Laptop Repair | 10 confirmed laptop capabilities, chip-level motherboard & thermal focus SVG diagram, illustrative hardware module cross-links (`MOD-01`–`MOD-08`), laptop enquiry CTA. |
| `/services/desktop-repair` | Desktop Repair | 5 confirmed desktop capabilities, ATX/PSU/GPU/cooling SVG architecture diagram, upgrade & no-POST fault symptoms, desktop enquiry CTA. |
| `/services/custom-pc-builds` | Custom PC Builds | Workload-based PC configuration guidance (Gaming, Editing/3D, Engineering/Code, Business/Multi-Monitor), transparent zero-fixed-package consultation process, custom build schematic. |
| `/services/mobile-repair` | Mobile Repair | All-brand smartphone service scope, modular smartphone subsystem SVG diagram, battery/display/charging enquiry guidance. |
| `/services/tablet-repair` | Tablet Repair | All-brand tablet service scope, tablet glass/power-bus SVG diagram, screen/port/battery diagnostics enquiry CTA. |
| `/about` | About BLS | Factual Old Pallavaram workshop identity, *The Precision Bench* engineering principles, multi-device scope, verified hours, location details (zero fabricated history/certs). |
| `/contact` | Contact & Enquiry Hub | Dual Phone + WhatsApp Business channels (`+91 97898 60286` & `+91 84281 86305`), interactive client-side WhatsApp Enquiry Builder (`?device=` prefill), Pallava Garden address + copy action + Google Maps directions. |
| `/sitemap.xml` | Dynamic XML Sitemap | Lists all 9 public SSR routes for search indexing. |
| `/robots.txt` | Crawler Policy | Allows public crawling and attaches sitemap URL cleanly. |

---

## 3. Navigation Hierarchy (`SiteHeader` & `SiteFooter`)

### Primary Header Navigation (`SiteHeader`)
1. **Brand Mark (Left):** Reimagined SVG `<BlsLogo />` linking to `/` (`compact` on `<640px`, `horizontal` on `>=640px`).
2. **Primary Nav Links:**
   - `Home` (`/`)
   - `Services` (`/services`)
   - `About BLS` (`/about`)
   - `How It Works` (`/#how-it-works` — smooth scroll on `/`, clean route navigation from spoke pages)
   - `Contact` (`/contact`)
3. **Primary CTA (Right):** `Book / Enquire` (`/contact` or quick WhatsApp drawer CTA on mobile, keeping single-tap `tel:` accessible on phones).
4. **Active State:** Uses `usePathname()` (`/` exact, `/services` prefix-active across all `/services/*` routes, `/about` exact, `/contact` exact) with crisp Bright Cyan / Cobalt visual indicator and `aria-current="page"`.

### Mobile Navigation Drawer & Sticky Action Bar
- **Header Drawer (`<768px`):** Accessible hamburger button (`aria-expanded`, `aria-controls="mobile-nav-drawer"`, Escape-to-close support) revealing top-level routes + quick `/services/*` links + Call & WhatsApp buttons.
- **Sticky Mobile Bottom Bar (`MobileActionBar`):** Fixed bottom utility bar on mobile (`<768px`) with 3 minimum-`44px` actions: **Call** (`+91 97898 60286`), **WhatsApp**, and **Maps** — keeping native vertical scroll unhindered.
