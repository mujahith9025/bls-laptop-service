# Phase 6 — Owner Confirmations & Pending Inputs

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`

---

## 1. Confirmed Business Data Preserved in `src/data/business.ts`

All verified facts remain locked cleanly in `src/data/business.ts`:
- **Business Name:** BLS Laptop Service (`Computer repair service`)
- **Primary Voice & WhatsApp Business:** `+91 97898 60286` (`https://wa.me/919789860286`)
- **Secondary Voice & WhatsApp:** `+91 84281 86305` (`https://wa.me/918428186305`)
- **Address:** Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu 600117 (`Plus Code: X54C+4G Tambaram, Tamil Nadu`, GPS `12.9553337, 80.1713548`)
- **Hours:** Monday – Saturday `10:00 AM – 9:00 PM`, Sunday `10:30 AM – 9:00 PM`
- **Google Maps Snapshot:** `4.9★` / `84 reviews` (`snapshotDate: "2026-12-13"`, labeled explicitly as sourced listing snapshot)
- **Confirmed Service Scope:** Laptop repair (10 capabilities), Desktop repair (5 capabilities), Custom PC builds, Mobile repair (all brands), Tablet repair (all brands).

---

## 2. Outstanding Owner Confirmations (Unconfirmed Items Never Fabricated)

| # | Item Requiring Confirmation | Where It Applies in Codebase | Current Production-Safe State |
|---|---|---|---|
| 1 | **Confirmed Production Domain (`NEXT_PUBLIC_SITE_URL`)** | `.env.example`, `src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` | Unconfirmed. Domain variables are environment-driven. Relative URLs avoid hardcoded `localhost` in visible links/JSON-LD, though Next.js's built-in `/opengraph-image` social metadata fallback warns until `NEXT_PUBLIC_SITE_URL` is configured at deploy time. |
| 2 | **Hosting Platform & Production Deploy Authorization** | Production deployment target (`Vercel` recommended for App Router + SSR `/contact` + `/opengraph-image`) | No hosting CLI/token or live target URL configured yet; deployment paused at Phase 6 Approval Gate. |
| 3 | **Authentic Workshop & Hardware Photographs** | Optional future `public/images/workshop/` assets | Unavailable. Retained procedural 3D Precision Bench + custom SVG hardware schematics (`ServiceDiagram.tsx`) rather than generic stock photos. |
| 4 | **Diagnostic / Inspection Fee Policy** | `BUSINESS.standardProcess` (`src/data/business.ts`) | Neutral check-in wording displayed; no invented "free inspection" claims. |
| 5 | **Part / Service Warranty Terms** | `BUSINESS.standardProcess.standardTerms` (`src/data/business.ts`) | Neutral wording noting terms are confirmed at check-in; owner can customize anytime. |
| 6 | **Turnaround Time Expectations & Business Terms** | `BUSINESS.standardProcess` (`src/data/business.ts`) | No unconfirmed SLA/same-day promises published. |
