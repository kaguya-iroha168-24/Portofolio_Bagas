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

test.describe("PRD v2.2 — Collapsible Single-Icon Speed-Dial, Zero Overlap & Full HRD QA", () => {
  test("Desktop 1440x900: Single-Icon Speed-Dial exact expand/collapse/morph, Zero Footer Overlap, Top-Right Toast & STAR/CV Modals", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Default Closed State: Single 48x48px Speed-Dial FAB showing Galaxy mode, menu closed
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

    // Simulate subtle cursor constellation & empty-space click burst
    await page.mouse.move(420, 290, { steps: 5 });
    await page.mouse.click(240, 250);
    await page.waitForTimeout(240);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v22-hero-fab-closed.png`, fullPage: false });

    // 2. Click Single FAB -> Expands 3 Vertical Options above FAB (Galaxy, Warp, Calm)
    await fab.click();
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expect(fab).toHaveAttribute("aria-expanded", "true");
    const options = menu.getByRole("menuitemradio");
    await expect(options).toHaveCount(3);
    await expect(options.nth(0)).toHaveAttribute("aria-checked", "true");
    await page.waitForTimeout(220);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v22-fab-expanded.png`, fullPage: false });

    // 3. Select Calm (Moon) -> Mode switches, menu AUTO-COLLAPSES, single FAB morphs to Calm
    await menu.getByRole("menuitemradio", { name: "Calm" }).click();
    await expect(canvas).toHaveAttribute("data-mode", "calm");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(fab).toHaveAttribute("aria-expanded", "false");
    await expect(fab).toHaveAttribute("data-active-mode", "calm");
    await expect(fab).toHaveAttribute("aria-label", /Calm/);

    // 4. Open again & verify Escape closes; open again & verify outside click closes
    await fab.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);

    await fab.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.mouse.click(200, 200);
    await expect(page.getByRole("menu")).toHaveCount(0);

    // Switch back to Galaxy for visual verification
    await fab.click();
    await page.getByRole("menuitemradio", { name: "Galaxy" }).click();
    await expect(canvas).toHaveAttribute("data-mode", "galaxy");

    // 5. Scroll to Contact -> Copy Email triggers Top-Right Toast (no collision with bottom-right FAB)
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.getByRole("button", { name: /Salin Email/i }).click();
    const toastEl = page.getByText(/Email berhasil disalin/i);
    await expect(toastEl).toBeVisible();
    const toastBox = await toastEl.boundingBox();
    expect(toastBox).not.toBeNull();
    expect(toastBox!.y).toBeLessThan(260); // Top-right area, well above bottom FAB!

    // 6. Scroll to Footer -> Mathematically assert ZERO overlap between FAB and every footer link/button
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(260);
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
    await page.screenshot({ path: `${SCREENSHOT_DIR}/v22-footer-zero-overlap.png`, fullPage: false });

    // 7. Verify 4-block STAR Modal & CV Modal still work cleanly
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.locator("#projects button", { hasText: "Lihat Studi Kasus" }).first().click();
    await expect(page.getByRole("dialog")).toContainText("01. Situation");
    await expect(page.getByRole("dialog")).toContainText("04. Result & Impact");
    await page.keyboard.press("Escape");

    // 8. Verify Skills has zero "%" subjective bars
    const skillsText = await page.locator("#skills").innerText();
    expect(skillsText).not.toMatch(/\b\d{2,3}%\b/);

    expect(consoleErrors).toEqual([]);
  });

  test("Mobile 390x844: Reduced Motion auto-Calm, Zero Horizontal Overflow & Zero Footer Overlap", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    const canvas = page.getByTestId("galaxy-canvas");
    const fab = page.getByTestId("bg-mode-fab");
    await expect(canvas).toHaveAttribute("data-mode", "calm");
    await expect(fab).toHaveAttribute("data-active-mode", "calm");

    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    // Scroll to bottom and verify ZERO overlap on 390px mobile footer too
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(200);
    const fabBox = await fab.boundingBox();
    expect(fabBox).not.toBeNull();

    const footerActions = page.locator("footer a, footer button");
    const count = await footerActions.count();
    for (let i = 0; i < count; i++) {
      const box = await footerActions.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(rectsOverlap(fabBox!, box!)).toBe(false);
    }

    await page.screenshot({ path: `${SCREENSHOT_DIR}/v22-mobile-footer-390.png`, fullPage: false });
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
