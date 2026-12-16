import { expect, test } from "@playwright/test";

test.describe("BLS Laptop Service — Phase 4 Functional Verification", () => {
  test("verifies 5 camera presets, reversible explode cycles, all 8 modules, scroll priority, and contacts", async ({
    page,
  }) => {
    test.setTimeout(210_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Laptop loads cleanly + Hero headline & contacts visible
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /Precision begins beneath the surface/i }),
    ).toBeVisible();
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
    await expect(page.locator("[data-testid='laptop-scene-stage'] canvas")).toBeVisible({
      timeout: 15_000,
    });

    // 2-3. All 5 camera presets work cleanly
    const presets = [
      "thermal-fan",
      "logic-board",
      "display-hinge",
      "exploded-overview",
      "full-chassis",
    ] as const;
    for (const id of presets) {
      const btn = page.getByTestId(`preset-${id}`);
      await btn.click();
      await expect(btn).toHaveAttribute("aria-pressed", "true");
    }

    // 4-6. Repeated explode / reassemble cycles work without conflict
    const explodeBtn = page.getByTestId("explode-toggle");
    for (let i = 0; i < 3; i++) {
      await explodeBtn.click();
      await expect(explodeBtn).toHaveAttribute("aria-pressed", "true");
      await explodeBtn.click();
      await expect(explodeBtn).toHaveAttribute("aria-pressed", "false");
    }

    // 7-9. All 8 components selectable with accurate description updates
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
      const tab = page.getByTestId(`anatomy-tab-${mod.id}`);
      await tab.scrollIntoViewIfNeeded();
      await tab.click();
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(page.getByRole("heading", { level: 3, name: mod.heading })).toBeVisible();
    }

    // 10-11. Scroll does NOT hijack locked component inspection; Exit Inspection restores story
    await page.locator("#hero").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(page.getByTestId("anatomy-tab-hinge")).toHaveAttribute("aria-selected", "true");
    await page.getByTestId("exit-inspection").click();
    await expect(page.getByTestId("anatomy-tab-hinge")).toHaveAttribute("aria-selected", "false");

    // 12-13. Scroll forward through Scenes 1..6 and backward cleanly
    await page.locator("#cooling-story").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(350);
    await expect(page.getByTestId("active-scene-code")).toHaveText("SCENE 03");

    await page.locator("#complete-machine").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(350);
    await expect(page.getByTestId("active-scene-code")).toHaveText("SCENE 06");

    await page.locator("#hero").evaluate((el) => el.scrollIntoView({ block: "start" }));
    await page.waitForTimeout(350);
    await expect(page.getByTestId("active-scene-code")).toHaveText("SCENE 01");

    // Reset + controlled zoom checks
    await page.getByTestId("zoom-in").click();
    await page.getByTestId("reset-view").click();
    await expect(page.getByTestId("preset-full-chassis")).toHaveAttribute("aria-pressed", "true");

    // 14. Resize check (no horizontal overflow)
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(300);
    const overflowTablet = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowTablet).toBe(false);

    expect(errors).toEqual([]);
  });

  test("verifies keyboard navigation, reduced-motion, and WebGL fallback", async ({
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

    // WebGL Fallback
    const noWebglContext = await browser.newContext();
    await noWebglContext.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        type: string,
        ...args: unknown[]
      ) {
        if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
          return null;
        }
        return origGetContext.apply(this, [type, ...(args as [])] as never);
      } as typeof origGetContext;
    });
    const fallbackPage = await noWebglContext.newPage();
    await fallbackPage.goto("/");
    await expect(
      fallbackPage.getByRole("region", { name: "BLS Hardware Precision Bench Schematic" }).first(),
    ).toBeVisible();
    await expect(fallbackPage.getByTestId("hero-whatsapp-cta")).toBeVisible();
    await noWebglContext.close();
  });
});
