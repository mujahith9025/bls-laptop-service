# Phase 2 — Customer Journey & Conversion Design (8 Core Paths)

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Primary Design Target:** Clarity-to-WhatsApp preparation within ~30 seconds without mandatory account forms or technical intimidation.

---

## Journey Map Matrix (All 8 Required Customer Types)

| # | Customer Situation | Entry Point | Key Info Customer Needs | Interaction Flow & UI Path | Primary CTA | Next Step | Mobile Experience & Friction Check |
|---|---|---|---|---|---|---|---|
| **1** | **Laptop Won't Turn On / Liquid Spill** | Google Search -> `/` or `/services/laptop-repair` | Live `Open Now` status, spill safety note (*unplug charger immediately*), fast direct contact | Sees `Open Now` & `WhatsApp Us` right inside Hero fold (`#hero`) -> picks *"Won't turn on / spill"* in Quick Enquiry or visits `/services/laptop-repair` safety strip | **WhatsApp Us** (`+91 97898 60286`) or sticky bottom **Call** | WhatsApp sends model/symptom -> customer brings laptop safely to Pallava Garden | Both sticky Call bar and Hero WhatsApp sit cleanly inside `844px` phone fold (`>=48px` height). |
| **2** | **Slow Laptop / Lagging Apps** | `/` (`#hero` or `#services`) | Whether an SSD or RAM upgrade helps instead of buying a new laptop | Reads plain card highlight (*"SSD, RAM upgrades"*) or taps **Battery, RAM & Storage** in *The Precision Reveal* -> clicks `"Ask About Upgrade"` | **Open in WhatsApp** (`Laptop -> SSD / RAM upgrade`) | Shares laptop model -> workshop confirms compatible upgrade check-in | No scrolling across 8 technical boxes; upgrade summary fills in 2 taps. |
| **3** | **Cracked or Flickering Screen** | `/` or `/services/laptop-repair` / `/services/mobile-repair` | Brand coverage confirmation + easy way to share model number & screen photo | Selects `Laptop` / `Mobile` -> `"Display or touch issue"` -> enters optional brand -> clicks `Open in WhatsApp` | **Open in WhatsApp** | Customer easily attaches quick camera photo directly inside WhatsApp chat | Prompt reminds customer to note brand printed on back/bottom cover. |
| **4** | **Desktop Computer Fault (No Display / Power)** | `/` Bento or `/services/desktop-repair` | Reassurance before hauling heavy tower (no POST, PSU, GPU, fan cleaning) | Reads `/services/desktop-repair` 2-col checklist + `"Before You Bring a Heavy Tower"` tip -> opens `/contact?device=desktop` | **WhatsApp About Desktop** | Workshop confirms best time to bring desktop tower for bench check | Desktop phone call option stays 1 tap away so heavy haul isn't wasted. |
| **5** | **Computer Upgrade Guidance** | `/` `#how-it-works` or Service Pages | Simple reassurance that inspection & options are confirmed before work | Reads 3 plain steps -> selects `Laptop` or `Desktop` -> `SSD / RAM / GPU upgrade` -> writes quick usage note | **Open in WhatsApp** | Confirms check-in & upgrade goal transparently | Neutral policy sentence prevents hidden-cost anxiety. |
| **6** | **Custom PC Build Enquiry** | `/` Bento or `/services/custom-pc-builds` | Workload balance, budget respect (zero rigid package lock-in) | Uses `/services/custom-pc-builds` `CustomPcConfigurator` (Workload + Display + Airflow + Budget Note) -> live brief preview | **Send Custom Build Brief** | Workshop prepares tailored balanced parts consultation | Mobile accordion/stack keeps all 3 selector rows `>=44px` tap-friendly cleanly. |
| **7** | **Mobile or Tablet Repair** | Local search -> `/services/mobile-repair` / `/services/tablet-repair` | All smartphone & tablet brands covered cleanly | Confirms screen/battery/charging coverage + sees `mobile-foldable-repair.jpg` -> taps `WhatsApp About Mobile` or `Directions` | **WhatsApp Phone / Tablet** | Shares phone/tablet model & drops into workshop | Sticky bottom `Call / WhatsApp / Directions` bar works instantly across mobile search traffic. |
| **8** | **Walk-In Looking for Workshop Address** | Google Maps / `/` `#visit` / `/contact` | Exact Plot No. 78 address, Plus Code `X54C+4G`, open hours today, map pin | Uses sticky **Directions** button immediately OR scrolls to `#visit` -> `Copy Address`, `Open Google Maps`, optional `Load Workshop Map` | **Open Google Maps** | Turn-by-turn navigation straight to Pallava Garden entrance | Map iframe stays unloaded until tapped so cellular data isn't wasted. |

---

## WhatsApp Conversion Quality Rules
1. **Rich Bold UI Preview, Plain WhatsApp Output:** Inside the web preview box, render bold labels visually (`<strong>Device:</strong> Laptop`) rather than exposing ugly literal `*Device:*` markdown asterisks on screen, while keeping encoded `*...*` formatting cleanly inside `https://wa.me/...` where needed.
2. **Equal Dual-Channel Support:** Both `+91 97898 60286` (Primary) and `+91 84281 86305` (Secondary) support Voice calls and WhatsApp Business identically on `/contact` and `/` Location.
3. **Browser-Only Privacy Transparency:** Explicitly tell users messages open directly in WhatsApp with zero database submission or lead resale.
