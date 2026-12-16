import { expect, test } from "@playwright/test";

test.describe("BLS Laptop Service — Hardware Bench Functional Verification", () => {
  test("verifies hero platform switcher, multi-plane hardware layer stack, all 8 modules, and contact actions", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Minimal Hero loads fast with zero heavy WebGL canvas
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /Precision begins beneath the surface/i }),
    ).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.getByTestId("hero-workbench")).toBeVisible();
    await expect(page.getByTestId("hero-whatsapp-cta")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286/,
    );
    await expect(page.getByTestId("visit-secondary-call")).toHaveAttribute(
      "href",
      "tel:+918428186305",
    );
    await expect(page.getByTestId("visit-directions-cta")).toHaveAttribute(
      "href",
      /google\.com\/maps/,
    );

    // 2. Hero interactive platform workbench switches across all 5 categories cleanly
    for (const mode of ["desktop", "custom-pc", "mobile", "tablet", "laptop"] as const) {
      const tab = page.getByTestId(`hero-mode-${mode}`);
      await tab.click();
      await expect(tab).toHaveAttribute("aria-selected", "true");
    }

    // 3. Hardware Layer Bench supports reversible compact / exploded toggle
    const spreadBtn = page.getByTestId("layer-spread-toggle");
    await spreadBtn.scrollIntoViewIfNeeded();
    for (let i = 0; i < 2; i++) {
      await spreadBtn.click();
      await expect(spreadBtn).toHaveAttribute("aria-pressed", "false");
      await spreadBtn.click();
      await expect(spreadBtn).toHaveAttribute("aria-pressed", "true");
    }

    // 4. All 8 modules selectable via tabs & schematic hotspots
    const modules = [
      { id: "display", heading: "Display Panel" },
      { id: "keyboard", heading: "Keyboard & Input Deck" },
      { id: "battery", heading: "Battery Pack" },
      { id: "cooling", heading: "Thermal Fan & Copper Heatpipe" },
      { id: "motherboard", heading: "Motherboard" },
      { id: "storage", heading: "SSD & Storage" },
      { id: "ram", heading: "Memory (RAM)" },
      { id: "hinge", heading: "Hinge Assembly" },
    ] as const;

    for (const mod of modules) {
      const hotspot = page.getByTestId(`layer-hotspot-${mod.id}`);
      await hotspot.scrollIntoViewIfNeeded();
      await hotspot.click();
      await expect(page.getByTestId(`anatomy-tab-${mod.id}`)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(page.getByRole("heading", { level: 3, name: mod.heading })).toBeVisible();
    }

    // Reset overview cleanly clears selection
    await page.getByTestId("bench-reset-overview").click();
    await expect(page.getByTestId("anatomy-tab-hinge")).toHaveAttribute("aria-selected", "false");

    // Responsive check on tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(200);
    const overflowTablet = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowTablet).toBe(false);

    expect(errors).toEqual([]);
  });

  test("verifies keyboard navigation and prefers-reduced-motion compatibility", async ({
    browser,
  }) => {
    const reducedContext = await browser.newContext({ reducedMotion: "reduce" });
    const reducedPage = await reducedContext.newPage();
    await reducedPage.setViewportSize({ width: 1280, height: 800 });
    await reducedPage.goto("/");

    const displayTab = reducedPage.getByTestId("anatomy-tab-display");
    await displayTab.scrollIntoViewIfNeeded();
    await displayTab.focus();
    await reducedPage.keyboard.press("ArrowRight");
    await expect(reducedPage.getByTestId("anatomy-tab-keyboard")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await reducedContext.close();
  });
});
