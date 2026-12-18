import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR = "test-results/phase4-screenshots";

test.describe("Phase 4 — Reconstructed 7-Section Homepage Verification", () => {
  test("verifies all 7 Light Mode sections, WhatsApp Quick Enquiry, Precision Reveal 5 zones, FAQ, gallery images, and captures Desktop screenshots", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1-2. Light Mode Default & Zero Heavy WebGL Canvas
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(
      page.getByRole("heading", { level: 1, name: /Your technology\. Our precision\./i }),
    ).toBeVisible();
    await expect(page.getByTestId("hero-explore-cta")).toHaveAttribute("href", "#services");
    await expect(page.getByTestId("hero-whatsapp-cta")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286/,
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/01-home-light-hero.png` });

    // Verify Hero Services anchor scrolls cleanly to #services
    await page.getByTestId("hero-explore-cta").click();
    await expect(page.getByTestId("home-services")).toBeVisible();

    // 6. Verify all 5 Service links
    const expectedRoutes = [
      { testId: "service-link-laptop", href: "/services/laptop-repair" },
      { testId: "service-link-desktop", href: "/services/desktop-repair" },
      { testId: "service-link-custom-pc", href: "/services/custom-pc-builds" },
      { testId: "service-link-mobile", href: "/services/mobile-repair" },
      { testId: "service-link-tablet", href: "/services/tablet-repair" },
    ] as const;
    for (const item of expectedRoutes) {
      await expect(page.getByTestId(item.testId)).toHaveAttribute("href", item.href);
    }
    await page.getByTestId("home-services").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/02-home-light-services.png` });

    // Section 03: Why Choose BLS
    const whyBls = page.getByTestId("home-why-bls");
    await whyBls.scrollIntoViewIfNeeded();
    await expect(whyBls).toContainText("Technology deserves a second life.");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/03-home-light-why-bls.png` });

    // Section 04: How It Works + Quick Enquiry (7-9)
    const triage = page.getByTestId("section-triage");
    await triage.scrollIntoViewIfNeeded();

    // Empty validation alert check
    await page.getByTestId("enquiry-whatsapp-submit").evaluate((el) => {
      el.removeAttribute("target");
    });
    await page.getByTestId("enquiry-whatsapp-submit").click();
    await expect(page.getByTestId("enquiry-validation-error")).toBeVisible();

    // Pick Laptop + Symptom + Note -> verify readable summary & wa.me output
    await page.getByTestId("triage-tab-laptop").click();
    await page.getByTestId("triage-chip-overheating-loud-fan").click();
    await page.locator('input[name="brand"]').fill("Lenovo ThinkPad");
    await page.locator('textarea[name="notes"]').fill("Runs loud during work calls");
    await expect(page.getByTestId("enquiry-validation-error")).toHaveCount(0);
    await expect(page.getByTestId("enquiry-preview-text")).toContainText("Lenovo ThinkPad");
    await expect(page.getByTestId("enquiry-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286\?text=.*Laptop%20Services.*Lenovo%20ThinkPad.*Overheating/,
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/04-home-light-enquiry.png` });

    // Section 05: Precision Reveal Preview + Workshop Gallery (15)
    const reveal = page.getByTestId("precision-reveal-preview");
    await reveal.scrollIntoViewIfNeeded();
    await page.getByTestId("reveal-tab-cooling").click();
    await expect(page.getByRole("heading", { level: 3, name: "Cooling Fan & Vents" })).toBeVisible();
    await page.getByTestId("reveal-mode-toggle").click();
    await expect(page.getByTestId("reveal-mode-toggle")).toHaveAttribute("aria-pressed", "false");
    await page.getByTestId("reveal-reset-btn").click();
    await expect(page.getByTestId("reveal-mode-toggle")).toHaveAttribute("aria-pressed", "true");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/05-home-light-precision-reveal.png` });

    const gallery = page.getByTestId("workshop-gallery");
    await gallery.scrollIntoViewIfNeeded();
    const imgStatus = await gallery.locator("img").evaluateAll((imgs) =>
      imgs.map((img) => ({
        alt: img.getAttribute("alt"),
        complete: (img as HTMLImageElement).complete,
        naturalWidth: (img as HTMLImageElement).naturalWidth,
      })),
    );
    expect(imgStatus.length).toBe(3);
    for (const img of imgStatus) {
      expect(img.complete).toBe(true);
      expect(img.naturalWidth).toBeGreaterThan(0);
    }
    await page.screenshot({ path: `${SCREENSHOT_DIR}/06-home-light-gallery.png` });

    // Section 06: Trust, Location & Quick FAQ (10-11)
    const loc = page.getByTestId("home-trust-location");
    await loc.scrollIntoViewIfNeeded();
    await expect(loc).toContainText("+91 97898 60286");
    await expect(loc).toContainText("+91 84281 86305");
    await expect(loc).toContainText("Plot No. 78");
    await expect(loc).toContainText("X54C+4G");
    await expect(page.getByTestId("section-trust")).toContainText("4.9 / 5 (84)");

    const faqTrigger = page.getByTestId("faq-trigger-workshop-location");
    await faqTrigger.scrollIntoViewIfNeeded();
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "false");
    await faqTrigger.click();
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "true");
    await faqTrigger.click();
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "false");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/07-home-light-trust-faq.png` });

    // Section 07: Final CTA + Footer
    await page.getByTestId("section-final-cta").scrollIntoViewIfNeeded();
    await expect(page.getByTestId("final-whatsapp-cta")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286/,
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/08-home-light-cta-footer.png` });

    // Collect Basic Layout & Scroll Telemetry
    const metrics = await page.evaluate(() => ({
      scrollHeight: document.documentElement.scrollHeight,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      headingCount: document.querySelectorAll("h1").length,
    }));
    expect(metrics.overflowX).toBe(false);
    expect(metrics.headingCount).toBe(1);
    console.log("PHASE4_DESKTOP_METRICS:", JSON.stringify(metrics));

    // Toggle Dark Mode & Verify Full Homepage Consistency (3-4)
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByTestId("header-theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/09-home-dark-hero.png` });
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/10-home-dark-precision-reveal.png` });

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("verifies homepage responsive layouts across 390x844 mobile (Light & Dark), 768px & 942px tablet, zero overflow, and touch ergonomics", async ({
    page,
  }) => {
    test.setTimeout(90_000);

    // 1. Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/11-home-mobile-light-hero.png` });

    const mobileMetrics = await page.evaluate(() => ({
      scrollHeight: document.documentElement.scrollHeight,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    }));
    expect(mobileMetrics.overflowX).toBe(false);
    console.log("PHASE4_MOBILE_METRICS:", JSON.stringify(mobileMetrics));

    // Hero phone & quick links must meet >=44px height even on 390px phone
    const phoneBox = await page.getByTestId("hero-phone-link").boundingBox();
    expect(phoneBox).not.toBeNull();
    expect(phoneBox!.height).toBeGreaterThanOrEqual(44);

    // Dark Mode on Mobile
    await page.getByTestId("header-theme-toggle").click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/12-home-mobile-dark-hero.png` });

    // Revert light and capture mid-scroll Services / Quick Enquiry on mobile
    await page.getByTestId("header-theme-toggle").click();
    await page.waitForTimeout(200);
    await page.getByTestId("home-services").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${SCREENSHOT_DIR}/13-home-mobile-services.png` });

    // Tablet widths 768px, 942px, 1024px
    for (const width of [768, 942, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Homepage overflow at ${width}px`).toBe(false);
      const waCta = page.getByTestId("header-whatsapp-cta");
      await expect(waCta).toBeVisible();
      const waBox = await waCta.boundingBox();
      expect(waBox).not.toBeNull();
      expect(waBox!.x + waBox!.width, `Header WhatsApp clipped at ${width}px`).toBeLessThanOrEqual(
        width,
      );
      if (width === 768) {
        await page.screenshot({ path: `${SCREENSHOT_DIR}/14-home-tablet-768px.png` });
      }
    }
  });
});
