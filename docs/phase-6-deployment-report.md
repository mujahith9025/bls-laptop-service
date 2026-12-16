# Phase 6 — Deployment Evaluation & Launch Readiness Report

**Project:** BLS Laptop Service — *The Precision Bench*  
**Workspace Root:** `d:\My Project\bls-laptop-service`  
**Deployment Status:** **AWAITING OWNER CONFIRMATION & DEPLOYMENT APPROVAL** *(Not yet deployed)*

---

## 1. Hosting Platform Evaluation

| Criterion | Project Requirement | Platform Fit (**Recommended: Vercel**) |
|---|---|---|
| Framework | Next.js `16.5.1` App Router + Turbopack | First-class zero-adapter support |
| Rendering Mode | `15` static routes (`○`) **plus** dynamic SSR (`/contact` reading `?device=` via `Suspense`) and `next/og` `/opengraph-image` PNG synthesis | Full Edge/Serverless App Router runtime support without static-export compromises |
| Security Headers | `next.config.ts` `async headers()` | Enforced automatically at CDN edge & server responses |
| Environment Config | `NEXT_PUBLIC_SITE_URL` | Simple dashboard env configuration without rebuilding code |
| Static Export Alternative | `output: "export"` | **Not recommended** without disabling dynamic server `searchParams` on `/contact` and `next/og` route behavior |

---

## 2. Deployment Gate Checklist

| Requirement | Status | Details |
|---|---|---|
| TypeScript & ESLint clean | **Ready** | `0` errors, `0` warnings |
| Production `next build` passes | **Ready** | Compiled cleanly; `.env.example` created |
| Automated Playwright suite | **Ready** | `12 / 12` Chromium tests passed |
| Dependency security & response headers | **Ready** | `0` npm audit vulnerabilities; CSP/HSTS/XSS headers active |
| Production domain (`NEXT_PUBLIC_SITE_URL`) | **Missing (Owner Input Required)** | Real domain must be supplied before live launch |
| Hosting platform account / CLI auth | **Missing (Owner Input Required)** | No `vercel` CLI/token authenticated locally |
| Explicit Owner Deployment Approval | **Pending** | Stopped cleanly per Phase 6 Section 14 Gate |

---

## 3. Exact Owner Launch Steps (Once Domain & Hosting Are Confirmed)

1. Confirm the production HTTPS domain (for example `https://blslaptopservice.in`) and DNS/hosting provider (recommended: **Vercel**).
2. Set environment variable in the hosting project:
   ```text
   NEXT_PUBLIC_SITE_URL=https://<your-confirmed-domain>
   ```
   *(Ensure no trailing slash.)*
3. Trigger a fresh production build (`npm run build`) and deploy with HTTPS enabled.
4. Post-deploy verification checklist:
   - Confirm `https://<domain>/` renders Hero, 3D Precision Bench, FAQ, Enquiry Builder, and `+91 97898 60286` / `+91 84281 86305` links.
   - Verify `https://<domain>/sitemap.xml`, `https://<domain>/robots.txt`, and `<link rel="canonical">` output `https://<domain>/...`.
   - Validate JSON-LD cleanly using Google Rich Results Test on the live URL.
   - Smoke-test on physical iOS Safari & Android Chrome/Firefox phones.
