import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR = "test-results/phase5-screenshots";

const SERVICE_ROUTES = [
  { path: "/services/laptop-repair", file: "10-laptop-service-page.png", heading: /Laptop problems\? Let’s get your device back on track/i },
  { path: "/services/desktop-repair", file: "11-desktop-service-page.png", heading: /Reliable desktop support for the work that matters/i },
  { path: "/services/custom-pc-builds", file: "12-custom-pc-page.png", heading: /A PC built around what you need/i },
  { path: "/services/mobile-repair", file: "13-mobile-service-page.png", heading: /Your everyday device deserves careful attention/i },
  { path: "/services/tablet-repair", file: "14-tablet-service-page.png", heading: /Care for the devices that keep you connected/i },
] as const;

test.describe("BLS Laptop Service — Phase 5 Website, Routes, SEO & Visual Review", () => {
  test("verifies homepage 11 sections, EnquiryBuilder validation & WhatsApp formatting, FAQ, and captures section screenshots", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("home-hero")).toBeVisible();
    await page.waitForTimeout(300);

    // Ensure zero heavy WebGL canvas
    await expect(page.locator("canvas")).toHaveCount(0);

    // 1. Homepage Hero
    await page.screenshot({ path: `${SCREENSHOT_DIR}/01-homepage-hero.png` });

    // 2. Homepage Services Section
    const servicesSection = page.getByTestId("home-services");
    await servicesSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await expect(page.getByTestId("service-link-laptop")).toHaveAttribute(
      "href",
      "/services/laptop-repair",
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/02-homepage-services.png` });

    // 3. Precision Reveal & Why BLS (#why-bls & #precision-reveal)
    await page.getByTestId("precision-reveal-preview").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/03-homepage-hardware-experience.png` });

    // 4. How It Works + Quick Enquiry (#triage)
    const triageSection = page.getByTestId("section-triage");
    await triageSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);

    // Test QuickEnquiry validation
    await page.getByTestId("enquiry-whatsapp-submit").evaluate((el) => {
      el.removeAttribute("target");
    });
    await page.getByTestId("enquiry-whatsapp-submit").click();
    await expect(page.getByTestId("enquiry-validation-error")).toBeVisible();

    // Pick Custom PC Build + workload chip + verify wa.me URL updates cleanly
    await page.getByTestId("triage-tab-custom-pc").click();
    await page.getByTestId("triage-chip-gaming-build").click();
    await expect(page.getByTestId("enquiry-validation-error")).toHaveCount(0);
    await expect(page.getByTestId("enquiry-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286\?text=.*Custom%20PC%20Builds.*Gaming%20build/,
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/04-homepage-why-bls-triage.png` });

    // 5-6. Trust Snapshot & Location Section (#visit)
    await page.getByTestId("home-trust-location").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await expect(page.getByTestId("section-trust")).toContainText("4.9 / 5 (84)");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/05-homepage-enquiry-process.png` });
    await expect(page.getByTestId("visit-directions-cta")).toHaveAttribute("href", /google\.com\/maps/);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/06-homepage-location.png` });

    // 7. FAQ Section (#faq) — verify interactive accordion expand/collapse
    await page.getByTestId("section-faq").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const customPcFaq = page.getByTestId("faq-trigger-custom-pc-enquiry");
    await expect(customPcFaq).toHaveAttribute("aria-expanded", "false");
    await customPcFaq.click();
    await expect(customPcFaq).toHaveAttribute("aria-expanded", "true");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/07-homepage-faq.png` });

    // 8. Final CTA
    await page.getByTestId("section-final-cta").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/08-homepage-final-cta.png` });

    // 9. Footer
    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/09-homepage-footer.png` });

    expect(errors).toEqual([]);
  });

  test("verifies all dedicated service, about, contact routes, SEO endpoints, and captures page screenshots", async ({
    page,
    request,
  }) => {
    test.setTimeout(120_000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });

    // SEO technical endpoints
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapBody = await sitemapRes.text();
    expect(sitemapBody).toContain("/services/laptop-repair");
    expect(sitemapBody).toContain("/services/custom-pc-builds");
    expect(sitemapBody).toContain("/contact");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Allow: /");
    expect(robotsBody).not.toContain("localhost");

    // All Services Directory (/services)
    await page.goto("/services", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /Technology care, built around your needs/i,
    );
    await expect(page.locator("canvas")).toHaveCount(0);

    // 10-14: Each dedicated Service Page
    for (const svc of SERVICE_ROUTES) {
      await page.goto(svc.path, { waitUntil: "networkidle" });
      await expect(page.getByRole("heading", { level: 1 })).toContainText(svc.heading);
      await expect(page.getByTestId("service-whatsapp-cta")).toHaveAttribute(
        "href",
        /https:\/\/wa\.me\/919789860286/,
      );
      await expect(page.locator("canvas")).toHaveCount(0);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
      await page.screenshot({ path: `${SCREENSHOT_DIR}/${svc.file}` });
    }

    // 15. About page
    await page.goto("/about", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /Technology deserves a second life/i,
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/15-about-page.png` });

    // 16. Contact page with ?device=desktop query prefill
    await page.goto("/contact?device=desktop", { waitUntil: "networkidle" });
    await expect(page.getByTestId("triage-tab-desktop")).toHaveAttribute("aria-selected", "true");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/16-contact-page.png` });

    expect(errors).toEqual([]);
  });

  test("verifies mobile homepage, mobile nav drawer, sticky bar, and multi-viewport overflow", async ({
    page,
  }) => {
    test.setTimeout(90_000);

    // 17. Mobile Homepage (390x844)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("home-hero")).toBeVisible();
    await page.waitForTimeout(300);
    await expect(page.getByTestId("mobile-action-bar")).toBeVisible();

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(mobileOverflow).toBe(false);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/17-mobile-homepage.png` });

    // 18. Mobile Navigation Drawer (390x844)
    await page.getByTestId("mobile-menu-toggle").click();
    await expect(page.getByTestId("mobile-nav-drawer")).toBeVisible();
    await page.screenshot({ path: `${SCREENSHOT_DIR}/18-mobile-navigation.png` });
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("mobile-nav-drawer")).toHaveCount(0);

    // Check Tablet (768x1024) & Laptop (1280x800) overflow across routes
    for (const vp of [
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/services", "/services/custom-pc-builds", "/contact"]) {
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Overflow at ${vp.width}x${vp.height} on ${route}`).toBe(false);
      }
    }
  });

  test("verifies homepage ARIA headings, reveal-to-enquiry prefill funnel, secondary WhatsApp CTA, and on-demand map", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("precision-reveal-preview")).toBeVisible();

    // 1. Select Cooling Fan & Vents in Precision Reveal
    await page.getByTestId("reveal-tab-cooling").click();
    await expect(page.getByTestId("reveal-tab-cooling")).toHaveAttribute("aria-selected", "true");

    // 2. All homepage section aria-labelledby target IDs resolve cleanly
    for (const headingId of [
      "hero-heading",
      "services-heading",
      "why-bls-heading",
      "process-heading",
      "precision-reveal-heading",
      "location-heading",
      "faq-heading",
      "final-cta-heading",
    ]) {
      await expect(page.locator(`#${headingId}`)).toHaveCount(1);
    }

    // 3. Secondary WhatsApp CTA exists in Location section
    await expect(page.getByTestId("visit-secondary-whatsapp")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/918428186305/,
    );

    // 4. Precision Reveal prefill CTA populates #triage QuickEnquiry cleanly
    await page.getByTestId("reveal-prefill-enquiry").click();
    await expect(page.getByTestId("triage-tab-laptop")).toHaveAttribute("aria-selected", "true");
    await expect(page.getByTestId("triage-chip-overheating-loud-fan")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByTestId("enquiry-prepared-status")).toBeVisible();

    // 5. Real workshop photos, live IST status badge & on-demand map
    await expect(page.getByTestId("workshop-status-pill").first()).toBeVisible();
    await expect(page.getByTestId("workshop-gallery")).toBeVisible();
    await page.getByTestId("load-workshop-map-btn").click();
    await expect(page.locator("[data-testid='workshop-map-card'] iframe")).toBeVisible();

    // 6. Dedicated Custom PC Configurator on /services/custom-pc-builds
    await page.goto("/services/custom-pc-builds", { waitUntil: "networkidle" });
    await expect(page.getByTestId("custom-pc-configurator")).toBeVisible();
    await expect(page.getByTestId("custom-pc-whatsapp-submit")).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/919789860286\?text=.*Custom%20PC%20Builds/,
    );
  });
});
