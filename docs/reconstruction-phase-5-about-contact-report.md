# Phase 5 — About (`/about`) & Contact (`/contact`) Reconstruction Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Routes:** `/about`, `/contact`

---

## 1. About Page (`src/app/about/page.tsx`)

- **Positioning & Copy Integrity:** Built around *"Technology deserves a second life"* (`BUSINESS.identity.name`), highlighting real Old Pallavaram workshop scope without invented founding years, team headcounts, certifications, or fabricated pricing/warranties.
- **Structure:** Editorial hero -> 2-column Brand Story + 3 numbered Workshop Approach Principles (`01 Inspected before anything begins`, `02 Clear answers in plain language`, `03 All major device types under one roof`) -> Clean 3-photo Bench Gallery (`motherboard-heatpipe-bench.jpg`, cropped `imac-disassembly-bench.jpg`, scaled `mobile-foldable-repair.jpg` — explicitly excluding watermarked interior/poster-busy exterior images) -> 5 Service Category Links -> Verified Pallava Garden Address (`Plot No. 78`, Plus Code `X54C+4G`) & Hours panel -> `InnerFinalCTA`.

---

## 2. Contact & Location Hub (`src/app/contact/page.tsx` & `src/components/inner/ContactEnquiryForm.tsx`)

- **Dual Contact Channels:**
  - **Primary Voice & WhatsApp Business:** `+91 97898 60286` (WhatsApp + direct `tel:+919789860286`).
  - **Secondary Voice & WhatsApp:** `+91 84281 86305` (WhatsApp + direct `tel:+918428186305`).
- **Location & Verification:** Full verified address, Plus Code `X54C+4G Tambaram, Tamil Nadu`, Monday–Sunday operating hours, `CopyButton`, Google Maps directions CTA, attributed `4.9★ (84 reviews)` dated snapshot, and on-demand `<WorkshopMapEmbed tone="auto" />`.
- **Interactive WhatsApp Enquiry Form (`ContactEnquiryForm.tsx`):**
  - Replaces legacy `<EnquiryBuilder>` inside `<ContactEnquirySlot />` seamlessly while reading `?device=` query params (`laptop`, `desktop`, `custom-pc`, `mobile`, `tablet`).
  - Uses semantic `FormPrimitives` (`SelectInput`, `TextInput`, `TextArea`), roving-tabindex category selector (`triage-tab-*`), symptom quick chips (`triage-chip-*`), optional callback/name fields, Primary/Secondary line selector buttons, accessible validation focus management (`enquiry-validation-error`), live message preview, and clear disclosure that messages open directly in WhatsApp with zero server upload or fake appointment booking.
