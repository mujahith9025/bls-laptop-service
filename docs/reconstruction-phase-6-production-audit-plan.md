# Phase 6 — Production Audit & Final Polish Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Workspace:** `d:\My Project\bls-laptop-service`  
> **Baseline Phase 5 Status:** 9 routes (`/` + 8 inner), Three.js lazy `PrecisionReveal3D`, `0` prod vulnerabilities (`npm audit`).

---

## 1. Audit Objectives & Severity Classification

| Severity | Definition | Examples Targeted |
|---|---|---|
| **Critical** | Broken navigation, runtime crashes, security exposure, fabricated business data | Uncaught exceptions, leaked `localhost`, wrong phone/WhatsApp digits |
| **High** | Major visual/theme regression, accessibility blocker, missing 404/error theme support | Legacy dark `error.tsx`/`loading.tsx`, missing `not-found.tsx`, keyboard traps, `< 44px` blockers |
| **Medium** | Technical SEO duplication, form edge-case UX gaps, cross-browser glitches | Duplicate `<title>` suffix (`| BLS Laptop Service | BLS Laptop Service`), unvalidated malformed phone input |
| **Low** | Minor micro-copy, subtle visual alignment, stale OG brand tagline | Legacy `"THE PRECISION BENCH"` badge in `opengraph-image.tsx`, minor label truncation (`Battery,`) |
| **Informational** | Future environment-level deployment config notes | `NEXT_PUBLIC_SITE_URL` unset until production domain assignment, unconfirmed warranty/fee policy text |

---

## 2. Planned Audit Execution Sequence

1. **Baseline & Config Inspection:** Inspect `git status`, `package.json`, `next.config.ts`, `layout.tsx`, `seo.ts`, `sitemap.ts`, `robots.ts`, `business.ts`, `.env.example`, and dependency vulnerabilities (`npm audit`).
2. **Code Quality & Security Scan:** Check DOM sinks, legacy styling remnants, unused components, HTTP security headers (`CSP`, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), and `telemetry` gating.
3. **Full Route, Theme, Responsive & 3D Audit:** Execute automated Playwright checks across all 9 routes + `/does-not-exist-404`, Light & Dark modes, viewports `320×740` to `1920×1080`, `942px` header transition, WhatsApp URL encoding, `?device=` URL parameters (valid & invalid), Precision Reveal 3D + fallback + reduced motion + context loss/cleanup, and Firefox/WebKit compatibility checks where runners are functional.
4. **Targeted Remediation:** Fix verified High/Medium/Low defects without redesigning Phases 3–5.
5. **Post-Fix Regression & Visual QA:** Re-run `typecheck`, `lint`, `build`, bundle chunk inspection, complete Playwright regression suite including `tests/phase6-production-audit.spec.ts`, and visual review across mobile, tablet, and desktop Light/Dark captures.
6. **Documentation:** Deliver all `11` required `docs/reconstruction-phase-6-*.md` files without executing any production deploy or Git push.
