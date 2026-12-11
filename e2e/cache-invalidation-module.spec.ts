import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Cache Invalidation module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cache-invalidation");
  await expect(page.getByRole("heading", { level: 1, name: "Cache Invalidation" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Cache Invalidation module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Copies everywhere");
    await expect(timeline(page)).toContainText("Getting it right");
    await expect(timeline(page)).toContainText("All the way to the screen");

    await openStep(page, "Step 4: The slow reader");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The slow reader" }),
    ).toBeVisible();
  });

  test("leaves three copies wrong after one change", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Where are the copies?");
    await expect(sceneLabels(page)).toContainText("price 100 → 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("80: the real price", PLAYS);
    await expect(sceneLabels(page)).toContainText("still 100", PLAYS);
    await expect(sceneLabels(page)).toContainText("100 here too", PLAYS);
    await expect(sceneLabels(page)).toContainText("and 100 here", PLAYS);
  });

  test("waits, asks and tells", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Wait, ask or tell");
    await expect(sceneLabels(page)).toContainText("wait: up to 5 min", PLAYS);
    await expect(sceneLabels(page)).toContainText("ask: still the same?", PLAYS);
    await expect(sceneLabels(page)).toContainText("told: get it again", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Most systems tell, and also wait.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("අහන්න: තාම ඒකමද?", PLAYS);
  });

  test("crosses two updates, then deletes instead", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Change it, or throw it away?");
    await seesBriefly(sceneLabels(page), "left with 90 ✗");
    await expect(sceneLabels(page)).toContainText("90, then 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("price = 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("deleted, twice ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("loads 80", PLAYS);
  });

  test("refuses a slow reader's old price with a ticket", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: The slow reader");
    await seesBriefly(sceneLabels(page), "read 100, slowly…");
    await seesBriefly(sceneLabels(page), "100 is back ✗");
    await expect(sceneLabels(page)).toContainText("ticket torn up", PLAYS);
    await expect(sceneLabels(page)).toContainText("price = 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("100 refused ✓", PLAYS);
  });

  test("clears everything with one tag", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: What else shows the price?");
    await seesBriefly(sceneLabels(page), "sale list: still 100");
    await expect(sceneLabels(page)).toContainText("product:42 gone ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("tag: product-42", PLAYS);
    await expect(sceneLabels(page)).toContainText("both gone ✓", PLAYS);
  });

  test("works from the inside out", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: In what order?");
    await expect(sceneLabels(page)).toContainText("1. price = 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("2. deleted", PLAYS);
    await expect(sceneLabels(page)).toContainText("3. purged", PLAYS);
    await expect(sceneLabels(page)).toContainText("4. asks again: 80 ✓", PLAYS);
  });

  test("refreshes the page that made the change", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Tell your own screen");
    await seesBriefly(sceneLabels(page), "now out of date");
    await expect(sceneLabels(page)).toContainText("posts a review", PLAYS);
    await expect(sceneLabels(page)).toContainText("saved and cleared", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 review ✓", PLAYS);
  });

  test("tells the other open pages", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Tell everyone else’s");
    await seesBriefly(sceneLabels(page), "old price: 80");
    await expect(sceneLabels(page)).toContainText("price 80 → 70", PLAYS);
    await expect(sceneLabels(page)).toContainText("live: 42 changed", PLAYS);
    await expect(sceneLabels(page)).toContainText("70 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("lifetime: 1 min", PLAYS);
  });

  test("fills the CDN with the old price, then clears in the right order", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The wrong order");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The outside first");
    await seesBriefly(sceneLabels(page), "purged first");
    await seesBriefly(sceneLabels(page), "not cleared yet: 100");
    await expect(sceneLabels(page)).toContainText("100 again ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("cleared, too late", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: The inside first" }).click();
    await expect(sceneLabels(page)).toContainText("1st: deleted", PLAYS);
    await expect(sceneLabels(page)).toContainText("2nd: purged", PLAYS);
    await expect(sceneLabels(page)).toContainText("loaded: 80", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 6: In what order?");
  });

  test("misses a change made by hand, then listens to the database", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The back door");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Nobody told the app");
    await expect(sceneLabels(page)).toContainText("nobody told me", PLAYS);
    await expect(sceneLabels(page)).toContainText("still 100, for now", PLAYS);
    await expect(sceneLabels(page)).toContainText("sees 100 ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Listen to the database" }).click();
    await expect(sceneLabels(page)).toContainText("heard it: clear 42", PLAYS);
    await expect(sceneLabels(page)).toContainText("purged ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("80 at last ✓", PLAYS);
  });

  test("explains the Query cache as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Tell your own screen");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Query cache" })
      .click();
    await expect(explanation(page)).toContainText("The menu in Kai’s hand");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Nothing on the server can reach in");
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
