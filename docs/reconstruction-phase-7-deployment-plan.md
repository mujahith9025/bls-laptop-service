# Phase 7 — Production Deployment Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Vercel Project:** `bls-laptop-service` (`prj_bCQSWrkg20MEhZ2cKThXcnsaqJfY`)  
> **Vercel Team:** `Projects` (`projects-f4ef`, `team_hMAkKjwJVsksfjao53WMxVXL`, Hobby plan)  
> **GitHub Remote:** `https://github.com/mujahith9025/bls-laptop-service.git` (`main` branch)

---

## 1. Existing Vercel Configuration Summary

| Setting | Verified Platform Value |
|---|---|
| **Framework Preset** | Next.js (`nextjs`) |
| **Node.js Version** | `26.x` |
| **Primary Region (`vercel.json`)** | `bom1` (Mumbai, India) |
| **URL Normalization (`vercel.json`)** | `cleanUrls: true`, `trailingSlash: false` |
| **Attached Production Domain** | `bls-laptop-service.vercel.app` (`verified: true`) |
| **SSO Protection** | Enabled for preview deployments (`all_except_custom_domains`); disabled on custom/production alias |
| **Web Analytics** | Enabled (`@vercel/analytics/next` + `@vercel/speed-insights/next` gated by `Boolean(process.env.VERCEL)`) |
| **Latest Rollback Candidate** | `dpl_9BqDicqHuRqKWTascgMT54JjDLT8` (`commit 93f22be`, `READY`) |

---

## 2. Controlled Release Sequence

1. **Owner Gate 1 (Current Step):** Obtain explicit owner confirmation for `NEXT_PUBLIC_SITE_URL` (`https://bls-laptop-service.vercel.app` or a supplied custom domain) and authorization to commit/push the Phase 1–6 reconstruction changes cleanly.
2. **Release Validation:** Confirm `typecheck`, `eslint`, `next build`, `npm audit`, and Playwright E2E regression suite.
3. **Preview Deployment & QA:** Deploy a non-production preview (`git push` on a release branch such as `release/modern-precision-studio` or Vercel MCP `create_deployment`) and verify all 9 routes, Light/Dark themes, forms, SEO endpoints, and lazy 3D Precision Reveal on the live preview URL.
4. **Owner Gate 2 (Production Approval):** Present preview verification results and target production domain for final production launch confirmation (or proceed immediately if owner explicitly approves full end-to-end rollout).
5. **Production Rollout & Live Verification:** Merge/push to `main` (or run production deployment via Vercel Git connection), verify HTTPS/headers/canonical tags/sitemap/robots/routes on live domain, and complete final handoff docs.
