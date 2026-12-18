# Phase 7 — Domain & Environment Configuration

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Vercel Project ID:** `prj_bCQSWrkg20MEhZ2cKThXcnsaqJfY`

---

## 1. Domain Configuration Inspection

Querying Vercel (`list_project_domains` and `get_project`) returned:
- **Verified Production Domain:** `bls-laptop-service.vercel.app` (`verified: true`)
- **Team-Scoped Aliases:** `bls-laptop-service-projects-f4ef.vercel.app`, `bls-laptop-service-git-main-projects-f4ef.vercel.app`
- **Custom Domain Attached:** None

---

## 2. Environment Variable Inspection (Secrets Excluded)

Querying Vercel environment variables (`filter_project_envs` with `decrypt: "false"`):
- **`NEXT_PUBLIC_SITE_URL`** (`id: 7763YrOs5vQIATnK`, type: `plain`, targets: `["production", "preview"]`)  
  Currently set in Vercel to: `https://bls-laptop-service.vercel.app`  
  Comment: *"Canonical live production origin for metadataBase, sitemap.xml, Open Graph & LocalBusiness JSON-LD"*
- Local `.env.example` keeps `NEXT_PUBLIC_SITE_URL=` intentionally empty for local development and documentation. No `.env` or `.env.local` secret files exist in the workspace or Git working tree.

---

## 3. Approval Status

- **Owner Confirmed Domain:** `https://bls-laptop-service.vercel.app` (`NEXT_PUBLIC_SITE_URL` verified on both `production` and `preview` targets in Vercel project `prj_bCQSWrkg20MEhZ2cKThXcnsaqJfY`). No custom domain configured at launch.
