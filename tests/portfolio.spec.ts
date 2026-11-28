import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/ASUS/.gemini/antigravity/brain/f7005ba5-1b52-4237-a0ce-dbcd3412c40d";

function rectsOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number }
): boolean {
  return !(
    a.x + a.width <= b.x ||
    b.x + b.width <= a.x ||
    a.y + a.height <= b.y ||
    b.y + b.height <= a.y
  );
}

test.describe("PRD v2.3 — Synced ID/EN Copywriting, Restored Compact Skills, Speed-Dial & HRD QA", () => {
  test("Desktop 1440x900: ID/EN Language Consistency, Restored 3-Col Skills, Speed-Dial & Zero Footer Overlap", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Default Indonesian 100% Consistency Check (Navbar + Hero)
    const navLinks = page.locator('header nav[aria-label="Primary navigation"] a');
    await expect(navLinks).toHaveText([
      "Beranda",
      "Tentang",
      "Keahlian",
      "Proyek",
      "Kontak",
    ]);
    await expect(page.locator("#hero-heading")).toContainText("Saya Bagas Pratama");
    await expect(page.locator("#home")).toContainText("Lihat Karya Terbaik");
    await expect(page.locator("#home")).toContainText("Unduh CV");

    // Single 48x48px Speed-Dial FAB default closed state
    const canvas = page.getByTestId("galaxy-canvas");
    const fab = page.getByTestId("bg-mode-fab");
    await expect(canvas).toHaveAttribute("data-mode", "galaxy");
    await expect(fab).toBeVisible();
    await expect(fab).toHaveAttribute("aria-haspopup", "menu");
    await expect(fab).toHaveAttribute("aria-expanded", "false");
    await expect(fab).toHaveAttribute("data-active-mode", "galaxy");
    await expect(page.getByRole("menu")).toHaveCount(0);

    const fabBoxTop = await fab.boundingBox();
    expect(fabBoxTop).not.toBeNull();
    expect(Math.round(fabBoxTop!.width)).toBe(48);
    expect(Math.round(fabBoxTop!.height)).toBe(48);

    // 2. Speed-Dial expand -> select Calm -> auto-collapse & morph -> Escape & outside-click -> back to Galaxy
    await fab.click();
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expect(fab).toHaveAttribute("aria-expanded", "true");
    await expect(menu.getByRole("menuitemradio")).toHaveCount(3);
    await menu.getByRole("menuitemradio", { name: "Calm" }).click();
    await expect(canvas).toHaveAttribute("data-mode", "calm");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(fab).toHaveAttribute("data-active-mode", "calm");

    await fab.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);

    await fab.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.mouse.click(200, 200);
    await expect(page.getByRole("menu")).toHaveCount(0);

    await fab.click();
    await page.getByRole("menuitemradio", { name: "Galaxy" }).click();
    await expect(canvas).toHaveAttribute("data-mode", "galaxy");

    // 3. Restored Compact 3-Column Skills Section Verification
    const skillsSection = page.locator("#skills");
    await page.evaluate(() => {
      document.getElementById("skills")?.scrollIntoView({ block: "start" });
    });
    await page.waitForTimeout(320);

    await expect(navLinks.nth(2)).toHaveAttribute("aria-current", "true");
    await expect(skillsSection.locator("#skills-heading")).toHaveText("Keahlian Teknis");

    const skillTabs = skillsSection.getByRole("tab");
    await expect(skillTabs).toHaveText(["Semua", "Frontend", "Backend", "Alat"]);
    await expect(skillsSection.locator("article")).toHaveCount(12);

    // Zero "%" ratings
    const skillsText = await skillsSection.innerText();
    expect(skillsText).not.toMatch(/\b\d{1,3}%\b/);

    await page.screenshot({ path: `${SCREENSHOT_DIR}/v23-skills-reverted.png`, fullPage: false });

    // Filter switching works cleanly
    await skillTabs.nth(1).click();
    await expect(skillsSection.locator("article")).toHaveCount(4);
    await skillTabs.nth(0).click();
    await expect(skillsSection.locator("article")).toHaveCount(12);

    // 4. Synced Bilingual Toggle (ID -> EN -> ID): 100% UI translates cleanly
    const langToggle = page.getByTestId("lang-toggle");
    await langToggle.click();
    await page.waitForTimeout(220);

    await expect(navLinks).toHaveText([
      "Home",
      "About",
      "Skills",
      "Projects",
      "Contact",
    ]);
    await expect(page.locator("#hero-heading")).toContainText("I'm Bagas Pratama");
    await expect(page.locator("#home")).toContainText("Explore My Work");
    await expect(skillsSection.locator("#skills-heading")).toHaveText("My Skills");
    await expect(skillTabs).toHaveText(["All", "Frontend", "Backend", "Tools"]);
    await expect(page.locator("#contact")).toContainText("Send a Message");

    // Switch back to ID
    await langToggle.click();
    await expect(navLinks.nth(0)).toHaveText("Beranda");

    // 5. Project Showcase: Specific role metadata + STAR Modal works
    const projectsSection = page.locator("#projects");
    await projectsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(240);
    await expect(projectsSection.locator("article").first()).toContainText("2025");
    await projectsSection.locator("button", { hasText: "Lihat Studi Kasus" }).first().click();
    await expect(page.getByRole("dialog")).toContainText("01. Situasi");
    await expect(page.getByRole("dialog")).toContainText("04. Hasil & Dampak");
    await page.keyboard.press("Escape");

    // 6. Contact Copy Email -> Top-Right Toast (no collision with bottom-right FAB)
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.waitForTimeout(240);
    await page.getByRole("button", { name: /Salin Email/i }).click();
    const toastEl = page.getByText(/Email berhasil disalin/i);
    await expect(toastEl).toBeVisible();
    const toastBox = await toastEl.boundingBox();
    expect(toastBox).not.toBeNull();
    expect(toastBox!.y).toBeLessThan(260);

    // 7. Footer: Mathematically assert ZERO overlap between FAB and every footer link/button
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(240);
    const fabBoxBottom = await fab.boundingBox();
    expect(fabBoxBottom).not.toBeNull();

    const footerActions = page.locator("footer a, footer button");
    const footerCount = await footerActions.count();
    expect(footerCount).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < footerCount; i++) {
      const linkBox = await footerActions.nth(i).boundingBox();
      expect(linkBox).not.toBeNull();
      expect(rectsOverlap(fabBoxBottom!, linkBox!)).toBe(false);
    }

    expect(consoleErrors).toEqual([]);
  });

  test("Mobile 375x812: Reduced Motion auto-Calm, Visible Skills Heading, Zero Overflow & Zero Footer Overlap", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    const canvas = page.getByTestId("galaxy-canvas");
    const fab = page.getByTestId("bg-mode-fab");
    await expect(canvas).toHaveAttribute("data-mode", "calm");
    await expect(fab).toHaveAttribute("data-active-mode", "calm");

    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    await page.evaluate(() => {
      document.getElementById("skills")?.scrollIntoView({ block: "start" });
    });
    await page.waitForTimeout(260);
    await expect(page.locator("#skills-heading")).toBeVisible();
    const headingOpacity = await page
      .locator("#skills-heading")
      .evaluate((el) => getComputedStyle(el.parentElement!).opacity);
    expect(Number(headingOpacity)).toBe(1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(220);
    const fabBox = await fab.boundingBox();
    expect(fabBox).not.toBeNull();

    const footerActions = page.locator("footer a, footer button");
    const count = await footerActions.count();
    for (let i = 0; i < count; i++) {
      const box = await footerActions.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(rectsOverlap(fabBox!, box!)).toBe(false);
    }
  });

  test("Static ATS CV PDF (< 5 MB), Server-Side NDA Gate & OpenGraph PNG", async ({
    page,
    request,
  }) => {
    await page.goto("/projects/enterprise-treasury-platform", { waitUntil: "networkidle" });
    expect(await page.content()).not.toContain("Maker-Checker-Approver");
    await page.fill("#nda-access-code", "HRD-2026");
    await page.getByRole("button", { name: /Buka Studi Kasus/i }).click();
    await expect(page.locator("#problem")).toBeVisible({ timeout: 10_000 });

    const pdfRes = await request.get("/CV-Bagas-Pratama-Web-Developer.pdf");
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()["content-type"]).toContain("application/pdf");
    const buf = await pdfRes.body();
    expect(buf.byteLength).toBeGreaterThan(1000);
    expect(buf.byteLength).toBeLessThan(5 * 1024 * 1024);
    expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");

    const ogRes = await request.get("/opengraph-image");
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()["content-type"]).toContain("image/png");
  });
});
