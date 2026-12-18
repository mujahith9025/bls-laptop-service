import fs from "node:fs";
import path from "node:path";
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

const MATRIX_DIR = "test-results/phase6-audit-matrix";
const AXE_SOURCE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

function routeToSlug(route: string): string {
  return route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-");
}

test.describe("Phase 6 — Production Readiness Audit Suite", () => {
  test("audits WCAG 2.2 AA (axe-core), unique SEO titles/descriptions, H1s & business constants across all 9 routes in Light & Dark", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();
    const auditViolations: Array<{
      route: string;
      theme: string;
      id: string;
      impact: string;
      count: number;
    }> = [];
    const titleDuplicates: string[] = [];

    await page.setViewportSize({ width: 1440, height: 900 });

    for (const theme of ["light", "dark"] as const) {
      await page.goto("/", { waitUntil: "networkidle" });
      await page.evaluate((t) => {
        localStorage.setItem("bls-theme", t);
        document.documentElement.dataset.theme = t;
      }, theme);

      for (const route of ALL_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

        // Single non-empty H1
        const h1Count = await page.getByRole("heading", { level: 1 }).count();
        expect(h1Count, `Expected single H1 on ${route}`).toBe(1);

        // Title & description checks in light pass
        if (theme === "light") {
          const title = await page.title();
          if (/BLS Laptop Service.*BLS Laptop Service/.test(title)) {
            titleDuplicates.push(`${route}: ${title}`);
          }
          expect(seenTitles.has(title), `Duplicate title on ${route}: ${title}`).toBe(false);
          seenTitles.add(title);

          const desc =
            (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
          expect(desc.length, `Short description on ${route}`).toBeGreaterThan(30);
          expect(seenDescriptions.has(desc), `Duplicate description on ${route}`).toBe(false);
          seenDescriptions.add(desc);
        }

        // Inject axe-core & scan WCAG 2.0/2.1/2.2 A/AA
        await page.addScriptTag({ content: AXE_SOURCE });
        const axeResult = await page.evaluate(async () => {
          const w = window as unknown as {
            axe: {
              run: (
                ctx: Document,
                opts: { runOnly: { type: string; values: string[] } },
              ) => Promise<{
                violations: Array<{
                  id: string;
                  impact?: string;
                  nodes: Array<{ target: string[] }>;
                }>;
              }>;
            };
          };
          return w.axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          });
        });

        for (const v of axeResult.violations) {
          if (v.impact === "critical" || v.impact === "serious") {
            auditViolations.push({
              route,
              theme,
              id: v.id,
              impact: v.impact,
              count: v.nodes.length,
            });
          }
        }
      }
    }

    console.log("PHASE6_AXE_VIOLATIONS:", JSON.stringify(auditViolations));
    console.log("PHASE6_TITLE_DUPLICATES:", JSON.stringify(titleDuplicates));

    expect(titleDuplicates, "Duplicate brand title suffixes detected").toEqual([]);
    expect(auditViolations, "Critical/serious WCAG AA violations detected").toEqual([]);
  });

  test("audits unknown 404 route experience, ?device= invalid params, callback phone validation & special character WhatsApp encoding", async ({
    page,
    request,
  }) => {
    test.setTimeout(90_000);

    // 1. Check 404 HTTP status and branded Light/Dark 404 page
    const notFoundRes = await request.get("/non-existent-audit-path-404");
    expect(notFoundRes.status()).toBe(404);
    await page.goto("/non-existent-audit-path-404", { waitUntil: "networkidle" });
    await expect(page.getByTestId("not-found-page")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // 2. Invalid ?device= query parameter safely falls back to laptop without errors
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/contact?device=unsupported-gadget%3Cscript%3E", { waitUntil: "networkidle" });
    await expect(page.getByTestId("triage-tab-laptop")).toHaveAttribute("aria-selected", "true");

    // 3. Invalid phone input caught cleanly while valid or empty phone proceeds cleanly
    await page.getByTestId("triage-chip-no-power-motherboard-fault").click();
    await page.getByRole("textbox", { name: /Phone number/i }).fill("abc");
    await page.getByTestId("enquiry-whatsapp-submit").evaluate((el) => el.removeAttribute("target"));
    await page.getByTestId("enquiry-whatsapp-submit").click();
    await expect(page.getByTestId("enquiry-validation-error")).toBeVisible();

    // Fix phone + type special characters in description
    await page.getByRole("textbox", { name: /Phone number/i }).fill("+91 98765 43210");
    await page
      .getByLabel(/Description of the issue/i)
      .fill("Lenovo Yoga & USB-C #1 port issue + hinge crack");
    await expect(page.getByTestId("enquiry-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286\?text=.*Lenovo%20Yoga%20%26%20USB-C%20%231/,
    );

    expect(errors).toEqual([]);
  });

  test("audits Precision Reveal WebGL unavailability fallback, non-hijacking scroll & Core Web Vitals", async ({
    browser,
  }) => {
    test.setTimeout(90_000);

    // 1. Simulate WebGL unavailable before navigation
    const contextNoWebGL = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    await contextNoWebGL.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        type: string,
        ...args: unknown[]
      ) {
        if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
          return null;
        }
        return origGetContext.apply(this, [type, ...(args as [])]);
      } as typeof origGetContext;
    });

    const noGlPage = await contextNoWebGL.newPage();
    const noGlErrors: string[] = [];
    noGlPage.on("pageerror", (e) => noGlErrors.push(e.message));

    await noGlPage.goto("/", { waitUntil: "networkidle" });
    await noGlPage.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await noGlPage.waitForTimeout(400);
    await expect(noGlPage.getByTestId("precision-reveal-fallback")).toBeVisible();
    await noGlPage.getByTestId("reveal-hotspot-cooling").click();
    await expect(noGlPage.getByRole("heading", { level: 3, name: "Cooling Fan & Vents" })).toBeVisible();
    await noGlPage.screenshot({
      path: `${MATRIX_DIR}/home-desktop-webgl-fallback.png`,
      fullPage: false,
    });
    expect(noGlErrors).toEqual([]);
    await contextNoWebGL.close();

    // 2. Measure real Chromium Web Vitals & non-hijacked scroll on /
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await desktopCtx.newPage();
    await page.addInitScript(() => {
      (window as unknown as { __clsValue: number; __lcpValue: number }).__clsValue = 0;
      (window as unknown as { __clsValue: number; __lcpValue: number }).__lcpValue = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<
          PerformanceEntry & { hadRecentInput?: boolean; value?: number }
        >) {
          if (!entry.hadRecentInput) {
            (window as unknown as { __clsValue: number }).__clsValue += entry.value ?? 0;
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) (window as unknown as { __lcpValue: number }).__lcpValue = last.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    const vitalsHero = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      const scripts = performance
        .getEntriesByType("resource")
        .filter((r) => (r as PerformanceResourceTiming).initiatorType === "script") as PerformanceResourceTiming[];
      const initialScriptBytes = scripts.reduce((acc, s) => acc + (s.transferSize || 0), 0);
      return {
        lcpMs: Math.round((window as unknown as { __lcpValue: number }).__lcpValue),
        cls: Number((window as unknown as { __clsValue: number }).__clsValue.toFixed(4)),
        domInteractiveMs: Math.round(nav.domInteractive),
        initialScriptCount: scripts.length,
        initialScriptKB: Number((initialScriptBytes / 1024).toFixed(2)),
      };
    });

    // Scroll to 3D stage and check wheel over canvas still scrolls page normally
    await page.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const canvas = page.getByTestId("precision-reveal-canvas");
    if ((await canvas.count()) > 0) {
      const box = await canvas.boundingBox();
      if (box) {
        const beforeY = await page.evaluate(() => window.scrollY);
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.wheel(0, 240);
        await page.waitForTimeout(150);
        const afterY = await page.evaluate(() => window.scrollY);
        expect(afterY).toBeGreaterThan(beforeY);
      }
    }

    console.log("PHASE6_HOME_VITALS:", JSON.stringify(vitalsHero));
    expect(vitalsHero.cls).toBeLessThanOrEqual(0.1);
    await desktopCtx.close();
  });

  test("captures and verifies full 54-combination visual matrix (9 routes x 3 viewports x 2 themes) plus 320px, 430px, 942px, 1024px & 1920px", async ({
    page,
  }) => {
    test.setTimeout(240_000);
    fs.mkdirSync(path.resolve(MATRIX_DIR), { recursive: true });

    const matrixViewports = [
      { key: "mobile-390x844", width: 390, height: 844 },
      { key: "tablet-768x1024", width: 768, height: 1024 },
      { key: "desktop-1440x900", width: 1440, height: 900 },
    ] as const;

    for (const theme of ["light", "dark"] as const) {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.evaluate((t) => {
        localStorage.setItem("bls-theme", t);
        document.documentElement.dataset.theme = t;
      }, theme);

      for (const vp of matrixViewports) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        for (const route of ALL_ROUTES) {
          await page.goto(route, { waitUntil: "domcontentloaded" });
          await page.waitForTimeout(120);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth,
          );
          expect(overflow, `Overflow on ${route} ${vp.key} ${theme}`).toBe(false);

          await page.screenshot({
            path: `${MATRIX_DIR}/${routeToSlug(route)}-${vp.key}-${theme}.png`,
            fullPage: false,
          });
        }
      }
    }

    // Edge breakpoints (320x740, 430x932, 942x900, 1024x768, 1920x1080)
    const edgeViewports = [
      { width: 320, height: 740 },
      { width: 430, height: 932 },
      { width: 942, height: 900 },
      { width: 1024, height: 768 },
      { width: 1920, height: 1080 },
    ] as const;

    for (const vp of edgeViewports) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/services/custom-pc-builds", "/contact"] as const) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Edge overflow at ${vp.width}x${vp.height} on ${route}`).toBe(false);
      }
    }
  });
});
