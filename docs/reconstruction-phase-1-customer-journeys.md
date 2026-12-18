# Phase 1 — Customer Journeys & Conversion Flows

> **Reconstruction Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 1 — Customer Journey & Friction-Reduction Architecture

---

## 1. Design Rule: Design for People, Not Hardware Engineers

Most visitors are not inspecting PCB traces—they have a broken laptop before an office call, a lagging family computer, or a child's cracked tablet. Every journey below focuses on getting the visitor from **worry → clarity → contact** in **under 30 seconds**.

---

## 2. Primary Visitor Journeys (All 8 Required Personas)

### Journey 1: Laptop Won't Turn On / Liquid Spill *(High-Stress Urgent)*
- **Entry Point:** Google Search / Maps → `/` or `/services/laptop-repair`.
- **Visitor Need:** Immediate human reassurance, shop open status (`10 AM–9 PM`), safety guidance (do not keep plugging charger in after a spill), and phone/WhatsApp right away.
- **Recommended Path:** Arrives on Hero (`#hero`) → sees live `Open Now` indicator + `WhatsApp Us` + primary number immediately above fold → taps `WhatsApp Us` or calls `+91 97898 60286` directly (or taps `Quick Enquiry` → `Laptop` → `No power / spill` → sends WhatsApp message).
- **Friction Removed:** No multi-screen 3D gate blocking the top CTA; plain safety note available without hunting.

### Journey 2: Slow Laptop *(Upgrade Seeker)*
- **Entry Point:** `/` or `/services/laptop-repair`.
- **Visitor Need:** Needs to know whether upgrading SSD storage or RAM solves lag without buying a new laptop.
- **Recommended Path:** Hero (`"Your technology. Our precision."`) → Services Section (`Laptop Repair` highlights *"SSD & RAM upgrades"* clearly) OR interactive **Precision Reveal** (*Storage & Memory* plain explanation: *"Upgrade storage or memory for faster startup & multitasking"*) → 1 click to pre-fill WhatsApp enquiry (*"Slow laptop — SSD / RAM upgrade"*).
- **Friction Removed:** Plain-language explanations replacing technical acronyms (`M.2 NVMe SO-DIMM` kept purely optional/secondary).

### Journey 3: Broken or Flickering Screen *(Visual Hardware Damage)*
- **Entry Point:** `/` or `/services/laptop-repair` / `/services/mobile-repair`.
- **Visitor Need:** Wants confirmation that screen replacements are handled across their laptop/phone brand and how to send a photo or model label quickly.
- **Recommended Path:** Services Card (`Laptop Repair` / `Mobile Repair`) → clicks `WhatsApp Us` (or Enquiry `Cracked / flickering display`, optionally enters brand e.g. `HP Pavilion`) → opens WhatsApp where they can attach a quick photo of the screen cleanly.
- **Friction Removed:** Prompt encourages sharing model name on WhatsApp so workshop confirms next steps efficiently.

### Journey 4: Desktop Repair (`No Display / Power / Cooling`)
- **Entry Point:** `/` or `/services/desktop-repair`.
- **Visitor Need:** Desktop towers are heavy to carry; visitors want to confirm via WhatsApp or call before bringing their tower across Pallavaram/Chromepet.
- **Recommended Path:** `/` Bento `Desktop Repair` → `/services/desktop-repair` (scans ATX power, GPU/RAM, cooling scope) → clicks `WhatsApp About Desktop` or `Call +91 97898 60286`.
- **Friction Removed:** Secondary route mirrors `/contact?device=desktop` prefill if they want structured notes.

### Journey 5: Upgrading an Existing Computer (`Laptop or Desktop`)
- **Entry Point:** `/` (`How It Works` / `Enquiry`) or `/services/*`.
- **Visitor Need:** Wants to explain current usage (slow boot, gaming lag, thermal throttling) cleanly without guessing exact part numbers.
- **Recommended Path:** Section 04 Quick Enquiry (`Laptop` or `Desktop` → `SSD / RAM upgrade` / `Thermal maintenance`) → adds optional laptop/PC model → copies or sends formatted message on WhatsApp.
- **Friction Removed:** Clearly communicates *"We inspect your device first and confirm options with you before any work starts"*—zero surprise billing fear.

### Journey 6: Custom PC Build Enthusiast / Creator / Office Buyer
- **Entry Point:** `/` → `/services/custom-pc-builds` or Quick Enquiry (`Custom PC`).
- **Visitor Need:** Wants confidence BLS builds systems around real apps/games and budget rather than pushing generic off-the-shelf boxes.
- **Recommended Path:** Hero or Services `Custom PC Builds` → `/services/custom-pc-builds` interactive `CustomPcConfigurator` (`Workload` + `Display Target` + `Chassis / Cooling` + `Budget Note` + `Primary Apps`) → 1-click formatted WhatsApp build brief.
- **Friction Removed:** Clear note stating bespoke builds are consulted cleanly around user budget (zero fake pre-priced tier traps).

### Journey 7: Mobile or Tablet Repair Visitor
- **Entry Point:** Local search → `/services/mobile-repair`, `/services/tablet-repair`, or `/`.
- **Visitor Need:** Fast verification that all smartphone and tablet brands (`Apple, Samsung, OnePlus, iPad`, etc.) are supported at Old Pallavaram.
- **Recommended Path:** Services Card (`Mobile Repair` / `Tablet Repair`) → taps category (`Display or touch issue`, `Battery or charging fault`) → sends WhatsApp or gets Google Maps directions directly.
- **Friction Removed:** Unified touch buttons make phone contact immediate from mobile devices.

### Journey 8: Walk-In Finding Physical Workshop Location
- **Entry Point:** Google Search / Returning Visitor → `/` (`#visit`) or `/contact`.
- **Visitor Need:** Street address (`Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram`), Plus Code (`X54C+4G`), current open hours, storefront photo for landmark recognition, and 1-tap directions.
- **Recommended Path:** Sticky `Directions` button on mobile footer OR Section 06 `Trust & Location` (`Open Google Maps`, `Load Workshop Map`, `Copy Address`, `Copy Number`).
- **Friction Removed:** Interactive map loads only on click (fast page speed), while external `Open Google Maps` launches immediately.

---

## 3. Simplified Client-Side Enquiry Flow Specification

Replaces clunky multi-step forms with a single clean interactive panel (`Section 04` on `/` & `/contact`):

```text
[1. Device]   ( Laptop | Desktop | Custom PC | Mobile | Tablet )
      │
[2. Issue]    ( Plain-English clickable chips specific to chosen device )
      │
[3. Optional] ( Brand/Model + Short Note + Choose Line: +91 97898 60286 / +91 84281 86305 )
      │
[4. Review]   ( Clean formatted WhatsApp preview card — bolded clearly, zero raw markdown asterisks shown )
      │
[5. Action]   ( Primary: "Open in WhatsApp" | Secondary: "Copy Summary" | Direct "Call Now" )
```

### Privacy & Honesty Contract
- All formatting executes strictly **inside the user's browser** (`formatWhatsAppSummary` → `https://wa.me/<digits>?text=...`).
- Zero background server submission, database storage, or fake ticket IDs.
- Concise helper line explicitly states: *"Your message opens directly in WhatsApp—no account or form submission needed."*
- Empty submit attempts validate clearly (`role="alert"`, keyboard focus moves to missing step) without jarring page jumps.

---

## 4. Mobile Customer Journey Optimizations (`320px–430px`)

1. **Compact Vertical Budget Target:** Trim `/` mobile scroll from the current `~14,416 px` down toward `~5,200–6,500 px` (cutting redundant middle interactive blocks so every section feels scannable on a commute).
2. **Above-the-Fold Triple Action:** User sees Logo + Call button in sticky `64 px` header, Hero headline + `WhatsApp Us` + `Open Now` hours in main viewport, and sticky `Call | WhatsApp | Directions` bar fixed at bottom.
3. **Ergonomic Tap Standards:** Every button, device pill, issue chip, map toggle, and inline phone/location action preserves `>= 44×44 px` clickable target height (`min-h-[44px]`), fixing the `16 px` metadata text-link and `40 px` tab height friction observed on live production.
