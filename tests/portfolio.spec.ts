import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/ASUS/.gemini/antigravity/brain/f7005ba5-1b52-4237-a0ce-dbcd3412c40d";

test.describe("PRD v2.0 — Minimalist Dark, Simple & HRD-Ready QA", () => {
  test("Desktop 1440x900: Minimal Navbar (5 links), Ultra-Clean Centered Hero, Zero Bloat, Zero Console Errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // PRD v2.0 S1: Exactly 5 clean single-line text nav links, no cluttered toggle buttons
    const desktopNavLinks = page.locator('header nav[aria-label="Primary navigation"] a');
    await expect(desktopNavLinks).toHaveCount(5);
    await expect(desktopNavLinks).toHaveText(["Home", "About", "Skills", "Projects", "Contact"]);

    // PRD v2.0 S2 & §4.4: Centered Hero, no KPI stat cards (<dl>), no sidebar (<aside>)
    await expect(page.locator("#home dl")).toHaveCount(0);
    await expect(page.locator("#home aside")).toHaveCount(0);

    const heroHeading = page.locator("#hero-heading");
    const exploreBtn = page.locator("#home a", { hasText: "Explore My Work" });
    const cvBtn = page.locator("#home a", { hasText: "Unduh CV" });
    const scrollCue = page.locator("#home a", { hasText: "Scroll" });

    for (const loc of [heroHeading, exploreBtn, cvBtn, scrollCue]) {
      await expect(loc).toBeVisible();
      const box = await loc.boundingBox();
      expect(box).not.toBeNull();
      expect((box?.y ?? 9999) + (box?.height ?? 0)).toBeLessThanOrEqual(900);
    }

    // Zero horizontal overflow
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    // JSON-LD Person schema
    const ldJsonText = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ldJsonText).toContain('"@type":"Person"');

    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-desktop-hero.png`, fullPage: false });

    // PRD v2.0 S3: About Me (2-column, 3 pillars, Pengalaman & CV Modal)
    await page.locator("#about").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await expect(page.locator("#about article")).toHaveCount(3);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-desktop-about.png`, fullPage: false });

    await page.getByRole("button", { name: /Pengalaman & CV/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText("PT Nusa Niaga Digital");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-modal-experience.png`, fullPage: false });
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // PRD v2.0 S4: My Skills (Filterable 3-col grid, ZERO percentage bars)
    await page.locator("#skills").scrollIntoViewIfNeeded();
    const skillsText = await page.locator("#skills").innerText();
    expect(skillsText).not.toMatch(/\b\d{2,3}%\b/);
    await expect(page.locator("#skills article")).toHaveCount(12);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-desktop-skills.png`, fullPage: false });

    await page.getByRole("tab", { name: "Frontend" }).click();
    await expect(page.locator("#skills article")).toHaveCount(4);
    await page.getByRole("tab", { name: "Backend" }).click();
    await expect(page.locator("#skills article")).toHaveCount(4);
    await page.getByRole("tab", { name: "Tools" }).click();
    await expect(page.locator("#skills article")).toHaveCount(4);
    await page.getByRole("tab", { name: "All" }).click();
    await expect(page.locator("#skills article")).toHaveCount(12);

    // PRD v2.0 S5: Project Showcase (3-col 6 cards, 16:9 valid images, STAR Modal)
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await expect(page.locator("#projects article")).toHaveCount(6);
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("#projects img")).every(
        (img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0
      )
    );
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-desktop-projects.png`, fullPage: false });

    await page.locator("#projects button", { hasText: "Lihat Detail" }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText("Masalah");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-modal-project.png`, fullPage: false });
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // PRD v2.0 S7: Contact Me (Copy Email toast + exact 3-field form submission)
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: /Salin Email/i }).click();
    await expect(page.getByText(/Email berhasil disalin/i)).toBeVisible();

    await page.fill("#contact-name", "Rina HRD — TechCorp");
    await page.fill("#contact-email", "rina@techcorp.id");
    await page.fill(
      "#contact-message",
      "Halo Bagas, kami ingin menjadwalkan interview teknis minggu depan."
    );
    await page.getByRole("button", { name: /Send Message/i }).click();
    await expect(page.locator('#contact [role="status"]')).toContainText(/Terima kasih/i);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-desktop-contact.png`, fullPage: false });

    expect(consoleErrors).toEqual([]);
  });

  test("Mobile 390x844: Centered Hero above the fold, zero horizontal overflow & hamburger drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    for (const loc of [
      page.locator("#hero-heading"),
      page.locator("#home a", { hasText: "Explore My Work" }),
      page.locator("#home a", { hasText: "Unduh CV" }),
    ]) {
      const box = await loc.boundingBox();
      expect(box).not.toBeNull();
      expect((box?.y ?? 9999) + (box?.height ?? 0)).toBeLessThanOrEqual(844);
    }

    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    await page.screenshot({ path: `${SCREENSHOT_DIR}/v2-mobile-hero-390.png`, fullPage: false });

    await page.getByRole("button", { name: /Buka menu navigasi/i }).click();
    await expect(page.locator("#mobile-nav-drawer a")).toHaveCount(5);
  });

  test("Deep Case Study /projects/[slug], Server-Side NDA Gate, /resume, Static CV PDF & OG Image", async ({
    page,
    request,
  }) => {
    // 1. Deep Case Study page
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/b2b-procurement-checkout", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText("41%");
    await expect(page.locator("#before-after-range")).toBeVisible();

    // 2. Server-Side NDA unlock
    await page.goto("/projects/enterprise-treasury-platform", { waitUntil: "networkidle" });
    expect(await page.content()).not.toContain("Maker-Checker-Approver");
    await page.fill("#nda-access-code", "WRONG");
    await page.getByRole("button", { name: /Buka Studi Kasus/i }).click();
    await expect(page.locator('main [role="alert"]')).toBeVisible();
    await page.fill("#nda-access-code", "HRD-2026");
    await page.getByRole("button", { name: /Buka Studi Kasus/i }).click();
    await expect(page.locator("#problem")).toBeVisible({ timeout: 10_000 });

    // 3. Printable /resume
    await page.goto("/resume", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText("Bagas Pratama");

    // 4. Static public CV PDF + API PDFs (< 5 MB, valid %PDF-)
    for (const url of [
      "/CV-Bagas-Pratama-Web-Developer.pdf",
      "/api/pdf/cv?lang=id",
      "/api/pdf/portfolio?lang=id",
    ]) {
      const res = await request.get(url);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("application/pdf");
      const buf = await res.body();
      expect(buf.byteLength).toBeGreaterThan(1000);
      expect(buf.byteLength).toBeLessThan(5 * 1024 * 1024);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }

    // 5. OpenGraph PNG
    const ogRes = await request.get("/opengraph-image");
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()["content-type"]).toContain("image/png");
  });
});
