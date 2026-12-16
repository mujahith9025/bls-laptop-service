import { expect, test } from "@playwright/test";

const MOBILE_WIDTHS = [320, 360, 375, 390, 430] as const;
const DESKTOP_WIDTHS = [
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
] as const;

const PUBLIC_ROUTES = [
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

test.describe("Phase 6 — Cross-Browser, Security Headers & Multi-Viewport Verification", () => {
  test("verifies security response headers, zero localhost leakage, all 9 routes, interactive controls & console cleanliness", async ({
    page,
    request,
    browserName,
  }) => {
    test.setTimeout(90_000);
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    // Check HTTP security headers on live production response
    const rootRes = await request.get("/");
    expect(rootRes.status()).toBe(200);
    const headers = rootRes.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["x-powered-by"]).toBeUndefined();

    // Check all 9 public routes load cleanly with zero localhost canonical/JSON-LD leaks
    for (const route of PUBLIC_ROUTES) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const renderedVisibleAndSchema = await page.evaluate(() => {
        const jsonLd = Array.from(
          document.querySelectorAll('script[type="application/ld+json"]'),
        )
          .map((s) => s.textContent ?? "")
          .join(" ");
        const canonical =
          document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
        const bodyText = document.body.innerText ?? "";
        const hrefs = Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href") ?? "")
          .join(" ");
        return `${jsonLd} ${canonical} ${bodyText} ${hrefs}`;
      });
      expect(
        renderedVisibleAndSchema,
        `Unexpected localhost in links/schema/content of ${route}`,
      ).not.toContain("localhost:3000");
    }

    // Verify interactive FAQ, Triage EnquiryBuilder & Contact Actions across browser engines
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByTestId("triage-tab-mobile").click();
    await page.getByTestId("triage-chip-display-or-touch-issue").click();
    await expect(page.getByTestId("enquiry-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286\?text=.*Mobile%20Services/,
    );

    const faqTrigger = page.getByTestId("faq-trigger-workshop-location");
    await faqTrigger.click();
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "true");

    // Verify Anatomy HTML tabs remain usable regardless of engine WebGL limits
    await page.getByTestId("anatomy-tab-storage").click();
    await expect(page.getByRole("heading", { level: 3, name: "SSD & Storage" })).toBeVisible();

    expect(pageErrors, `Page errors on ${browserName}`).toEqual([]);
    expect(consoleErrors, `Console errors on ${browserName}`).toEqual([]);
  });

  test("verifies zero horizontal overflow across narrow mobile (320px-430px) and desktop (768px-1920px)", async ({
    page,
  }) => {
    test.setTimeout(90_000);

    for (const width of MOBILE_WIDTHS) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of ["/", "/services/laptop-repair", "/contact"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Mobile overflow at ${width}px on ${route}`).toBe(false);
      }
      // Verify MobileActionBar buttons remain unclipped inside narrow widths
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await expect(page.getByTestId("mobile-action-bar")).toBeVisible();
    }

    for (const vp of DESKTOP_WIDTHS) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/services", "/about", "/contact"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Overflow at ${vp.width}x${vp.height} on ${route}`).toBe(false);
      }
    }
  });
});
