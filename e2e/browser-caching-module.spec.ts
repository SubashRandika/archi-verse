import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Browser Caching module end to end, in the built app. Every step and
 * scenario step is also opened by modules.spec.ts; this covers what is specific to this module.
 * Badges checked with toContainText stay on screen until their step ends; replaced or cleared
 * ones use seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/browser-caching");
  await expect(page.getByRole("heading", { level: 1, name: "Browser Caching" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Browser Caching module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Three places to look");
    await expect(timeline(page)).toContainText("The buttons");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 4: Reload, and really reload");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Reload, and really reload" }),
    ).toBeVisible();
  });

  test("keeps a file on disk for the next visit", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: The bookshelf");
    await seesBriefly(sceneLabels(page), "not here: MISS");
    await seesBriefly(sceneLabels(page), "kept on disk ✓");
    await expect(sceneLabels(page)).toContainText("asked, just once", PLAYS);
    await expect(sceneLabels(page)).toContainText("here it is: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("there in 2 ms ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It keeps answers, not pages.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("මෙන්න තියෙනවා: HIT", PLAYS);
  });

  test("uses one download three times, then forgets it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: On the desk");
    await seesBriefly(sceneLabels(page), "one logo, three times");
    await seesBriefly(sceneLabels(page), "logo: on the desk now");
    await expect(sceneLabels(page)).toContainText("asked, just once", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone with the page", PLAYS);
  });

  test("asks the nearest cache first", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Who’s asked first?");
    await expect(sceneLabels(page)).toContainText("1st: the logo, here", PLAYS);
    await expect(sceneLabels(page)).toContainText("2nd: app.1a2b.js, here", PLAYS);
    await expect(sceneLabels(page)).toContainText("3rd: only the deals", PLAYS);
  });

  test("reloads, and really reloads", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Reload, and really reload");
    await seesBriefly(sceneLabels(page), "the page: no change");
    await seesBriefly(sceneLabels(page), "files: from here");
    await expect(sceneLabels(page)).toContainText("hard reload", PLAYS);
    await expect(sceneLabels(page)).toContainText("skipped", PLAYS);
    await expect(sceneLabels(page)).toContainText("all of it, again", PLAYS);
  });

  test("brings a whole page back", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The Back button");
    await seesBriefly(sceneLabels(page), "filter: red");
    await expect(sceneLabels(page)).toContainText("paused, just as it was", PLAYS);
    await expect(sceneLabels(page)).toContainText("filter: still red ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("not asked", PLAYS);
  });

  test("keeps each site’s copies apart", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: A shelf for each site");
    await seesBriefly(sceneLabels(page), "lib.js, for the shop");
    await expect(sceneLabels(page)).toContainText("not for the news: MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("asked again", PLAYS);
    await expect(sceneLabels(page)).toContainText("its own copy ✓", PLAYS);
  });

  test("throws a copy out when there’s no room", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: The shelf is full");
    await seesBriefly(sceneLabels(page), "no more room ✗");
    await seesBriefly(sceneLabels(page), "app.1a2b.js: thrown out");
    await expect(sceneLabels(page)).toContainText("app.1a2b.js: MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("asked again", PLAYS);
    await expect(sceneLabels(page)).toContainText("slower, but it works ✓", PLAYS);
  });

  test("shows where each file came from", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: See for yourself");
    await expect(sceneLabels(page)).toContainText("DevTools: open", PLAYS);
    await expect(sceneLabels(page)).toContainText("(memory cache)", PLAYS);
    await expect(sceneLabels(page)).toContainText("(disk cache)", PLAYS);
    await expect(sceneLabels(page)).toContainText("a size, such as 20 kB", PLAYS);
  });

  test("goes back to an old basket, then checks it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The basket that went back");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Back to an old basket");
    await expect(sceneLabels(page)).toContainText("basket: 1", PLAYS);
    await expect(sceneLabels(page)).toContainText("basket: 0 ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Check when you’re back" }).click();
    await seesBriefly(sceneLabels(page), "I was paused: check!");
    await expect(sceneLabels(page)).toContainText("basket: 1 ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: The Back button");
  });

  test("works on one computer, then for every visitor", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Works on my computer");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It’s fine here");
    await seesBriefly(sceneLabels(page), "cache off: looks right ✓");
    await expect(sceneLabels(page)).toContainText("old style.css: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("the old style ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Test like a visitor" }).click();
    await expect(sceneLabels(page)).toContainText("new name: MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("the new style ✓", PLAYS);
  });

  test("explains the Disk cache as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: The bookshelf");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Disk cache" })
      .click();
    await expect(explanation(page)).toContainText("The bookshelf at home.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("keeps each site’s copies apart");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 6:/ })
      .click();
    await expect(explanation(page)).toHaveAttribute("lang", "si");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    const serious = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(serious.map((violation) => `${violation.id}: ${violation.nodes.length}`)).toEqual([]);
  });
});
