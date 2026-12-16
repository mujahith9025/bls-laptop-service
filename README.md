# BLS Laptop Service — The Precision Bench

Next.js App Router website and procedural Three.js hardware showroom for **BLS Laptop Service** (Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Chennai 600117).

## Tech Stack
- **Framework:** Next.js 16.5.1 (App Router, Turbopack), React 19, TypeScript
- **Styling & Brand Tokens:** Tailwind CSS v4 CSS-first tokens (`src/app/globals.css`, `docs/design-tokens.json`)
- **3D & Motion:** Three.js, React Three Fiber, Drei, GSAP (`ScrollTrigger`), desktop-only Lenis
- **Testing:** Playwright E2E, responsive, accessibility, and SEO checks (`tests/`)

## Routes
- `/` — Flagship 11-section showroom & interactive 6-scene procedural 3D laptop bench
- `/services` — All-device services directory
- `/services/laptop-repair`, `/services/desktop-repair`, `/services/custom-pc-builds`, `/services/mobile-repair`, `/services/tablet-repair` — Dedicated device service guides
- `/about` — Verified workshop introduction & engineering focus
- `/contact` — Direct Voice/WhatsApp numbers, workshop address + Google Maps directions, and client-side WhatsApp Enquiry Builder
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`

## Commands
```bash
npm run dev        # Start local development server
npm run typecheck  # Run TypeScript compiler check
npm run lint       # Run ESLint check
npm run build      # Create production Next.js build
npm run test:e2e   # Run all 10 Playwright verification & visual tests
```
