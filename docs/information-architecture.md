# BLS Laptop Service — Information Architecture & User Journeys

> **Phase:** 2 — Website Information Architecture & Conversion Flow  
> **Structure:** Focused Single-Page Experience (`/`)  
> **Project:** `d:\My Project\bls-laptop-service`

---

## 1. Single-Page Sitemap & Anchor Map

Keeping BLS Laptop Service as a **single cohesive route (`/`)** eliminates multi-page navigation drop-off for urgent local customers while letting the 3D laptop narrative transition smoothly into multi-device triage and local conversion. *(No additional routes are created in v1; all section anchors use `scroll-margin-top: 88px`.)*

| Order | Anchor / Landmark | Section Name | Surface Polarity | Primary Conversion Role |
|---|---|---|---|---|
| 1 | `<header>` | **Top Navigation** | Dark Translucent | Brand recognition + jump links + instant WhatsApp CTA |
| 2 | `#hero` | **Cinematic Hero: The Precision Bench** | Dark `#060911` | Immediate multi-device positioning + above-fold Call/WhatsApp/Explore CTAs |
| 3 | `#trust` | **Verified Local Trust** | Light `#F4F6FA` | Old Pallavaram credibility (`4.9★ · 84 reviews` snapshot, hours, all brands) |
| 4 | `#anatomy` | **Interactive Laptop Anatomy ("Inside Your Machine")** | Dark `#060911` | Interactive 3D hardware education & fault-to-service clarity |
| 5 | `#triage` | **Multi-Device Triage** | Dark `#0D1320` | 5-category selector (`Laptop`, `Desktop`, `Custom PC Build`, `Mobile`, `Tablet`) feeding live summary |
| 6 | `#services` | **Confirmed Services** | Light `#F4F6FA` | Scannable catalogue across Laptop, Desktop, Custom PCs, Mobile & Tablet |
| 7 | `#process` | **Standard Repair Process** | Light `#FFFFFF` | Transparent 4-step workflow & editable standard terms |
| 8 | `#visit` | **Contact & Enquiry Hub** | Dark `#060911` | Client-side enquiry summary, WhatsApp Business (`+91 97898 60286` / `+91 84281 86305`), Click-to-Call, Maps |
| 9 | `<footer>` | **Footer** | Dark `#060911` | Refined BLS + 4-device emblem, quick links, local Chennai service areas |
| — | Fixed Bottom (`<768px`) | **Mobile Action Bar** | Dark `#060911` | Sticky thumb-friendly `Call` · `WhatsApp` · `Directions` |

---

## 2. Section-by-Section Content Hierarchy

### Section 1 — Navigation
- **Left:** Reimagined horizontal `<BlsLogo />` (`BLS Laptop Service`, clickable to `#hero`).
- **Center (Desktop/Tablet `>=768px`):** 4 clean anchor links: `Anatomy` (`#anatomy`), `Services` (`#services`), `Custom PCs` (`#triage`), `Visit` (`#visit`).
- **Right:** Single primary button (`WhatsApp` -> `#visit` or direct `wa.me/919789860286` + compact `Call` icon link on mobile).
- **Mobile (`<768px`):** Compact `<BlsLogo variant="compact" />` left + concise `Menu` drawer button and direct `Call` link right (`height: 64px`).

### Section 2 — Cinematic Hero: The Precision Bench (`#hero`)
- **Left Column (Copy & Immediate Conversion):**
  - Location tag: `Old Pallavaram, Chennai · Plot No. 78, Pallava Garden`
  - `<h1>`: `Precision Hardware Repair & Custom PCs.`
  - 1-sentence description: `Chip-level laptop and desktop repairs, custom PC builds tailored to your workload, and all-brand mobile and tablet service in Old Pallavaram.`
  - **Primary CTA:** `WhatsApp +91 97898 60286` (opens pre-filled general WhatsApp chat)
  - **Secondary CTA:** `Explore Hardware` (smooth-scrolls to `#anatomy`) + inline `Call Now` link (`tel:+919789860286`).
- **Right Column (3D Bench):** Procedural Three.js laptop rendered cleanly on `#060911` studio stage (never obscuring headline or CTAs at `1280×800` or `390×844`).

### Section 3 — Verified Local Trust (`#trust`)
- **4-Column Factual Trust Bar (Zero Invented Metrics):**
  1. **Location:** `Old Pallavaram, Chennai` — `Plot No. 78, 3rd Main Rd, Pallava Garden`
  2. **Google Maps Snapshot:** `4.9 ★ · 84 Reviews` — *Snapshot recorded during Phase 1 Google Maps audit (editable in business config)*
  3. **Open 7 Days:** `Mon–Sat 10:00 AM–9:00 PM` · `Sun 10:30 AM–9:00 PM`
  4. **All Brands Covered:** `Laptops · Desktops · Mobiles · Tablets · Custom PCs`

### Section 4 — Interactive Laptop Anatomy: "Inside Your Machine" (`#anatomy`)
- **Header:** `Inside Your Machine` + concise instruction (`Select any hardware module to inspect common faults and repair coverage.`).
- **Interactive 3D Stage + 8 Selectable Modules:**
  1. `Display Panel` (screen replacement, flicker, cracked LCD/LED)
  2. `Keyboard & Input Deck` (key replacement, stuck keys, trackpad issues)
  3. `Battery Pack` (rapid drain, swelling, battery replacement)
  4. `Thermal Fan & Copper Heatpipe` (overheating, loud fan, thermal repaste & cooling)
  5. `Motherboard` (chip-level motherboard diagnostics & component repair, no-power faults)
  6. `SSD & Storage` (NVMe/SATA SSD upgrades, data recovery)
  7. `RAM (Memory)` (DDR4/DDR5 RAM upgrades & memory fault checks)
  8. `Hinge Assembly` (loose/broken hinges & chassis alignment)
- **Information Panel:** Displays module title, symptoms addressed, confirmed BLS service scope, and an *"Add to Enquiry / Ask on WhatsApp"* button that sets the triage module directly.

### Section 5 — Multi-Device Triage (`#triage`)
- **Interactive Category Switcher (5 Tabs):**
  - `Laptop` | `Desktop` | `Custom PC Build` | `Mobile` | `Tablet`
- **Dynamic Triage Options per Category:**
  - *Laptop / Desktop:* Brand selector + common issues (No Power / Motherboard, Screen / Display, Thermal / Overheating, Keyboard / Battery, SSD / RAM Upgrade, Liquid Damage, Data Recovery, Hinges).
  - *Custom PC Build:* Intended workload (Gaming, Editing / 3D, Office / Coding, Trading / Multi-Monitor), rough target tier note (open text—never fake pre-priced builds), preferred specs/notes.
  - *Mobile / Tablet:* Brand + symptom (Screen / Touch, Battery / Charging, Software / Diagnostics, General Service).
- **Live Sync:** Selecting options populates the **Client-Side Enquiry Summary** immediately and provides a one-click jump or direct WhatsApp Business launch.

### Section 6 — Confirmed Services (`#services`)
Clean 4-group bento layout strictly aligned to owner-confirmed capabilities:
1. **Laptop Services (All Brands):** Chip-level motherboard repair, screen & display replacement, keyboard replacement, battery replacement, thermal repaste & cooling, SSD & RAM upgrades, hinge & chassis repair, liquid damage recovery, data recovery, general hardware & software troubleshooting.
2. **Desktop Services (All Brands):** Full diagnostics, motherboard & component repair, storage/memory/GPU upgrades, thermal maintenance, power & display troubleshooting.
3. **Custom PC Builds:** Custom desktop PC configuration tailored to workload, performance, and budget requirements.
4. **Mobile & Tablet Services (All Brands):** All-brand mobile repair, all-brand tablet repair, general service & repair solutions.

### Section 7 — Standard Repair Process (`#process`)
Transparent 4-step workflow *(using clear neutral wording editable via `src/data/business.ts`; no unconfirmed free-diagnosis promises, turnaround SLAs, or warranty durations)*:
1. **01 · Check-in:** Bring your device to Plot No. 78, Old Pallavaram or share symptoms on WhatsApp (`+91 97898 60286`).
2. **02 · Diagnostic Quote:** Technical inspection identifies the fault and communicates options and estimated cost for your approval before work begins.
3. **03 · Precision Repair / Build:** Approved component replacement, chip-level repair, or custom PC assembly using proper workshop tooling.
4. **04 · Verification:** Functional checks on key hardware subsystems before device handover.

### Section 8 — Contact & Enquiry Hub (`#visit`)
- **Left Column — Client-Side Enquiry Summary Builder:**
  - Displays selected Device Category, Brand, Symptom / Custom PC Requirement, Optional Customer Name, Optional Callback/Visit Note.
  - Contact target selector: **Primary (`+91 97898 60286` — Voice & WhatsApp Business)** or **Secondary (`+91 84281 86305` — Voice & WhatsApp)**.
  - Live formatted summary preview + `Send on WhatsApp` (`wa.me/...`) + `Copy Summary` (with `aria-live="polite"` feedback).
- **Right Column — Workshop Visit & Direct Call Card:**
  - Primary Call: `+91 97898 60286` (`tel:+919789860286`)
  - Secondary Call: `+91 84281 86305` (`tel:+918428186305`)
  - Full Address: `Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu 600117` + `Copy Address` button
  - Plus Code: `X54C+4G Tambaram, Tamil Nadu`
  - Hours: `Mon–Sat: 10:00 AM – 9:00 PM` · `Sun: 10:30 AM – 9:00 PM`
  - Primary Directions CTA: `Open in Google Maps` (exact verified place URL).

### Section 9 — Footer
- Reimagined `BLS` geometric wordmark + 4-device wireframe emblem (`#F2C924` on `#060911`).
- Quick section anchors (`#anatomy`, `#triage`, `#services`, `#process`, `#visit`).
- Direct numbers (`+91 97898 60286`, `+91 84281 86305`) & Pallava Garden address.
- Surrounding Chennai areas served note (Old Pallavaram, Pallavaram, Tirusulam, Chromepet, Kovilambakkam, Madipakkam, Nanganallur, Pammal, Tambaram).

---

## 3. User Journeys & Conversion Flows

### Journey A — Urgent Laptop Repair
- **Entry Point:** Direct Google Search / Google Maps link / mobile landing on `#hero`.
- **Visitor Intent:** Device won't boot, screen cracked, or spilled liquid; wants immediate human response or shop directions.
- **Steps:** Lands on Hero → reads Old Pallavaram address + multi-device headline → taps `WhatsApp +91 97898 60286` or `Call` (or sticky mobile `Call` / `Directions` bar).
- **Interaction:** Zero-scroll primary action click (`tel:` or `wa.me`).
- **Expected Result:** Immediate dialer or WhatsApp Business chat opened within 5 seconds.
- **Conversion Action:** Voice call or WhatsApp message to `+91 97898 60286`.
- **Potential Friction & Mitigation:** Heavy 3D loading delaying tap response → solved by SSR Hero text/buttons above the fold and dynamically imported WebGL canvas.
- **Mobile Consideration:** Sticky bottom `Call · WhatsApp · Maps` bar always accessible once past hero.

### Journey B — Customer Unsure of the Fault
- **Entry Point:** Organic search for laptop symptoms (overheating, battery drain, hinge loose, no display).
- **Visitor Intent:** Understand what part might be failing and whether BLS handles it before calling.
- **Steps:** Scrolls to `#anatomy` (*Inside Your Machine*) → clicks/taps `Thermal Fan`, `Motherboard`, or `Display` → inspects symptom card → clicks `Add to Enquiry` → jumps to `#triage` / `#visit` → sends pre-filled WhatsApp summary.
- **Interaction:** Clickable 3D hotspots + synchronized HTML module tabs + automated summary pre-fill.
- **Expected Result:** Visitor feels informed and sends a clear fault summary instead of vague "laptop not working" text.
- **Conversion Action:** Pre-filled WhatsApp message containing specific hardware module & brand.
- **Potential Friction & Mitigation:** Hover-only tooltips failing on touch → solved by accessible explicit tab buttons and tap-to-focus cards.
- **Mobile Consideration:** Top-half 3D viewport + scrollable pill tabs below so touch gestures never fight page scroll.

### Journey C — Custom PC Customer
- **Entry Point:** Local gamer, creator, or office buyer searching for custom PC assembly near Pallavaram/Chromepet/Tambaram.
- **Visitor Intent:** Explain workload, performance targets, and budget range to get a custom build consultation.
- **Steps:** Clicks `Custom PCs` in Navbar (or reaches `#triage`) → selects `Custom PC Build` tab → picks workload (`Gaming`, `Video/3D`, `Workstation`, `Office`) + types rough budget/requirements → reviews Client-Side Enquiry Summary → clicks `Send on WhatsApp`.
- **Interaction:** Category tab switch + requirement chips + live summary preview. *(Zero invented fixed PC prices or fake build tiers shown.)*
- **Expected Result:** Structured PC build brief delivered straight to BLS WhatsApp Business (`+91 97898 60286`).
- **Conversion Action:** WhatsApp consultation message or callback request.
- **Potential Friction & Mitigation:** Confusing technical PC jargon → keep workload choices plain-language with optional custom specs input.
- **Mobile Consideration:** Stacked chips + full-width input and direct WhatsApp button.

### Journey D — Mobile or Tablet Customer
- **Entry Point:** Visitor seeing `BLS LAPTOP MOBILE SERVICE` emblem or searching phone/tablet repair in Old Pallavaram.
- **Visitor Intent:** Confirm quickly that BLS repairs smartphones and tablets of all brands—not just laptops.
- **Steps:** Sees multi-device subhead & 4-device emblem in Hero (`#hero`) / Trust strip (`#trust`) → clicks `Mobile` or `Tablet` directly in `#triage` or sees `#services` Mobile & Tablet bento card → sends WhatsApp enquiry or calls.
- **Interaction:** Direct tab selection in `#triage` without needing to step through `#anatomy`.
- **Expected Result:** Zero confusion from the "BLS Laptop Service" business title; clear confidence that all mobile & tablet brands are handled.
- **Conversion Action:** WhatsApp / Call / Walk-in Directions.
- **Potential Friction & Mitigation:** Business name says "Laptop" → mitigated by Hero 1-line copy, 4-device wireframe logo, and dedicated Mobile/Tablet tabs in `#triage` and `#services`.
- **Mobile Consideration:** High likelihood of visiting from a working secondary phone—fast mobile load and one-tap `tel:`/`wa.me` prioritized.

### Journey E — Trust-Focused Visitor
- **Entry Point:** Cautious customer comparing local Chennai repair shops before handing over an expensive laptop or motherboard.
- **Visitor Intent:** Verify BLS is a real, reachable, well-reviewed Old Pallavaram workshop with transparent practices.
- **Steps:** Inspects `#trust` (`4.9★ · 84 reviews` snapshot, hours, exact Plot No. 78 address) → reads `#services` & `#process` (`Check-in → Diagnostic Quote → Precision Repair → Verification`) → checks `#visit` (Plus Code `X54C+4G`, dual phone numbers, Google Maps link) → visits shop or calls.
- **Interaction:** Scroll reading + address copy + Google Maps external launch.
- **Expected Result:** High confidence in workshop authenticity and clear expectations before visiting.
- **Conversion Action:** Google Maps navigation or direct phone call.
- **Potential Friction & Mitigation:** Exaggerated marketing claims destroying trust → mitigated by strictly factual Maps snapshot with source attribution and honest, editable standard workflow wording.
- **Mobile Consideration:** Quick copy-address toast (`aria-live`) and native Google Maps app deep-link.
