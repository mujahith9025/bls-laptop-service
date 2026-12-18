# Phase 5 — Dedicated Service Pages Report

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Routes:** `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair`

---

## 1. Unique Layout Identity per Route

Each dedicated service page avoids identical cookie-cutter cloning and is structured around the real needs of visitors looking at that device type:

| Route | Hero Pattern | Core Differentiated Sections |
|---|---|---|
| `/services/laptop-repair` | 2-Column Editorial + `motherboard-heatpipe-bench.jpg` | 4-Bucket Symptom Matrix (Power/Spills, Display/Hinges, Speed/Cooling, Battery/Data), 10-Point Scope Grid, `/#precision-reveal` cross-link, Liquid Spill Safety Guidance (`warning-surface`), 3-Step Check-In, Laptop FAQ |
| `/services/desktop-repair` | 2-Column Editorial + Cropped `imac-disassembly-bench.jpg` | Side-by-Side Tower Diagnostics vs Thermal Cleanup & Upgrades Split, *"Save Yourself an Extra Trip"* pre-visit preparation checklist, Desktop FAQ, Cross-links to Custom PC & Laptop |
| `/services/custom-pc-builds` | 2-Column + `ServiceDiagram` (`custom-pc`) | 5 Intended-Use Archetype Cards (Everyday, Office, Creative/3D, Gaming, Engineering), 8 Plain-Language Component Considerations (`CPU`–`Case & Airflow`), Live Interactive **`CustomPcStudio`** (`#build-enquiry`, dynamic WhatsApp build brief composer), Custom PC FAQ |
| `/services/mobile-repair` | 2-Column + Scaled `mobile-foldable-repair.jpg` | 5 Mobile Fault Cards (Screens, Batteries, USB-C/Lightning Ports, Audio/Camera, Software & Hinges), Before Drop-Off Passcode/Backup Checklist, WhatsApp Availability Check Card, Mobile FAQ |
| `/services/tablet-repair` | Centered Single-Column Studio Hero | Two-Pillar Framed `ServiceDiagram` (`tablet`) Section (`Screen/Glass` + `Battery/Charging/OS`), Confirmed Tablet Capabilities Grid, Tablet FAQ |

---

## 2. Shared Inner Components (`src/components/inner/`)
- `ServicePageHeader.tsx`: Theme-adaptive header supporting 2-column visual or centered mode plus breadcrumb bar.
- `RelatedServicesGrid.tsx`: Excludes current route and cross-links sister services.
- `ServiceFaqSection.tsx`: Theme-adaptive accessible FAQ accordion block.
- `InnerFinalCTA.tsx`: Unified conversion strip linking WhatsApp, Primary Voice, and `/contact`.
- `CustomPcStudio.tsx`: Client-side interactive custom PC planning helper feeding pre-formatted `wa.me` links without fake cart/pricing state.
