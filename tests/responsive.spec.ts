import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844 },
  { name: "tablet-768x1024", width: 768, height: 1024 },
  { name: "laptop-1280x800", width: 1280, height: 800 },
  { name: "desktop-1440x900", width: 1440, height: 900 },
] as const;

for (const vp of VIEWPORTS) {
  test(`captures reconstructed hero & precision reveal preview at ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("home-hero")).toBeVisible();
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);

    await page.screenshot({
      path: `test-results/screenshots/phase4-${vp.name}-reveal.png`,
      fullPage: false,
    });

    await page.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await page.getByTestId("reveal-hotspot-cooling").click();
    await page.waitForTimeout(350);

    await page.screenshot({
      path: `test-results/screenshots/phase4-${vp.name}-exploded.png`,
      fullPage: false,
    });
  });
}
