# BLS Laptop Service — Business Content & Data Schema Specification

> **Phase:** 2 — Centralized Truth Schema (`src/data/business.ts` Blueprint)  
> **Note:** Do **not** create `src/data/business.ts` in Phase 2; this specification defines the exact TypeScript interfaces and confirmed data values for Phase 3/4.  
> **Project:** `d:\My Project\bls-laptop-service`

---

## 1. Content Integrity & Single-Source-of-Truth Rules

1. **Zero Hardcoded Business Info in Components:** Phone numbers, hours, street address, service items, and workflow wording must be imported solely from `src/data/business.ts`.
2. **Strict Non-Invention Rule:** Never fabricate years in business, certifications, awards, staff names, individual customer testimonials, fixed repair turnaround times, prices, free-diagnosis promises, or warranty periods.
3. **Snapshot Attribution:** The Google Maps rating (`4.9`) and review count (`84`) include explicit snapshot metadata (`snapshotDate: "2026-12-13"`, `source: "Google Maps listing inspection"`) so they are never misrepresented as a live API feed and can be updated cleanly.
4. **Editable Standard Terms:** Repair workflow steps and standard terms live in clearly typed, neutral fields so the owner can modify wording anytime.

---

## 2. Proposed TypeScript Schema (`src/data/business.ts`)

```typescript
export type DeviceCategoryId =
  | "laptop"
  | "desktop"
  | "custom-pc"
  | "mobile"
  | "tablet";

export type AnatomyModuleId =
  | "display"
  | "keyboard"
  | "battery"
  | "cooling"
  | "motherboard"
  | "storage"
  | "ram"
  | "hinge";

export interface ContactChannel {
  id: "primary" | "secondary";
  label: string;
  displayNumber: string;
  e164: string; // e.g. "+919789860286"
  telHref: string; // e.g. "tel:+919789860286"
  whatsappDigits: string; // e.g. "919789860286"
  supportsVoice: boolean;
  supportsWhatsAppBusiness: boolean;
  isPrimary: boolean;
}

export interface OperatingHourEntry {
  days: string;
  hours: string;
}

export interface ReviewSnapshot {
  rating: number;
  reviewCount: number;
  snapshotDate: string; // ISO date of Phase 1 Google Maps check
  sourceLabel: string;
  attributionNote: string;
}

export interface ServiceCategorySpec {
  id: DeviceCategoryId;
  title: string;
  shortLabel: string;
  summary: string;
  brandsNote: string;
  capabilities: readonly string[];
  triageSymptoms: readonly string[];
}

export interface AnatomyModuleSpec {
  id: AnatomyModuleId;
  code: string; // e.g. "MOD-01"
  name: string;
  shortLabel: string;
  cameraPreset: "overview" | "thermal" | "board" | "hinge";
  commonSymptoms: readonly string[];
  confirmedService: string;
  triageCategory: DeviceCategoryId;
}

export interface ProcessStepSpec {
  stepNumber: string; // "01" .. "04"
  title: string;
  description: string;
  editableOwnerNote?: string;
}

export interface BusinessConfig {
  identity: {
    name: string;
    mapsListedTitle: string;
    badgeSubtitle: string;
    category: string;
    tagline: string;
  };
  contacts: {
    primary: ContactChannel;
    secondary: ContactChannel;
  };
  location: {
    addressLine1: string;
    addressLine2: string;
    cityStatePostal: string;
    fullAddress: string;
    plusCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    googleMapsUrl: string;
    surroundingAreas: readonly string[];
  };
  operatingHours: readonly OperatingHourEntry[];
  reviewSnapshot: ReviewSnapshot;
  serviceCategories: readonly ServiceCategorySpec[];
  anatomyModules: readonly AnatomyModuleSpec[];
  standardProcess: {
    sectionTitle: string;
    editablePolicyDisclaimer: string;
    steps: readonly ProcessStepSpec[];
    standardTerms: readonly string[];
  };
}
```

---

## 3. Confirmed Values & Editable Defaults Blueprint

### Identity & Location
- `identity.name`: `"BLS Laptop Service"`
- `identity.mapsListedTitle`: `"BLS Laptop service"`
- `identity.badgeSubtitle`: `"LAPTOP · DESKTOP · MOBILE · CUSTOM PC"`
- `identity.category`: `"Computer repair service"`
- `location.fullAddress`: `"Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu 600117"`
- `location.plusCode`: `"X54C+4G Tambaram, Tamil Nadu"`
- `location.coordinates`: `{ lat: 12.9553337, lng: 80.1713548 }`
- `location.googleMapsUrl`: Exact verified place URL from Phase 1.
- `location.surroundingAreas`: `["Old Pallavaram", "Pallavaram", "Tirusulam", "Chromepet", "Kovilambakkam", "Madipakkam", "Nanganallur", "Pammal", "Tambaram"]`

### Contacts (`primary` & `secondary`)
- **Primary:** `displayNumber: "+91 97898 60286"`, `telHref: "tel:+919789860286"`, `whatsappDigits: "919789860286"`, `supportsVoice: true`, `supportsWhatsAppBusiness: true`, `isPrimary: true`
- **Secondary:** `displayNumber: "+91 84281 86305"`, `telHref: "tel:+918428186305"`, `whatsappDigits: "918428186305"`, `supportsVoice: true`, `supportsWhatsAppBusiness: true`, `isPrimary: false`

### Operating Hours
- `[{ days: "Monday – Saturday", hours: "10:00 AM – 9:00 PM" }, { days: "Sunday", hours: "10:30 AM – 9:00 PM" }]`

### Review Snapshot
- `rating`: `4.9`
- `reviewCount`: `84`
- `snapshotDate`: `"2026-12-13"`
- `sourceLabel`: `"Google Maps"`
- `attributionNote`: `"Rating and review count reflect the Google Maps listing snapshot from 13 Dec 2026."`

### Confirmed Service Categories
1. **`laptop` — Laptop Services (`All brands`):**
   - `capabilities`: Chip-level motherboard repair; Screen and display replacement; Keyboard replacement; Battery replacement; Thermal repaste and cooling; SSD and RAM upgrades; Hinge and chassis repair; Liquid damage recovery; Data recovery; General hardware and software troubleshooting.
2. **`desktop` — Desktop Services (`All brands`):**
   - `capabilities`: Full diagnostics; Motherboard and component repair; Storage, memory and GPU upgrades; Thermal maintenance; Power and display troubleshooting.
3. **`custom-pc` — Custom PC Builds (`Tailored configurations`):**
   - `capabilities`: Custom desktop PC configuration; Workload-based requirements; Performance-based requirements; Budget-based requirements.
4. **`mobile` — Mobile Services (`All brands`):**
   - `capabilities`: All-brand mobile phone repair and general service solutions.
5. **`tablet` — Tablet Services (`All brands`):**
   - `capabilities`: All-brand tablet repair and general service solutions.

### Editable Standard Process & Terms (`standardProcess`)
> **Owner Note:** All wording below uses neutral standard repair practices (zero unconfirmed prices, warranties, or turnaround times) and is structured for direct editing inside `src/data/business.ts`.

- **Steps:**
  1. `01 · Check-in` — *"Bring your device to our Old Pallavaram workshop or share your issue on WhatsApp before visiting."*
  2. `02 · Diagnostic Quote` — *"We inspect the hardware or build requirement and share available options and an estimate for your approval before starting work."* *(Mark in config comments for owner confirmation of any inspection fee policy.)*
  3. `03 · Precision Repair / Build` — *"Once approved, we carry out component-level repair, replacement, or custom PC assembly."*
  4. `04 · Verification` — *"Completed repairs and custom builds go through functional verification checks prior to handover."*
- **Standard Terms (Editable Array):**
  - *"Work proceeds only after customer confirmation on the diagnostic summary and quote."*
  - *"Customers are advised to back up important data prior to device submission whenever possible."*
  - *"Service terms, applicable part conditions, and inspection policies are confirmed directly at check-in and can be updated by the owner anytime."*

---

## 4. Client-Side Conversion & Enquiry Summary Spec

### Enquiry Summary Fields
| Field | Type | Required? | Validation / Behavior |
|---|---|---|---|
| **Device Category** | Radio / Tab (`Laptop`, `Desktop`, `Custom PC Build`, `Mobile`, `Tablet`) | Yes (defaults to `Laptop` or last selected in `#triage`) | Always populated |
| **Brand / Platform** | Text / quick-chip (`Dell`, `HP`, `Lenovo`, `Asus`, `Acer`, `Apple`, `MSI`, `Samsung`, `Custom / Other`) | Optional (recommended for repairs) | Max 60 chars; `Custom PC Build` swaps prompt to workload/budget notes |
| **Issue / Requirement** | Multi-select chips + optional note textarea | Yes (at least 1 symptom/requirement or custom note) | Inline friendly prompt if empty when clicking Send |
| **Customer Name** | Text input | Optional | Max 60 chars; `autocomplete="name"` |
| **Visit / Callback Note** | Text input / radio (`Walk-in visit`, `Request callback`, `WhatsApp quote`) | Optional | Defaults to `WhatsApp enquiry` |
| **Target Contact** | Toggle (`Primary +91 97898 60286` default \| `Secondary +91 84281 86305`) | Yes | Controls `wa.me/<digits>` target |

### WhatsApp Message Template & URL Encoding
```text
Hello BLS Laptop Service,
Device: {{deviceCategoryLabel}}
Brand / Model: {{brandOrNA}}
Requirement / Issue: {{issuesAndNotes}}
Preferred Contact: {{visitOrCallbackNote}}
Name: {{customerNameOrSkipped}}
```
- Encoded safely via `encodeURIComponent(summaryText)` into `https://wa.me/${selectedChannel.whatsappDigits}?text=${encoded}`.
- **Copy Summary:** Uses `navigator.clipboard.writeText(summaryText)` with fallback selection and `aria-live="polite"` confirmation (`"Enquiry summary copied."`).
- **Privacy Guardrail:** Do **not** ask for home addresses, device passwords, Aadhaar/ID numbers, or payment details.
