const { AxeBuilder } = require("@axe-core/playwright");
const { test, expect } = require("./fixtures");

const formatViolations = (violations) =>
  violations
    .map(
      (v) =>
        `${v.id} (${v.impact}): ${v.help}\n` +
        v.nodes
          .map((n) => `  ${n.target.join(" ")}\n  ${n.failureSummary}`)
          .join("\n")
    )
    .join("\n\n");

const scan = async (page) => {
  // Entrance animations fade in from opacity 0 — axe samples rendered pixels,
  // so scanning mid-fade measures blended colors. Wait for finite
  // CSS/WAAPI animations to finish; infinite loops are excluded on purpose.
  await expect
    .poll(
      () =>
        page.evaluate(() =>
          document
            .getAnimations()
            .filter(
              (a) => a.effect?.getComputedTiming().iterations !== Infinity
            )
            .every((a) => a.playState === "finished")
        ),
      // WebKit under parallel load can exceed the default 5s poll window
      { timeout: 15_000 }
    )
    .toBe(true);
  // gradientDrift's ::before text clone crossfades infinitely (excluded from
  // the wait above), so axe can sample accent text mid-fade as a dimmer
  // blended color — verified flake: 3 contrast false-positives on webkit CI.
  // Killing the animation restores the clone's base opacity:0, leaving the
  // element's own static gradient text — the reduced-motion resting state.
  await page.addStyleTag({
    content: "[data-text]::before { animation: none !important; }",
  });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(formatViolations(results.violations)).toBe("");
};

test.describe("axe accessibility scans", () => {
  // WebKit's axe injection is noticeably slower — the modal scans run close to
  // the default 30s limit. Double it; a real regression still fails on content.
  test.setTimeout(60_000);
  test("homepage, light theme", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('[data-testid="nav-link-home"]')).toBeVisible();
    await scan(page);
  });

  test("homepage, dark theme", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await scan(page);
  });

  test("open project modal", async ({ page }) => {
    await page.goto("/");
    await page.locator('[data-testid="nav-link-projects"]').click();
    await page.locator('[aria-label*="Expand"]').first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await scan(page);
  });

  // Scrolling to Projects mounts the About terminal — covers the dark code
  // palette that homepage scans never reach (whileInView keeps it opacity:0).
  test("scrolled page + modal, dark theme", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto("/");
    await page.locator('[data-testid="nav-link-projects"]').click();
    await page.locator('[aria-label*="Expand"]').first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await scan(page);
  });

  test.describe("mobile viewport", () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test("open mobile menu", async ({ page }) => {
      await page.goto("/");
      await page.locator('[aria-label="Toggle navigation menu"]').click();
      await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
      await scan(page);
    });
  });
});
