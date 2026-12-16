import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844 },
  { name: "tablet-768x1024", width: 768, height: 1024 },
  { name: "laptop-1280x800", width: 1280, height: 800 },
  { name: "desktop-1440x900", width: 1440, height: 900 },
] as const;

for (const vp of VIEWPORTS) {
  test(`captures initial reveal & inspection state at ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator("[data-testid='laptop-scene-stage'] canvas").waitFor({
      state: "visible",
      timeout: 15_000,
    });
    await page.waitForTimeout(1200);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);

    await page.screenshot({
      path: `test-results/screenshots/phase4-${vp.name}-reveal.png`,
      fullPage: false,
    });

    await page.locator("#anatomy").scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.getByTestId("preset-exploded-overview").click();
    await page.waitForTimeout(900);

    await page.screenshot({
      path: `test-results/screenshots/phase4-${vp.name}-exploded.png`,
      fullPage: false,
    });
  });
}

test("captures key desktop storytelling scenes (thermal, logic-board, inspection, complete)", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("[data-testid='laptop-scene-stage'] canvas").waitFor({
    state: "visible",
    timeout: 15_000,
  });
  await page.waitForTimeout(800);

  // Thermal System (Scene 3)
  await page.locator("#cooling-story").scrollIntoViewIfNeeded();
  await page.locator("#cooling-story").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(page.getByTestId("active-scene-code")).toHaveText("SCENE 03");
  await expect(page.getByTestId("preset-thermal-fan")).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(1600);
  await page.screenshot({
    path: "test-results/screenshots/phase4-desktop-thermal.png",
    fullPage: false,
  });

  // Logic Board (Scene 4)
  await page.locator("#logic-board-story").scrollIntoViewIfNeeded();
  await page.locator("#logic-board-story").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(page.getByTestId("active-scene-code")).toHaveText("SCENE 04");
  await expect(page.getByTestId("preset-logic-board")).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(1600);
  await page.screenshot({
    path: "test-results/screenshots/phase4-desktop-logic-board.png",
    fullPage: false,
  });

  // Component Inspection (Scene 5 with RAM selected)
  await page.locator("#anatomy").scrollIntoViewIfNeeded();
  await page.locator("#anatomy").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.getByTestId("anatomy-tab-ram").click();
  await expect(page.getByTestId("anatomy-tab-ram")).toHaveAttribute("aria-selected", "true");
  await page.waitForTimeout(1600);
  await page.screenshot({
    path: "test-results/screenshots/phase4-desktop-inspection.png",
    fullPage: false,
  });

  // Exit inspection & return to Complete Machine (Scene 6)
  await page.getByTestId("exit-inspection").click();
  await page.locator("#complete-machine").scrollIntoViewIfNeeded();
  await page.locator("#complete-machine").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(page.getByTestId("active-scene-code")).toHaveText("SCENE 06");
  await expect(page.getByTestId("preset-full-chassis")).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(1600);
  await page.screenshot({
    path: "test-results/screenshots/phase4-desktop-complete.png",
    fullPage: false,
  });
});
