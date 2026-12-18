# Phase 7 — Rollback & Recovery Plan

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Vercel Project ID:** `prj_bCQSWrkg20MEhZ2cKThXcnsaqJfY`

---

## 1. Verified Stable Rollback Baseline

- **Previous Known-Good Production Deployment:**
  - **Deployment ID:** `dpl_9BqDicqHuRqKWTascgMT54JjDLT8`
  - **Deployment URL:** `https://bls-laptop-service-yi7skvfgm-projects-f4ef.vercel.app`
  - **Source Commit:** `93f22bedf492a32c9883b21898187ec6fe5dcd69` (`main`)
  - **State:** `READY` (`isRollbackCandidate: true`)
  - **Inspector URL:** `https://vercel.com/projects-f4ef/bls-laptop-service/9BqDicqHuRqKWTascgMT54JjDLT8`
- Secondary Fallback Candidate: `dpl_APFJF1VvgL4H9pXP8wi3AqNV5x2D` (`commit 22837be`, `isRollbackCandidate: true`).

---

## 2. How to Detect a Failed Release

Rollback immediately if any live post-deployment check reveals:
1. Build failure or HTTP `5xx` error on `/`, `/services/*`, `/about`, or `/contact`.
2. Missing static assets, broken images, hydration error overlays, or missing env vars causing broken `<link rel="canonical">` / `/sitemap.xml`.
3. Primary contact/WhatsApp actions (`+91 97898 60286`) failing or navigation inaccessible.

---

## 3. Rollback Execution Procedure

1. **Instant Platform Rollback (Vercel Dashboard or MCP `request_rollback`):**
   - Select deployment `dpl_9BqDicqHuRqKWTascgMT54JjDLT8` under **Deployments -> Instant Rollback** in `projects-f4ef/bls-laptop-service` (zero rebuild wait).
2. **Git Alignment Follow-Up:**
   - Revert only the problematic commit on `main` (`git revert <bad-sha>`) after platform rollback restores live availability — never force-push (`git push --force`) or delete prior stable deployments.
3. **Post-Rollback Verification:**
   - Confirm `HTTP 200` across `/`, `/services`, `/contact`, verify active alias matches `dpl_9BqDicqHuRqKWTascgMT54JjDLT8`, and inspect Vercel runtime logs.
