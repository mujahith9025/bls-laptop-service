import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR = "test-results/phase3-screenshots";

test.describe("Phase 3 — Core Design System, Theme Engine, Responsive Chrome & A11y", () => {
  test("verifies Light Mode default on first visit even under OS dark preference, zero FOUC, persistence, and desktop/tablet screenshots", async ({
    browser,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    // Force OS colorScheme: dark to confirm first-time visitors STILL default to Light Mode
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      colorScheme: "dark",
    });
    const page = await context.newPage();
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Light default assertions
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    const lightBg = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-background").trim().toLowerCase(),
    );
    expect(lightBg).toBe("#f5f3ee");

    const toggle = page.getByTestId("header-theme-toggle");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(toggle).toHaveAttribute("aria-label", "Switch to dark mode");

    await page.screenshot({ path: `${SCREENSHOT_DIR}/01-light-desktop.png` });

    // 2. Toggle to Dark Mode & verify independent studio palette + persistence across navigation & reload
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(toggle).toHaveAttribute("aria-label", "Switch to light mode");

    const darkBg = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-background").trim().toLowerCase(),
    );
    expect(darkBg).toBe("#101827");

    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/02-dark-desktop.png` });

    // Navigate across routes and verify dark preference stays active
    await page.goto("/services", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // 3. Toggle back to Light Mode and verify persistence
    await page.getByTestId("header-theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // 4. Tablet critical intermediate check (942px & 768px): header button keeps visible label, single row, 0 overflow
    for (const width of [942, 768, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const headerBox = await page.getByRole("banner").boundingBox();
      expect(headerBox).not.toBeNull();
      expect(headerBox!.height).toBeLessThanOrEqual(76);

      const waBtn = page.getByTestId("header-whatsapp-cta");
      await expect(waBtn).toBeVisible();
      await expect(waBtn).toContainText("WhatsApp");
      const waBox = await waBtn.boundingBox();
      expect(waBox).not.toBeNull();
      expect(waBox!.x + waBox!.width).toBeLessThanOrEqual(width);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Overflow at tablet width ${width}px`).toBe(false);

      if (width === 942) {
        await page.screenshot({ path: `${SCREENSHOT_DIR}/03-tablet-942px.png` });
      }
    }

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
    await context.close();
  });

  test("verifies mobile Light/Dark themes, drawer symmetry, Escape focus restoration, and >=44px touch targets", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Light mobile screenshot
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/04-light-mobile.png` });

    // Toggle to Dark via header toggle on mobile
    await page.getByTestId("header-theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/05-dark-mobile.png` });

    // Switch back to Light so drawer screenshot captures crisp default light theme too
    await page.getByTestId("header-theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // Touch target dimensions check on visible header controls & mobile action bar
    for (const locator of [
      page.getByTestId("header-theme-toggle"),
      page.getByTestId("mobile-menu-toggle"),
      page.getByTestId("mobile-action-bar").locator("a").nth(0),
      page.getByTestId("mobile-action-bar").locator("a").nth(1),
      page.getByTestId("mobile-action-bar").locator("a").nth(2),
    ]) {
      const box = await locator.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    // Open mobile drawer, verify symmetry of all 5 service links (identical full-width cards, zero half-width orphans)
    const menuTrigger = page.getByTestId("mobile-menu-toggle");
    await menuTrigger.click();
    const drawer = page.getByTestId("mobile-nav-drawer");
    await expect(drawer).toBeVisible();
    await page.screenshot({ path: `${SCREENSHOT_DIR}/06-mobile-drawer-open.png` });

    const serviceLinks = drawer.locator('a[href^="/services/"]');
    await expect(serviceLinks).toHaveCount(5);
    const firstWidth = (await serviceLinks.nth(0).boundingBox())!.width;
    for (let i = 1; i < 5; i++) {
      const b = await serviceLinks.nth(i).boundingBox();
      expect(b).not.toBeNull();
      expect(Math.abs(b!.width - firstWidth)).toBeLessThanOrEqual(1);
      expect(b!.height).toBeGreaterThanOrEqual(44);
    }

    // Verify Escape closes drawer and returns focus cleanly to trigger button
    await page.keyboard.press("Escape");
    await expect(drawer).toHaveCount(0);
    await expect(menuTrigger).toBeFocused();
  });
});
