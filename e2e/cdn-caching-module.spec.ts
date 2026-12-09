import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The CDN Caching module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cdn-caching");
  await expect(page.getByRole("heading", { level: 1, name: "CDN Caching" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("CDN Caching module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Edges and misses");
    await expect(timeline(page)).toContainText("Rules at the edge");
    await expect(timeline(page)).toContainText("In practice");

    await openStep(page, "Step 5: A shield in front of the origin");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "A shield in front of the origin" }),
    ).toBeVisible();
  });

  test("misses, then hits at the nearby edge", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A copy near you");
    await seesBriefly(sceneLabels(page), "MISS · asks the origin");
    await expect(sceneLabels(page)).toContainText("s-maxage=600 for CDNs", PLAYS);
    await expect(sceneLabels(page)).toContainText("HIT · Age: 120", PLAYS);
    await expect(sceneLabels(page)).toContainText("served from Colombo", PLAYS);
  });

  test("fills every edge on its own", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Every edge on its own");
    await seesBriefly(sceneLabels(page), "MISS · own shelf empty");
    await expect(sceneLabels(page)).toContainText("HIT for later Londoners", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 fetch per edge", PLAYS);
  });

  test("files copies under a cache key", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The cache key");
    await seesBriefly(sceneLabels(page), "params swapped → MISS");
    await seesBriefly(sceneLabels(page), "sorted query → HIT");
    await expect(sceneLabels(page)).toContainText("cookies: not in the key", PLAYS);
  });

  test("keeps the page at the edge but not the cart", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: What gets cached, and for how long");
    await seesBriefly(sceneLabels(page), "CDN-Cache-Control: 3600");
    await expect(sceneLabels(page)).toContainText("browser checks each time", PLAYS);
    await expect(sceneLabels(page)).toContainText("BYPASS · not stored", PLAYS);
  });

  test("lets the shield make the one origin fetch", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A shield in front of the origin");
    await seesBriefly(sceneLabels(page), "MISS → 1 origin fetch");
    await expect(sceneLabels(page)).toContainText("HIT · origin not asked", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 request, 2 edges", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Tiered caching");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("edges 2ට request 1යි");
  });

  test("purges by tag", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Purging");
    await seesBriefly(sceneLabels(page), "purge tag: product-42");
    await expect(sceneLabels(page)).toContainText("product-42: dropped", PLAYS);
    await expect(sceneLabels(page)).toContainText("new price at once", PLAYS);
    await expect(sceneLabels(page)).toContainText("app.9f2e.js: no purge", PLAYS);
  });

  test("shows what the CDN did", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Seeing what the CDN did");
    await seesBriefly(sceneLabels(page), "x-cache: HIT, HIT");
    await seesBriefly(sceneLabels(page), "cf-cache-status: MISS");
    await expect(sceneLabels(page)).toContainText("Cache-Status: CDN; hit", PLAYS);
    await expect(sceneLabels(page)).toContainText("origin gets 6% of reqs", PLAYS);
  });

  test("sets up a front end on a CDN", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: A front end on a CDN");
    await seesBriefly(sceneLabels(page), "deploy: purge tag html");
    await expect(sceneLabels(page)).toContainText("index.html · purged, new", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle: avif or webp", PLAYS);
  });

  test("misses on every tracking link, then ignores utm", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Every link is new");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A key for every email");
    await expect(sceneLabels(page)).toContainText("utm_id=8122 → MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("origin requests ×4", PLAYS);
    await expect(sceneLabels(page)).toContainText("hit ratio: 0%", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Leave utm out of the key" }).click();
    await expect(sceneLabels(page)).toContainText("HIT · same key", PLAYS);
    await expect(sceneLabels(page)).toContainText("origin quiet again", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: The cache key");
  });

  test("floods the origin after purging everything, then purges calmly", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Purge everything at noon");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Every shelf empty");
    await expect(sceneLabels(page)).toContainText("all dropped · MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("origin requests ×6000", PLAYS);
    await expect(sceneLabels(page)).toContainText("503 Service Unavailable", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Purge by tag, softly" }).click();
    await expect(sceneLabels(page)).toContainText("stale copy served", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 refresh for all", PLAYS);
    await expect(sceneLabels(page)).toContainText("origin calm", PLAYS);
  });

  test("explains the Origin shield as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A shield in front of the origin");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Origin shield" })
      .click();
    await expect(explanation(page)).toContainText("The big depot between the branches");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("An upper tier near the origin");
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
