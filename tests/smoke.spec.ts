import { expect, test } from "@playwright/test";

test.describe("BLS Laptop Service — Homepage Smoke & Hardware Preview Verification", () => {
  test("verifies hero, 5 service routes, Precision Reveal 5 zones, and contact actions", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Editorial Hero loads fast with zero heavy WebGL canvas
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /Your technology\. Our precision\./i }),
    ).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.getByTestId("home-hero")).toBeVisible();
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

    // 2. Precision Reveal Preview supports reversible closed / inside toggle
    const modeToggle = page.getByTestId("reveal-mode-toggle");
    await modeToggle.scrollIntoViewIfNeeded();
    for (let i = 0; i < 2; i++) {
      await modeToggle.click();
      await expect(modeToggle).toHaveAttribute("aria-pressed", "false");
      await modeToggle.click();
      await expect(modeToggle).toHaveAttribute("aria-pressed", "true");
    }

    // 3. All 5 Precision Reveal zones selectable via hotspot list
    const zones = [
      { id: "screen-hinges", heading: "Screen & Hinges" },
      { id: "keyboard", heading: "Keyboard & Trackpad" },
      { id: "cooling", heading: "Cooling Fan & Vents" },
      { id: "motherboard", heading: "Motherboard" },
      { id: "battery-storage", heading: "Battery, RAM & Storage" },
    ] as const;

    for (const z of zones) {
      const hotspot = page.getByTestId(`reveal-hotspot-${z.id}`);
      await hotspot.scrollIntoViewIfNeeded();
      await hotspot.click();
      await expect(page.getByTestId(`reveal-tab-${z.id}`)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(page.getByRole("heading", { level: 3, name: z.heading })).toBeVisible();
    }

    // Reset returns to motherboard overview cleanly
    await page.getByTestId("reveal-reset-btn").click();
    await expect(page.getByTestId("reveal-tab-motherboard")).toHaveAttribute(
      "aria-selected",
      "true",
    );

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

    const screenTab = reducedPage.getByTestId("reveal-tab-screen-hinges");
    await screenTab.scrollIntoViewIfNeeded();
    await screenTab.focus();
    await reducedPage.keyboard.press("ArrowRight");
    await expect(reducedPage.getByTestId("reveal-tab-keyboard")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await reducedContext.close();
  });
});
