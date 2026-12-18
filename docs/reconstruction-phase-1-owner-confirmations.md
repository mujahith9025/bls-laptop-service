# Phase 1 — Business Facts Verification & Owner Confirmations

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 1 — Ground Truth & Pending Confirmation Ledger

---

## 1. Verified Facts Confirmed in Central Configuration (`src/data/business.ts`)

All factual business details remain preserved verbatim across the reconstruction:

| Field | Verified Value (`src/data/business.ts`) | Source / Status |
|---|---|---|
| **Business Name** | `BLS Laptop Service` (`Computer repair service`) | Owner confirmed + Google Maps |
| **Primary Voice & WhatsApp Business** | `+91 97898 60286` (`tel:+919789860286`, `https://wa.me/919789860286`) | Owner confirmed |
| **Secondary Voice & WhatsApp Business** | `+91 84281 86305` (`tel:+918428186305`, `https://wa.me/918428186305`) | Owner confirmed |
| **Street Address** | `Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu 600117` | Owner & Google Maps verified |
| **Plus Code & GPS** | `X54C+4G Tambaram, Tamil Nadu` (`12.9553337, 80.1713548`) | Google Maps verified *(keep coordinates cleanly in JSON-LD & map link rather than cluttering hero text)* |
| **Operating Hours** | `Monday – Saturday: 10:00 AM – 9:00 PM` · `Sunday: 10:30 AM – 9:00 PM` | Google Maps verified |
| **Google Maps Rating Snapshot** | `4.9 / 5` across `84` reviews (`snapshotDate: "2026-12-13"`) | Dated snapshot only — always attribute clearly as listing snapshot, never a live synced feed |
| **Service Categories** | All brands: Laptop (10 capabilities), Desktop (5 capabilities), Custom PC Builds (to customer workload/budget), Mobile (all brands), Tablet (all brands) | Owner confirmed |
| **Standard Process Policy** | Work starts only after customer confirmation on inspection findings; transparent terms confirmed at check-in; customers encouraged to back up important data where possible | Editable neutral policy in `business.ts` |

---

## 2. Outstanding Owner Confirmations Before / During Phase 2–6

The following items remain unconfirmed and **must never be invented or guessed** in copy, UI cards, or metadata:

| # | Item Needed From Business Owner | Why It Matters for Reconstruction | Current Safe Fallback Until Confirmed |
|---|---|---|---|
| **1** | **Updated Clean Workshop & Storefront Photos** | Existing live interior photo (`workshop-interior.jpg`) carries a burned-in `2022.12.10` camera timestamp, and `storefront-exterior.jpg` shows heavy sign clutter against a clean studio layout. Authentic bright workshop & technician bench shots will elevate Light Mode dramatically. | Retain verified macro hardware shots (`motherboard-heatpipe-bench.jpg`, `imac-disassembly-bench.jpg`, `mobile-foldable-repair.jpg`) cleanly framed; crop or omit timestamped/noisy frames if no fresh upload arrives. |
| **2** | **Inspection / Diagnostic Fee Policy** | Customers often ask *"Is checking chargeable or free?"*. Confirming whether bench checks carry a standard inspection fee, zero fee, or fault-dependent fee removes hesitation. | Keep honest neutral copy (*"We inspect your device first and confirm clear options with you before any repair starts"*). Zero invented "Free Checkup" claims. |
| **3** | **Service & Parts Warranty Terms** | Customers value clear post-repair reassurance (e.g., whether replaced parts carry OEM/distributor warranty or workshop workmanship period). | Zero invented warranty days/months; state terms are confirmed transparently at check-in. |
| **4** | **Typical Turnaround Expectations** | Clarifies general check-in expectations for simple upgrades vs chip-level board repair without overpromising. | Make zero turnaround/same-day SLA claims until owner supplies approved wording. |
| **5** | **Custom Domain Name (Optional)** | Live site currently operates cleanly on `https://bls-laptop-service.vercel.app/`. If the owner acquires a `.in` / `.com` domain (e.g., `blslaptopservice.in`), `NEXT_PUBLIC_SITE_URL` and Vercel Domains should be updated cleanly. | Continue environment-driven URL resolution pointing to verified Vercel production URL. |
| **6** | **3D Laptop Asset Preference (Phase 4 Gate)** | Confirm whether *The Precision Reveal* should use a freshly refined ultra-lightweight **procedural Three.js laptop** (zero external downloads, ~20–30KB code) OR a specifically owner-supplied / licensed lightweight `.glb` asset (`<= 500KB` Draco-compressed). | Proceed with refined ultra-lightweight procedural Three.js studio architecture + instant CSS/SVG poster pre-paint unless owner supplies a custom asset. |
| **7** | **Preferred Brand Headline & Theme Sign-Off (Before Phase 2/3)** | Confirm approval of **Primary Hero Headline:** *"Your technology. Our precision."* + **Story Subheadline:** *"Technology deserves a second life."* and the **Light Mode (`#F5F3EE` / `#FFFFFF`) Default** direction. | Lock these Phase 1 blueprint recommendations pending Phase 2 start sign-off. |
