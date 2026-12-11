import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Cache-First Strategy module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cache-first-strategy");
  await expect(page.getByRole("heading", { level: 1, name: "Cache-First Strategy" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Cache-First Strategy module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Look here first");
    await expect(timeline(page)).toContainText("Getting it right");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 4: What to keep");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "What to keep" }),
    ).toBeVisible();
  });

  test("answers from the cache without asking the server", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Check the cupboard");
    await expect(sceneLabels(page)).toContainText("cache first", PLAYS);
    await expect(sceneLabels(page)).toContainText("here it is: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("there in 2 ms ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("not asked", PLAYS);
  });

  test("keeps a copy the first time", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The first time");
    await seesBriefly(sceneLabels(page), "not here: MISS");
    await expect(sceneLabels(page)).toContainText("asked, just once", PLAYS);
    await expect(sceneLabels(page)).toContainText("one to keep, one to give", PLAYS);
    await expect(sceneLabels(page)).toContainText("copy kept ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Two misses at once ask twice.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("copy එක තියාගත්තා ✓", PLAYS);
  });

  test("misses a changed file until its name changes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Same name, same thing");
    await seesBriefly(sceneLabels(page), "old style.css, forever ✗");
    await expect(sceneLabels(page)).toContainText("style.8c1d.css", PLAYS);
    await expect(sceneLabels(page)).toContainText("new name: not here", PLAYS);
    await expect(sceneLabels(page)).toContainText("new look ✓", PLAYS);
  });

  test("keeps good answers, but not errors or personal data", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: What to keep");
    await seesBriefly(sceneLabels(page), "200 OK: keep it ✓");
    await seesBriefly(sceneLabels(page), "500: don’t keep it");
    await expect(sceneLabels(page)).toContainText("/api/me: don’t keep it", PLAYS);
    await expect(sceneLabels(page)).toContainText("only good ones in here ✓", PLAYS);
  });

  test("fills a new cache, then deletes the old one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A new version arrives");
    await seesBriefly(sceneLabels(page), "filling up…");
    await seesBriefly(sceneLabels(page), "still in use");
    await expect(sceneLabels(page)).toContainText("version 2 takes over", PLAYS);
    await expect(sceneLabels(page)).toContainText("deleted", PLAYS);
    await expect(sceneLabels(page)).toContainText("in use now ✓", PLAYS);
  });

  test("limits a cache that never empties itself", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The cupboard fills up");
    await seesBriefly(sceneLabels(page), "500 pictures, and rising");
    await seesBriefly(sceneLabels(page), "full ✗");
    await expect(sceneLabels(page)).toContainText("keep only 60", PLAYS);
    await expect(sceneLabels(page)).toContainText("60 pictures ✓", PLAYS);
  });

  test("gives a stand-in when the network is gone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Not here, and no shop");
    await seesBriefly(sceneLabels(page), "app.1a2b.js: HIT");
    await seesBriefly(sceneLabels(page), "mug.png: MISS");
    await expect(sceneLabels(page)).toContainText("can’t be reached ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("use the stand-in", PLAYS);
    await expect(sceneLabels(page)).toContainText("a blank picture ✓", PLAYS);
  });

  test("uses a different rule for each kind of request", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Which files go first?");
    await expect(sceneLabels(page)).toContainText("app.1a2b.js: from here", PLAYS);
    await expect(sceneLabels(page)).toContainText("the page: from here", PLAYS);
    await expect(sceneLabels(page)).toContainText("font: kept for a year", PLAYS);
  });

  test("keeps an error for weeks, then checks before keeping", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The error that stayed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One bad moment");
    await expect(sceneLabels(page)).toContainText("the error, kept ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("no logo, for weeks ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Check before you keep" }).click();
    await expect(sceneLabels(page)).toContainText("500: not kept", PLAYS);
    await expect(sceneLabels(page)).toContainText("the real logo, kept ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: What to keep");
  });

  test("mixes old and new files, then keeps each set together", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Half old, half new");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Two files that don’t match");
    await expect(sceneLabels(page)).toContainText("style.css: old", PLAYS);
    await expect(sceneLabels(page)).toContainText("checkout.js: new", PLAYS);
    await expect(sceneLabels(page)).toContainText("looks broken ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: One set, all together" }).click();
    await expect(sceneLabels(page)).toContainText("new set, complete", PLAYS);
    await expect(sceneLabels(page)).toContainText("everything matches ✓", PLAYS);
  });

  test("explains the Service worker as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Check the cupboard");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Service worker" })
      .click();
    await expect(explanation(page)).toContainText("looks in the cupboard before going to the shop");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("between the page and the network");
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
