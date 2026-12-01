import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SCREENSHOT_DIR =
  "C:/Users/ASUS/.gemini/antigravity/brain/f7005ba5-1b52-4237-a0ce-dbcd3412c40d";

test.describe("PRDPortofolio.md — Flagship Portfolio Full E2E, Visual & A11y QA", () => {
  test("Desktop 1440x900: Full Act 0-7 Flow, Dark->Light Navbar Morph, Z-Index over Spotify, Sub-pages & Axe A11y", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        // Ignore third-party Spotify network noise in isolated test environments
        const txt = msg.text();
        if (!txt.includes("spotify.com")) {
          consoleErrors.push(txt);
        }
      }
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // Dismiss preloader quickly via Skip button if still visible
    const skipBtn = page.getByRole("button", { name: /Skip/i });
    if (await skipBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
      await skipBtn.click();
    }
    await expect(page.getByTestId("preloader-overlay")).toHaveCount(0, { timeout: 4000 });

    // 1. Act 1: Hero Section + Starfield + Full-Bleed 3D Lanyard (from top: 0 across full width)
    await expect(page.locator("#hero-heading")).toContainText("Welcome to");
    await expect(page.locator("#hero-heading")).toContainText("My Portfolio");
    await expect(page.getByTestId("starfield-canvas")).toBeVisible();
    const lanyardBox = await page.getByTestId("lanyard-3d-container").boundingBox();
    expect(lanyardBox).not.toBeNull();
    expect(lanyardBox!.y).toBeLessThanOrEqual(2);
    expect(lanyardBox!.width).toBeGreaterThanOrEqual(1400);

    const navbar = page.getByTestId("desktop-navbar");
    await expect(navbar).toBeVisible();
    await expect(navbar).toHaveAttribute("data-theme-zone", "dark");

    await page.waitForTimeout(1100);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-hero-desktop.png` });

    // Simulate dragging the 3D lanyard card far to the left to prove ZERO left-edge clipping!
    await page.mouse.move(1125, 470);
    await page.mouse.down();
    await page.mouse.move(780, 440, { steps: 10 });
    await page.waitForTimeout(160);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-lanyard-drag-wide.png` });
    await page.mouse.up();
    await page.waitForTimeout(700);

    // Test Lanyard Flip to QR button & capture steady QR state after flip settles
    const flipBtn = page.getByRole("button", { name: /Flip to QR/i });
    await expect(flipBtn).toBeVisible();
    await flipBtn.click();
    await expect(page.getByRole("button", { name: /Front ID|Lihat Sisi Depan/i })).toBeVisible();
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-hero-qr.png` });

    // Verify Hero left-column interactive buttons remain cleanly clickable with full-bleed passThrough lanyard
    await expect(page.locator("#home").getByRole("button", { name: /Lihat Projek/i })).toBeVisible();
    await expect(page.locator("#home").getByRole("button", { name: /Hubungi Saya/i })).toBeVisible();

    // 2. Act 2: About Me + Spotlight Portrait (Original 1 -> Hover Spotlight Reveal 2) + CV Modal
    await page.locator("#about").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await expect(page.locator("#about")).toContainText("Bagas Septio Ramadhani");
    const spotlightCard = page.getByTestId("spotlight-portrait");
    await expect(spotlightCard).toBeVisible();
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-about-desktop.png` });

    // Hover spotlight card over lower-chest area so alternate outfit reveals smoothly under cursor
    const spotBox = await spotlightCard.boundingBox();
    if (spotBox) {
      await page.mouse.move(spotBox.x + spotBox.width * 0.55, spotBox.y + spotBox.height * 0.72);
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-about-hover.png` });
      await page.mouse.move(10, 10);
    }

    await page.getByTestId("about-view-cv-btn").click();
    await expect(page.getByRole("dialog")).toContainText("Curriculum Vitae");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // 3. Act 3: KPI Arch + Education Stepper + Bento Experience + Official Logo Skills Matrix
    await page.locator("#experience").scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    await expect(page.locator("#experience-heading")).toBeVisible();
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-experience-desktop.png` });

    await page.locator("#skills-matrix-heading").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-skills-logos.png` });

    // 4. Act 4: 3D Glass Folders (closed -> zero bleed, hover Folder 2 -> Folder 1 & 3 stay 100% hidden) & User Spotify Playlist
    await page.locator("#folders-heading").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-folders-closed.png` });

    // Hover Folder 2 (Certificates) — exact bug scenario reported by user
    await page.getByTestId("glass-folder-certificates").hover();
    await page.waitForTimeout(600);
    const folderBleedCheck = await page.evaluate(() => {
      const checkFolder = (testId: string) =>
        Array.from(document.querySelectorAll(`[data-testid="${testId}"] .gf-mini-card`)).map(
          (el) => ({
            opacity: getComputedStyle(el).opacity,
            visibility: getComputedStyle(el).visibility,
          })
        );
      return {
        projects: checkFolder("glass-folder-projects"),
        certificates: checkFolder("glass-folder-certificates"),
        awards: checkFolder("glass-folder-awards"),
      };
    });
    expect(folderBleedCheck.projects.every((c) => c.opacity === "0" && c.visibility === "hidden")).toBe(true);
    expect(folderBleedCheck.awards.every((c) => c.opacity === "0" && c.visibility === "hidden")).toBe(true);
    expect(folderBleedCheck.certificates.every((c) => c.opacity === "1" && c.visibility === "visible")).toBe(true);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-folders-open.png` });
    // Move pointer off folder so subsequent scroll stays clean
    await page.mouse.move(10, 10);

    const spotifyWrap = page.getByTestId("spotify-widget-wrapper");
    await spotifyWrap.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);

    const zIndexCheck = await page.evaluate(() => {
      const header = document.querySelector("header");
      const spotify = document.querySelector('[data-testid="spotify-widget-wrapper"]');
      const headerZ = header ? Number(getComputedStyle(header).zIndex) : 0;
      const spotifyZ = spotify ? Number(getComputedStyle(spotify).zIndex) : 999;
      return { headerZ, spotifyZ };
    });
    expect(zIndexCheck.headerZ).toBeGreaterThan(zIndexCheck.spotifyZ);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-spotify-user.png` });

    // 5. Post-Portal Light Topographic Zone -> Featured Rail Logos + Restored Tilted 3D Cluster + Tech Stack Logos
    await page.evaluate(() => {
      document
        .getElementById("featured-rail-heading")
        ?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-rail-logos.png` });

    await page.evaluate(() => {
      document
        .getElementById("photo-cluster-heading")
        ?.scrollIntoView({ block: "start", behavior: "instant" });
      window.scrollBy({ top: 70, behavior: "instant" });
    });
    await page.waitForTimeout(850);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-cluster-3d.png` });

    await page.evaluate(() => {
      document
        .getElementById("portfolio")
        ?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    await page.waitForTimeout(450);
    await expect(navbar).toHaveAttribute("data-theme-zone", "light");

    // 4-Tab Portfolio Hub interaction + Lightbox
    await page.getByRole("tab", { name: /Certificates/i }).click();
    const certCard = page.locator("#panel-certificates").getByText(/Meta Front-End Developer/i);
    await expect(certCard).toBeVisible();
    await certCard.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await page.getByRole("tab", { name: /Tech Stack/i }).click();
    await expect(page.locator("#panel-tech")).toContainText("Three.js");
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-tech-logos.png` });
    await page.getByRole("tab", { name: /Projects/i }).click();

    // 6. Act 6 & 7: FAQ Accordion + Contact Form + Live Guestbook + Award Footer
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);

    await page.fill("#contact-name", "HRD Recruiter");
    await page.fill("#contact-email", "hrd@perusahaan.id");
    await page.fill("#contact-message", "Halo Bagas, kami tertarik menjadwalkan interview minggu ini.");
    await page.getByRole("button", { name: /Kirim Pesan/i }).click();
    await expect(page.getByText(/Pesan berhasil terkirim/i)).toBeVisible();

    await page.fill("#guestbook-name", "Sinta Dewi");
    await page.fill("#guestbook-message", "Interaksi 3D dan transisi light mode-nya sangat rapi!");
    await page.getByRole("button", { name: /Kirim Komentar/i }).click();
    await expect(page.getByText("Sinta Dewi")).toBeVisible();
    await expect(
      page.getByText("Interaksi 3D dan transisi light mode-nya sangat rapi!")
    ).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(350);
    const footer = page.locator("footer");
    await expect(footer).not.toContainText("NAVIGASI");
    await expect(footer).toContainText("Bright.NICE");
    await expect(footer).toContainText("Bagas Septio Ramadhani");
    await expect(footer).toContainText("DISIPLIN KARYA");
    await expect(footer).toContainText("TERHUBUNG");
    await page.screenshot({ path: `${SCREENSHOT_DIR}/polish-footer-award.png` });

    // Zero horizontal overflow at 1440px
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    // Axe WCAG 2.1 AA Accessibility Audit (0 critical/serious violations)
    const a11yResults = await new AxeBuilder({ page })
      .exclude("iframe")
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const blocking = a11yResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);

    // 7. Sub-Page 1: /project/:slug
    await page.goto("/project/nusaniaga-b2b-checkout", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText("NusaNiaga");
    await page.getByRole("button", { name: /Lihat selengkapnya/i }).click();
    await expect(page.getByRole("button", { name: /Sembunyikan/i })).toBeVisible();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-project-detail.png` });

    // 8. Sub-Page 2: /portfolio/:category
    await page.goto("/portfolio/ui-ux", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText("UI/UX");
    await page.getByRole("button", { name: "Brand Campaign" }).click();
    await expect(
      page.getByRole("heading", { name: /DIGIMO Digital Agency/i })
    ).toBeVisible();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-category-showcase.png` });

    // 9. Cosmic 404 Route
    await page.goto("/halaman-tidak-ada", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toHaveText("404");

    expect(consoleErrors).toEqual([]);
  });

  test("Mobile 390x844 & Tablet 768x1024: Reduced Motion, Zero Overflow & Touch Fallbacks", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(300);

    // Preloader auto-dismisses on reduced motion
    await expect(page.getByTestId("preloader-overlay")).toHaveCount(0);
    await expect(page.locator("#hero-heading")).toBeVisible();

    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);

    // Reduced-motion Lanyard Flip fallback works
    await page.getByRole("button", { name: /Flip to QR/i }).click();
    await expect(page.getByRole("button", { name: /Lihat Sisi Depan/i })).toBeVisible();
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-mobile-390.png` });

    // Mobile drawer works
    await page.getByRole("button", { name: /Buka menu navigasi/i }).click();
    await expect(page.locator("#mobile-nav-sheet")).toBeVisible();
    await page.getByRole("button", { name: /Tutup menu/i }).click();

    // Tablet 768x1024 check (ensuring zero typography overlap in About Me)
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.locator("#about").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    ).toBe(false);
    await page.screenshot({ path: `${SCREENSHOT_DIR}/flagship-tablet-768.png` });
  });
});
