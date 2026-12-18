# Phase 2 — Complete Website Wireframe Specification (All 9 Routes)

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Reference Viewports:** Desktop `1440 × 900` · Tablet `768 – 1024 px` · Mobile `390 × 844` (plus safe scaling down to `320px`)

---

## 1. Global Header & Mobile Navigation Transformation Rules

- **Desktop (`>=1024px`, `72px` height):** `[BLS Horizontal Logo]` — `[Home · Services · About · How It Works · Contact]` — `[Theme Toggle 44x44] [WhatsApp Us] [Visit / Contact]`
- **Tablet (`768px–1023px`, `72px` height):** `[BLS Compact/Horizontal Logo]` — `[Home · Services · About · Contact]` (`16px` gap, `#how-it-works` omitted or kept only if no wrap occurs cleanly) — `[Theme Toggle] [WhatsApp] [Contact]` *(all button labels stay visible cleanly; never strip to bare icon at `942px`)*.
- **Mobile (`320px–767px`, `64px` height):** `[BLS Mark]` — `[Theme Toggle 44x44] [Call 44x44] [Menu 44x44]` + Fixed Bottom Utility Bar `[Call] [WhatsApp] [Directions]` (`64px` height).
- **Mobile Drawer (`#mobile-nav-drawer`):** Full-width vertical navigation stack -> clean 1-col list of 5 service routes (`min-h-[44px]` full-width rows, zero orphaned 5th card in 2-col grid) -> side-by-side `WhatsApp` & `Call Now`.

---

## 2. Route 1: Homepage `/` (7 Focused Sections, Compact `~5,500–6,500px` Mobile Budget)

### Desktop (`1440×900`) Structural Cadence
```text
[ STICKY HEADER: Alabaster Frosted #F5F3EE / Dark #101827 ]
───────────────────────────────────────────────────────────────────────────────
SECTION 01 · HERO (#hero · Light #F5F3EE)
┌─────────────────────────────────┬───────────────────────────────────────────┐
│ Pill: Old Pallavaram · Open Now │                                           │
│ H1: Your technology.            │    SIGNATURE HERO VISUAL                  │
│     Our precision.              │    Studio-lit brushed aluminum laptop     │
│ Sub: Professional device repair,│    on seamless Light/Dark shadow pedestal │
│      upgrades & care — all      │    with subtle internal hardware cue      │
│      under one roof.            │                                           │
│ [WhatsApp Us] [Explore Services]│    Footer note: "Scroll down to explore   │
│ +91 97898 60286 · 4.9★ (84)     │                  5 inside areas ↓"        │
└─────────────────────────────────┴───────────────────────────────────────────┘
───────────────────────────────────────────────────────────────────────────────
SECTION 02 · FIVE SERVICES (#services · White #FFFFFF)
Header: "What we repair & build." + [All Services ->]
┌────────────────────────────┬───────────────────┬───────────────────┐
│ 01 Laptop Repair (4 cols)  │ 02 Desktop Repair │ 03 Custom PC      │
│ Chip-level board, screens, │ Diagnostics, PSU, │ Tailored gaming,  │
│ battery, SSD/RAM upgrades  │ GPU/RAM & cooling │ editing & coding  │
└────────────────────────────┴───────────────────┴───────────────────┘
┌─────────────────────────────────────┬──────────────────────────────────────┐
│ 04 Mobile Repair (6 cols)           │ 05 Tablet Repair (6 cols)            │
│ All smartphone brands, screens/port │ iPad & Android screens, battery/port │
└─────────────────────────────────────┴──────────────────────────────────────┘
───────────────────────────────────────────────────────────────────────────────
SECTION 03 · WHY CHOOSE BLS (#why-bls · Light #F5F3EE)
┌─────────────────────────────────┬───────────────────────────────────────────┐
│ H2: Technology deserves         │ [All Brands]         [Chip-Level & Parts] │
│     a second life.              │ Five platforms.      Board repair to fast │
│ Short 2-line local promise copy │ [Approval First]     [Open 7 Days]        │
│ -> [About BLS Studio]           │ Quote before work.   Old Pallavaram shop  │
└─────────────────────────────────┴───────────────────────────────────────────┘
───────────────────────────────────────────────────────────────────────────────
SECTION 04 · HOW IT WORKS + QUICK ENQUIRY (#how-it-works / #enquire · White #FFFFFF)
┌────────────────────────────┬────────────────────────────────────────────────┐
│ H2: Simple repair steps.   │ QUICK WHATSAPP ENQUIRY CARD                    │
│ (1) Tell us your problem   │ [Laptop][Desktop][Custom PC][Mobile][Tablet]   │
│ (2) Get your device checked│ Issue chips (scrollable wrap >=44px)           │
│ (3) Approve & repair       │ Brand/Model + Short Note + Line toggle         │
│ Neutral check-in policy    │ Rich Preview -> [Open in WhatsApp] [Copy] [Call│
└────────────────────────────┴────────────────────────────────────────────────┘
───────────────────────────────────────────────────────────────────────────────
SECTION 05 · SIGNATURE REVEAL + WORKSHOP (#precision-reveal · Obsidian Frame #101827)
┌─────────────────────────────────────────┬───────────────────────────────────┐
│ [Closed / View Inside Toggle]           │ PLAIN-ENGLISH PART PANEL          │
│ Interactive 3D Studio Canvas (16:10)    │ 5 Zones: Screen, Keyboard, Cooling│
│ Only lazy Canvas on entire site         │ Motherboard, Battery/RAM/Storage  │
│ (Rendered cleanly with demand loop)     │ Plain explanation + [Ask WhatsApp]│
└─────────────────────────────────────────┴───────────────────────────────────┘
Workshop Photos Row (3 columns · 4:3 cards · "Real photos from our Chennai workshop")
───────────────────────────────────────────────────────────────────────────────
SECTION 06 · TRUST, LOCATION & QUICK FAQ (#visit / #faq · Light #F5F3EE)
┌──────────────────────────────────┬──────────────────────────────────────────┐
│ Plot No. 78, Pallava Garden      │ 4.9 / 5 (84) Snapshot Card (2026-12-13)  │
│ Mon–Sat 10 AM–9 PM | Sun 10:30   │ [On-Demand Interactive Google Map Card]  │
│ Primary & Secondary Phone+WA     │ [Open Google Maps] [Copy Address]        │
└──────────────────────────────────┴──────────────────────────────────────────┘
Quick Answers FAQ (Centered clean accordion · 5 questions)
───────────────────────────────────────────────────────────────────────────────
SECTION 07 · FINAL CTA (#FFFFFF) + CLEAN DARK FOOTER (#182235)
```

### Tablet (`768×1024`) & Mobile (`390×844`) Recomposition
- **Tablet (`768px`):** Hero stacks 6/6 or full-width copy above `16:10` visual; Section 02 uses crisp `2-column` Bento (`Laptop` full width + 2×2 below); Section 04 stacks Steps cleanly above Enquiry Card; Section 05 stacks 3D Reveal above 5-tab Inspector (`max 3 rows`); Workshop grid `2-col` or `3-col` clean strip.
- **Mobile (`390×844`):** Above-the-fold priority: `BLS` Logo + Hero `<h1>` + `WhatsApp Us` (`48px` full width) + `Explore Services` + `+91 97898 60286` (`44px` tap pill) all sit in first screen cleanly; Studio preview sits compactly right underneath (`aspect-[4/3]`). Middle sections flow single-column with zero nested borders and generous vertical breathing room.

---

## 3. Route 2: Services Directory (`/services`)

*(Differentiated discovery hub rather than 5 stacked identical cards.)*
1. **Light Studio Hero:** Breadcrumb (`Home > Services`) -> H1 `"Repairs, upgrades & custom PC builds."` -> Quick Jump Bar (`Laptop`, `Desktop`, `Custom PC`, `Mobile`, `Tablet`).
2. **Urgent Issue Quick Matcher Strip (`#F5F3EE` recessed helper):** Simple `"What are you noticing?"` pills (*Won't turn on*, *Very slow*, *Broken screen*, *Need a new Custom PC*, *Phone battery/screen*) jumping to right card/service route.
3. **Structured Asymmetric Catalog Grid:**
   - Featured **Laptop Repair** block (`2-col` grouped faults + laptop workshop photo + `Laptop Guide ->`).
   - Paired **Desktop** + contrasting **Custom PC Studio** row (`2 cols` side-by-side).
   - Paired **Mobile** + **Tablet** row (`2 cols` side-by-side).
4. **Decision Help Banner:** `"Not sure what's wrong?"` -> Direct `WhatsApp Workshop` + `Call +91 97898 60286`.

---

## 4. Route 3: Laptop Repair (`/services/laptop-repair`)

1. **Dark-Accented or Crisp Alabaster Hero (`2-col` 7/5 split):** Breadcrumb -> H1 `"Laptop repair & performance upgrades."` -> Primary `WhatsApp About Laptop` + `Call Workshop` -> macro photo `motherboard-heatpipe-bench.jpg` (`4:3` clean crop) beside intro.
2. **4-Domain Service Grid (Grouped clearly for ordinary users):**
   - *Power & Liquid Spill Recovery* (Won't turn on, motherboard repair, spills)
   - *Screen, Keyboard & Hinges* (Display glass, backlight, broken hinge, keys)
   - *Overheating & Fan Noise* (Thermal repaste, dust clearing)
   - *Slow Laptop & Data Recovery* (SSD/RAM upgrades, file recovery)
3. **Interactive Safe Care Strip (Moved off homepage onto `/services/laptop-repair`!):** Tabbed *"What to do before bringing it in"* checklist (*Liquid Spill*, *Won't Power On*, *Overheating*) so homepage stays ultra-clean while laptop owners get genuinely helpful care tips.
4. **Interactive Precision Reveal Bridge:** Compact banner inviting curious visitors to explore parts on `/#precision-reveal` + Laptop FAQs + Cross-links to Desktop / Custom PC.

---

## 5. Route 4: Desktop Repair (`/services/desktop-repair`)

*(Distinct layout tailored to desktop towers & iMac systems — NOT cloned from Laptop page.)*
1. **Crisp Editorial Split Hero:** H1 `"Desktop computer diagnostics, repairs & upgrades."` + Primary WhatsApp + Quick Enquiry link alongside `imac-disassembly-bench.jpg`.
2. **Tower Checklist Two-Column Flow:** Left: *"Common Faults We Check"* (No display / won't boot, PSU/motherboard power fault, thermal throttling). Right: *"System Upgrades & Care"* (NVMe SSD migration, DDR RAM upgrade, graphics card matching, fan/paste cleaning).
3. **"Before You Bring a Heavy Tower" Consultation Card:** Plain practical tip inviting users to share symptoms/photos on WhatsApp first to confirm check-in options cleanly.
4. **Custom PC Crossover Prompt & Contact Block:** Links to `/services/custom-pc-builds` or `/contact?device=desktop`.

---

## 6. Route 5: Custom PC Builds (`/services/custom-pc-builds`)

*(Bespoke consultation studio layout rather than repair-checklist layout.)*
1. **Studio Hero (`Dark Navy / Alabaster contrast split`):** H1 `"Custom PCs built around your work, games & budget."` -> `Start Build Brief ↓` + `WhatsApp Us`.
2. **4 Use-Case Archetypes (Horizontal visual cards):** *Gaming Rigs*, *Video Editing & 3D*, *Coding & Local AI*, *Quiet Office / Multi-Monitor* (zero invented price tags).
3. **Interactive `CustomPcConfigurator` Centerpiece:** Single clean card letting customer select Workload + Target Resolution/Monitor + Airflow/Noise Preference + Optional Budget/Apps Note -> Live formatted WhatsApp build brief + Copy / Send.
4. **Transparent Consultation Promise Banner:** Explains clearly that exact parts list & pricing options are shared cleanly for approval before assembly starts.

---

## 7. Route 6: Mobile Repair (`/services/mobile-repair`)

1. **Crisp Light Hero (`6/6` balanced):** H1 `"All-brand smartphone screen, battery & charging repair."` + WhatsApp + Directions CTAs alongside verified `mobile-foldable-repair.jpg` (framed cleanly in wide `16:9` / `2:1` card matching its native `1200×542` dimensions!).
2. **3-Card Compact Issue Guide:** *Screen & Touch Glass*, *Battery & Charging Port*, *Foldable Hinge & Hardware Care*.
3. **Practical Pre-Visit Tips Row:** Backup reminder (where screen still works), bring phone + charger cable if charging fault, WhatsApp model name first.

---

## 8. Route 7: Tablet Repair (`/services/tablet-repair`)

1. **Clean Centered Hero (`single centered editorial column <= 680px` + vector tablet schematic underneath — totally distinct rhythm!):** H1 `"Tablet screen, charging & battery care for all brands."` + Apple iPad, Android & Windows slates supported + `WhatsApp Tablet Issue` + `Call Now`.
2. **3-Step Horizontal Check-In Strip:** Share tablet brand/model -> Drop in at Pallava Garden -> Approve check-in options before repair.
3. **Compact Tablet Care & Backup Note + Related Service Links (`Laptop` / `Mobile`).**

---

## 9. Route 8: About BLS (`/about`)

1. **Story Hero:** Eyebrow `BLS — THE MODERN PRECISION STUDIO` -> H1 `"Technology deserves a second life."` -> Clean 2-paragraph factual story about serving Old Pallavaram across all 5 categories.
2. **Asymmetric Fact Panel (`Why Customers Trust BLS`, zero repeated 3-icon card grid):**
   - Left (`7 cols`): Narrative *Care Over Replacement* + transparent check-in confirmation standard.
   - Right (`5 cols`): Verified Studio Card (`BlsLogo`, Plot No. 78 Old Pallavaram address, Mon–Sun hours, Primary & Secondary numbers, `4.9 / 5 (84)` dated Google Maps snapshot).
3. **Workshop Photo Gallery (`4-up` grid showing hardware benches cleanly)** + Google Maps Directions strip.

---

## 10. Route 9: Contact & Location (`/contact`)

1. **Compact Header Bar:** Breadcrumb -> H1 `"Call, WhatsApp, or visit BLS Laptop Service."` -> Live IST `Open Now / Closed` badge.
2. **Desktop 12-Col Two-Column Workspace (`5 cols` Left / `7 cols` Right):**
   - **Left:** Dual Contact Cards (Primary `+91 97898 60286` & Secondary `+91 84281 86305`, both Voice + WhatsApp), Pallava Garden Address + `Copy Address` + `X54C+4G`, Mon–Sun Hours, `4.9★ (84)` snapshot, and **On-Demand Interactive Map** card.
   - **Right:** Streamlined **WhatsApp Enquiry Builder** (`?device=` query param supported cleanly) with clear browser-only privacy notice.
3. **Mobile (`390×844`):** Direct Call & WhatsApp buttons appear first (above enquiry builder), followed cleanly by Interactive Enquiry Builder, Address/Map card, and surrounding Chennai areas list.
