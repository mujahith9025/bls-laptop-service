import { expect, test } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/services",
  "/services/laptop-repair",
  "/services/desktop-repair",
  "/services/custom-pc-builds",
  "/services/mobile-repair",
  "/services/tablet-repair",
  "/about",
  "/contact",
] as const;

const INNER_VISUAL_VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844 },
  { name: "tablet-768x1024", width: 768, height: 1024 },
  { name: "narrow-942x900", width: 942, height: 900 },
  { name: "tablet-landscape-1024x768", width: 1024, height: 768 },
  { name: "desktop-1440x900", width: 1440, height: 900 },
] as const;

test.describe("BLS Phase 5 — Inner Pages, Custom PC Studio, Contact Form & Signature 3D Precision Reveal", () => {
  test("verifies direct navigation, SEO metadata, zero WebGL canvas on all 8 inner routes, and clean Light default", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of ALL_ROUTES.filter((r) => r !== "/")) {
      await page.goto(route, { waitUntil: "networkidle" });

      // Light mode default
      const theme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
      expect(theme).not.toBe("dark");

      // Single visible H1 & breadcrumbs on inner routes
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("navigation", { name: /Breadcrumb/i })).toBeVisible();

      // Inner pages should never mount a Three.js WebGL canvas
      await expect(page.locator("canvas")).toHaveCount(0);

      // Meta title & description present
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description && description.length > 30).toBe(true);

      // Zero horizontal overflow at 1440x900
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    }

    expect(errors).toEqual([]);
  });

  test("verifies /services discovery filter links, /services/custom-pc-builds live configurator, and /contact WhatsApp form", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });

    // /services category links
    await page.goto("/services", { waitUntil: "networkidle" });
    await expect(page.getByTestId("directory-link-laptop")).toHaveAttribute(
      "href",
      "/services/laptop-repair",
    );
    await expect(page.getByTestId("directory-link-custom-pc")).toHaveAttribute(
      "href",
      "/services/custom-pc-builds",
    );
    await expect(page.getByTestId("directory-link-tablet")).toHaveAttribute(
      "href",
      "/services/tablet-repair",
    );

    // /services/custom-pc-builds configurator interaction
    await page.goto("/services/custom-pc-builds", { waitUntil: "networkidle" });
    const configurator = page.getByTestId("custom-pc-configurator");
    await configurator.scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Photo, Video & 3D Editing" }).click();
    await page.getByRole("button", { name: "4K / Multi-Monitor" }).click();
    await expect(page.getByTestId("custom-pc-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286\?text=.*Photo%2C%20Video%20%26%203D%20Editing.*4K/,
    );

    // /contact pre-filled via ?device=mobile, validation error, secondary phone switch, non-blocking submission
    await page.goto("/contact?device=mobile", { waitUntil: "networkidle" });
    await expect(page.getByTestId("triage-tab-mobile")).toHaveAttribute("aria-selected", "true");

    // Empty submit triggers accessible validation message
    await page.getByTestId("enquiry-whatsapp-submit").evaluate((el) => el.removeAttribute("target"));
    await page.getByTestId("enquiry-whatsapp-submit").click();
    await expect(page.getByTestId("enquiry-validation-error")).toBeVisible();

    // Selecting a symptom + switching to secondary line updates href cleanly
    await page.getByTestId("triage-chip-display-or-touch-issue").click();
    await page.getByRole("button", { name: /Secondary: \+91 84281 86305/i }).click();
    await expect(page.getByTestId("enquiry-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/918428186305\?text=.*Mobile%20Services.*Display%20or%20touch%20issue/,
    );

    // Submitting form prepares honest status notice without claiming backend booking
    await page
      .getByTestId("enquiry-builder")
      .evaluate((form) => (form as HTMLFormElement).requestSubmit());
    const statusBox = page.getByTestId("enquiry-prepared-status");
    await expect(statusBox).toBeVisible();
    await expect(statusBox).toContainText("+91 84281 86305");
    await expect(page.getByTestId("enquiry-builder")).toContainText(
      /no information is uploaded to a web server/i,
    );

    expect(errors).toEqual([]);
  });

  test("verifies homepage Signature 3D Precision Reveal lazy mount, 5 zones, keyboard tab nav, and route unmount cleanup", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Hero above-the-fold MUST have 0 canvases before scrolling down
    await expect(page.locator("canvas")).toHaveCount(0);

    const revealSection = page.getByTestId("precision-reveal-preview");
    await revealSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);

    // Either live 3D canvas stage OR graceful WebGL fallback stage mounted cleanly
    const stage3D = page.getByTestId("precision-reveal-3d-stage");
    const stageFallback = page.getByTestId("precision-reveal-fallback");
    const has3D = (await stage3D.count()) > 0;
    const hasFallback = (await stageFallback.count()) > 0;
    expect(has3D || hasFallback).toBe(true);

    // Verify all 5 zones update active tab & panel heading
    const expectedZones = [
      { id: "screen-hinges", heading: "Screen & Hinges" },
      { id: "keyboard", heading: "Keyboard & Trackpad" },
      { id: "cooling", heading: "Cooling Fan & Vents" },
      { id: "motherboard", heading: "Motherboard" },
      { id: "battery-storage", heading: "Battery, RAM & Storage" },
    ] as const;

    for (const z of expectedZones) {
      await page.getByTestId(`reveal-hotspot-${z.id}`).click();
      await expect(page.getByTestId(`reveal-tab-${z.id}`)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(page.getByRole("heading", { level: 3, name: z.heading })).toBeVisible();
    }

    // Keyboard arrow navigation on tablist
    const firstTab = page.getByTestId("reveal-tab-screen-hinges");
    await firstTab.click();
    await firstTab.press("ArrowRight");
    await expect(page.getByTestId("reveal-tab-keyboard")).toHaveAttribute("aria-selected", "true");

    // Reversible Closed Shell toggle + Reset
    const modeBtn = page.getByTestId("reveal-mode-toggle");
    await modeBtn.click();
    await expect(modeBtn).toHaveAttribute("aria-pressed", "false");
    await page.getByTestId("reveal-reset-btn").click();
    await expect(modeBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("reveal-tab-motherboard")).toHaveAttribute(
      "aria-selected",
      "true",
    );

    // Navigate away and verify zero lingering canvases or errors
    await page.goto("/services/laptop-repair", { waitUntil: "networkidle" });
    await expect(page.locator("canvas")).toHaveCount(0);

    expect(errors).toEqual([]);
  });

  test("enforces accessible static layer fallback under prefers-reduced-motion and defaults to static cutaway on mobile", async ({
    browser,
  }) => {
    const contextReduced = await browser.newContext({ reducedMotion: "reduce" });
    const pageReduced = await contextReduced.newPage();
    await pageReduced.setViewportSize({ width: 1440, height: 900 });
    await pageReduced.goto("/", { waitUntil: "networkidle" });
    await pageReduced.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await pageReduced.waitForTimeout(300);
    await expect(pageReduced.getByTestId("precision-reveal-fallback")).toBeVisible();
    await expect(pageReduced.locator("canvas")).toHaveCount(0);
    await contextReduced.close();

    // Mobile default keeps static lightweight cutaway until user explicitly requests 3D
    const contextMobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const pageMobile = await contextMobile.newPage();
    await pageMobile.goto("/", { waitUntil: "networkidle" });
    await pageMobile.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await pageMobile.waitForTimeout(300);
    await expect(pageMobile.getByTestId("precision-reveal-fallback")).toBeVisible();
    await expect(pageMobile.getByTestId("reveal-launch-3d")).toBeVisible();
    await expect(pageMobile.locator("canvas")).toHaveCount(0);
    await contextMobile.close();
  });

  test("checks Light & Dark theme support and responsive horizontal overflow across key viewports + saves visual review captures", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const keyRoutes = [
      { route: "/services", slug: "services" },
      { route: "/services/laptop-repair", slug: "laptop-repair" },
      { route: "/services/custom-pc-builds", slug: "custom-pc-builds" },
      { route: "/about", slug: "about" },
      { route: "/contact", slug: "contact" },
    ] as const;

    // 1. Multi-viewport Light overflow check + desktop/mobile Light screenshots
    for (const vp of INNER_VISUAL_VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const item of keyRoutes) {
        await page.goto(item.route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);

        if (vp.width === 1440 || vp.width === 390) {
          await page.screenshot({
            path: `test-results/phase5-inner-screenshots/${item.slug}-${vp.name}-light.png`,
            fullPage: false,
          });
        }
      }
    }

    // 2. Switch to Dark Mode and capture /services + /contact + / Precision Reveal section
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/services", { waitUntil: "networkidle" });
    await page.getByTestId("header-theme-toggle").click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme")))
      .toBe("dark");
    await page.screenshot({
      path: "test-results/phase5-inner-screenshots/services-desktop-dark.png",
      fullPage: false,
    });

    await page.goto("/contact", { waitUntil: "networkidle" });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme")))
      .toBe("dark");
    await page.screenshot({
      path: "test-results/phase5-inner-screenshots/contact-desktop-dark.png",
      fullPage: false,
    });

    // Dark capture of `/` Section 05 Precision Reveal
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: "test-results/phase5-inner-screenshots/home-precision-reveal-dark.png",
      fullPage: false,
    });

    // Switch back to Light Mode for home Precision Reveal capture
    await page.getByTestId("header-theme-toggle").click();
    await page.waitForTimeout(250);
    await page.screenshot({
      path: "test-results/phase5-inner-screenshots/home-precision-reveal-light.png",
      fullPage: false,
    });
  });
});
