import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Application Cache module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/application-cache");
  await expect(page.getByRole("heading", { level: 1, name: "Application Cache" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Application Cache module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Inside your app");
    await expect(timeline(page)).toContainText("Keeping it right");
    await expect(timeline(page)).toContainText("Using it well");

    await openStep(page, "Step 3: Memoization");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Memoization" }),
    ).toBeVisible();
  });

  test("runs the same query on both app servers", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: The same work, twice");
    await seesBriefly(sceneLabels(page), "to app 1, then app 2");
    await expect(sceneLabels(page)).toContainText("same query again", PLAYS);
    await expect(sceneLabels(page)).toContainText("not used yet", PLAYS);
  });

  test("looks in the cache, loads on a miss, then hits", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Look, then load");
    await seesBriefly(sceneLabels(page), "MISS: product:42");
    await expect(sceneLabels(page)).toContainText("stored product:42", PLAYS);
    await expect(sceneLabels(page)).toContainText("HIT · 0 ms", PLAYS);
    await expect(sceneLabels(page)).toContainText("not asked ✓", PLAYS);
  });

  test("memoizes by arguments, and misses on a new object", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Memoization");
    await expect(sceneLabels(page)).toContainText("3 calls, 2 runs", PLAYS);
    await expect(sceneLabels(page)).toContainText("new {id:42}: MISS", PLAYS);
  });

  test("limits the cache, and shows a Map growing", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Lifetimes and limits");
    await seesBriefly(sceneLabels(page), "max 1,000 · TTL 5 min");
    await expect(sceneLabels(page)).toContainText("full? least used goes", PLAYS);
    await expect(sceneLabels(page)).toContainText("no limit: +45 MB", PLAYS);
  });

  test("deletes on write, but the other server keeps the old copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Changing the data");
    await seesBriefly(sceneLabels(page), "deleted product:42");
    await expect(sceneLabels(page)).toContainText("still 100", PLAYS);
    await expect(sceneLabels(page)).toContainText("sees 100", PLAYS);
  });

  test("sends the delete to every server", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: One copy per server");
    await expect(sceneLabels(page)).toContainText("delete sent to both", PLAYS);
    await expect(sceneLabels(page)).toContainText("deleted too ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("A local cache is private");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("මේකත් delete කළා ✓");
  });

  test("keeps the user in the key, and reads the real price at checkout", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: What not to cache");
    await expect(sceneLabels(page)).toContainText("Kai’s cart ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("her own cart ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("checkout reads here", PLAYS);
  });

  test("caches for one request", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Caching for one request");
    await expect(sceneLabels(page)).toContainText("1 lookup per request", PLAYS);
    await expect(sceneLabels(page)).toContainText("new request: fresh", PLAYS);
  });

  test("changes a shared cached object, then hands out copies", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The shared object");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One change, everyone sees it");
    await expect(sceneLabels(page)).toContainText("cached copy now 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("80, not 100 ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Hand out copies, or freeze" })
      .click();
    await expect(sceneLabels(page)).toContainText("VIP: 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("100 ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: Look, then load");
  });

  test("loads fifty times at once, then shares one load", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Many misses at once");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Fifty loads of the same thing");
    await expect(sceneLabels(page)).toContainText("MISS ×50", PLAYS);
    await expect(sceneLabels(page)).toContainText("slow: waited on DB", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Wait for the same load" }).click();
    await expect(sceneLabels(page)).toContainText("share the pending load", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 load, 50 answers", PLAYS);
  });

  test("explains the App 1 cache as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Memoization");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "App 1 cache" })
      .click();
    await expect(explanation(page)).toContainText("The cook’s own small fridge");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Memory inside App server 1’s process");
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
