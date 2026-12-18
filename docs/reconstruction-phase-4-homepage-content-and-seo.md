# Phase 4 — Homepage Content, Copy Verification & SEO Structure

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 4 — Homepage Copy & Semantic SEO Validation

---

## 1. Metadata & Structured Data (`src/app/page.tsx`, `src/lib/seo.ts`)

- **Canonical Route:** `/`
- **Page `<title>`:** `"BLS Laptop Service — Your Technology. Our Precision. | Old Pallavaram"`
- **Meta Description:** `"All-brand laptop & desktop repair, custom PC builds, and mobile & tablet care at Plot No. 78, Pallava Garden, Old Pallavaram, Chennai."`
- **Structured Data:**
  - Sitewide `ComputerRepair` JSON-LD (`src/app/layout.tsx`) with verified Plot No. 78 Pallava Garden address, `+919789860286`, Mon–Sat `10:00-21:00` / Sun `10:30-21:00`, Google Maps link, and surrounding service neighborhoods.
  - Homepage `FAQPage` JSON-LD (`src/app/page.tsx`) aligned word-for-word to all 5 items in `src/data/faq.ts`.
  - Verified zero `localhost:3000` leakage across production HTML/canonical/schema outputs via `tests/phase6-crossbrowser.spec.ts`.

---

## 2. Heading Hierarchy & Content Restraint

- **Single `<h1>` (`HomeHero.tsx`):** `"Your technology. Our precision."` (`#hero-heading`)
- **Sequential `<h2>` Landmarks:**
  1. `#services-heading`: `"What we repair & build."`
  2. `#why-bls-heading`: `"Technology deserves a second life."`
  3. `#process-heading`: `"Simple, clear repair steps."`
  4. `#precision-reveal-heading`: `"The Precision Reveal — Hardware Preview."`
  5. `#location-heading`: `"Find our workshop easily."`
  6. `#faq-heading`: `"Common questions."`
  7. `#final-cta-heading`: `"Let's get your technology back on track."`
- **Subheadings (`<h3>`):** Card titles (`Laptop Services`, `Desktop Services`, `Custom PC Builds`, `Mobile Services`, `Tablet Services`), enquiry panel (`Send a quick WhatsApp message`), selected zone (`Motherboard`, etc.), `Inside BLS Laptop Service`, and individual FAQ questions.

---

## 3. Factual Business Verification & Image Alt Attributes

- Verified against `src/data/business.ts`: Primary `+91 97898 60286`, Secondary `+91 84281 86305`, Pallava Garden address, Plus Code `X54C+4G Tambaram, Tamil Nadu`, Mon–Sun hours, dated `4.9 / 5 (84)` (`2026-12-13`) listing snapshot, and neutral check-in confirmation terms. Zero invented warranties, inspection fees, prices, testimonials, or unconfirmed claims.
- **Image Alt Texts (`HomeHero.tsx` & `WorkshopGallery.tsx`):**
  - `motherboard-heatpipe-bench.jpg`: `"Laptop logic board, dual copper heatpipes, and cooling fan on BLS ESD workshop mat"`
  - `imac-disassembly-bench.jpg`: `"Disassembled Apple iMac internal logic board and thermal module on BLS bench"`
  - `mobile-foldable-repair.jpg`: `"Opened foldable smartphone chassis and hinge components at BLS mobile bench"`
- **Internal Navigation Links Verified:** All 5 `/services/*` URLs (`/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`), `/services`, `/about`, and `/contact` verified intact.
