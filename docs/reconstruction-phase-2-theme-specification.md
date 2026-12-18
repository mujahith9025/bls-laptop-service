# Phase 2 — Light & Dark Theme Experience Specification

> **Project:** BLS Laptop Service — *The Modern Precision Studio*  
> **Phase:** 2 — Dual-Theme Architecture & No-Flash Contract (Blueprint Only — Zero Code Changes)

---

## 1. Strategic Mandate: Light Default + Independent Dark Mode

1. **First-Visit Light Guarantee:** First-time visitors **always** land in **Warm Light Mode** (`#F5F3EE` / `#FFFFFF`), regardless of device OS dark mode (`prefers-color-scheme: dark`). Why? A consumer walk-in repair studio must immediately radiate clarity, honesty, warmth, and effortless daylight readability.
2. **Respect Explicit User Choice:** When a user explicitly clicks the Header **Theme Toggle**, their chosen theme (`"light"` or `"dark"`) persists across page navigations and return visits via `localStorage` (`key: "bls-theme"`).
3. **Never Simple Colour Inversion:** Light Mode uses warm paper-like `#F5F3EE` + `#FFFFFF` layers with subtle hairlines (`#DFDBD2`), whereas Dark Mode uses deep midnight navy `#101827` + `#162238` with controlled cyan/cobalt studio luminance and zero muddy `#000000` black voids.

---

## 2. Theme Toggle Placement, Visual Design & Accessibility

- **Desktop & Tablet (`>=768px`):** Positioned right inside `<SiteHeader>` immediately to the left of primary contact CTAs (`[Sun / Moon]` `44×44px` clean rounded button inside subtle tonal border). Hover tooltip/title announces *"Switch to Dark Studio"* / *"Switch to Light Mode"*.
- **Mobile (`<768px`):** Accessible right in the compact top bar (`BLS mark` | `ThemeToggle 44×44` | `Call 44×44` | `Menu 44×44`) **and** reinforced clearly inside the mobile navigation drawer (*"Appearance: Light / Dark"*).
- **Accessible Semantics:** `<button type="button" aria-pressed={theme === "dark"} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>`. Never use ambiguous checkboxes without visible active feedback.

---

## 3. Zero-Flash (No-FOUC) Technical Lifecycle

*(Exact runtime pipeline to implement in Phase 3 `RootLayout` + `ThemeProvider`:)*

1. **Inline Blocking Head Script (Synchronously Before CSS First Paint):**
   Reads `localStorage.getItem("bls-theme")` wrapped cleanly in `try/catch`; validates strictly `"light" | "dark"` (falling back to `"light"` for any missing or invalid value). Sets `document.documentElement.dataset.theme = mode` and `document.documentElement.style.colorScheme = mode`.
2. **Pre-Painted CSS Rules:** CSS variables in `globals.css` define Light tokens directly on `:root` and override cleanly on `[data-theme="dark"]` so the very first browser paint already uses matching colours with `0ms` flash.
3. **`<meta name="theme-color">` Synchronization:** Syncs mobile browser address-bar tint dynamically between `#F5F3EE` (Light) and `#101827` (Dark).
4. **Scoped Transitions:** On user toggle click (never on initial page load!), animate only `background-color` and `border-color` gently (`180ms`) on non-motion elements (suppressed cleanly under `prefers-reduced-motion`), avoiding global `* { transition: all }` overhead.

---

## 4. Component-by-Component Theme Appearance Matrix

| Component | Light Mode (`Default`) | Dark Mode (`Studio Edition`) |
|---|---|---|
| **Header (`SiteHeader`)** | Frosted Warm Alabaster `rgba(245,243,238,0.90)` + `#DFDBD2` hairline; dark-ink `BlsLogo`; `#2458D3` active underline | Frosted Obsidian `rgba(16,24,39,0.90)` + translucent `#B8C5D8/16%` border; crisp white `BlsLogo`; `#35BDEB` active underline |
| **Hero (`#hero`)** | `#F5F3EE` open canvas, `#182235` display type, `#0D7A54` WhatsApp CTA, studio laptop with soft warm-neutral drop shadow | `#101827` obsidian canvas with gentle `#35BDEB` (`8%`) corner glow behind 3D laptop, `#F5F7FA` display type, `#10B981` high-contrast button |
| **Service Cards (`#services`)** | Crisp `#FFFFFF` elevated tiles on `#F5F3EE` (or `#F5F3EE`/`#FFFFFF` band contrast), `1px #DFDBD2` border, `#2458D3` chevron links | `#162238` cards on `#101827`, crisp `16%` border, `#35BDEB` hover border accent |
| **Enquiry Builder (`#how-it-works` / `/contact`)** | Clean `#FFFFFF` panel on `#F5F3EE`, `#878379` crisp input outlines (`>=3.4:1`), `#EDEAE2` live preview well with `#182235` ink | `#162238` panel, `#0B111C` recessed preview well, `#5F6E87` crisp input outlines (`>=3.08:1`), `#35BDEB` active category highlight |
| ***The Precision Reveal* (`Section 05`)** | Contained `#101827` / `#162238` studio inspection showcase card framed neatly inside Light canvas so metallic/cyan internals gleam clearly alongside a `#FFFFFF` plain-English explanation column | Full-bleed dark `#0B111C` / `#101827` studio bay with `#162238` inspector sidebar and soft cobalt rim illumination |
| **Workshop Photos (`#workshop`)** | Clean `1px #DFDBD2` hairline frames; warm neutral shadows match interior/hardware tones cleanly | Clean translucent hairline frames matching `#101827` slate backdrop |
| **FAQ Accordion (`#visit` / `#faq`)** | Crisp `#FFFFFF` clean divided list on `#F5F3EE`, `#182235` questions, `#2458D3` active `+` icon | `#162238` surface list, `#F5F7FA` questions, `#35BDEB` active indicator |
| **Mobile Sticky Bar (`MobileActionBar`)** | `#FFFFFF` frosted surface with `#DFDBD2` top edge, `#182235` Call/Directions, `#0D7A54` crisp green WhatsApp center pill | `#101827` surface with `rgba(184,197,216,0.16)` top border, `#F5F7FA` Call/Directions, `#10B981` green center pill |
| **Footer (`SiteFooter`)** | Anchored `#182235` architectural dark navy footers give visual closure with `#F5F7FA` crisp contrast | Anchored `#0B111C` deepest obsidian footer preserving separation from `#101827` page sections |
