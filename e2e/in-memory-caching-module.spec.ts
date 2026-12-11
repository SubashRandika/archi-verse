import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The In-Memory Caching module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/in-memory-caching");
  await expect(page.getByRole("heading", { level: 1, name: "In-Memory Caching" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("In-Memory Caching module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("One fridge for everyone");
    await expect(timeline(page)).toContainText("Fast, but not free");
    await expect(timeline(page)).toContainText("Choosing and running it");

    await openStep(page, "Step 4: Memory is fast, the trip isn’t");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Memory is fast, the trip isn’t" }),
    ).toBeVisible();
  });

  test("connects both app servers to one shared cache", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A fridge everyone shares");
    await expect(sceneLabels(page)).toContainText("the same cache", PLAYS);
    await expect(sceneLabels(page)).toContainText("one copy for everyone", PLAYS);
    await expect(sceneLabels(page)).toContainText("still the real data", PLAYS);
  });

  test("misses on one server, then hits on the other", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Look, then load, over the wire");
    await seesBriefly(sceneLabels(page), "MISS: product:42");
    await expect(sceneLabels(page)).toContainText("SET … EX 300", PLAYS);
    await expect(sceneLabels(page)).toContainText("HIT from app 1’s load", PLAYS);
    await expect(sceneLabels(page)).toContainText("not asked ✓", PLAYS);
  });

  test("stores strings, and a date comes back as text", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Strings in, strings out");
    await expect(sceneLabels(page)).toContainText("bytes, not objects", PLAYS);
    await expect(sceneLabels(page)).toContainText("updatedAt is a string", PLAYS);
  });

  test("counts round trips, and batches them with MGET", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Memory is fast, the trip isn’t");
    await seesBriefly(sceneLabels(page), "~0.2 ms a trip");
    await expect(sceneLabels(page)).toContainText("3 keys, 3 trips", PLAYS);
    await expect(sceneLabels(page)).toContainText("MGET: 1 trip", PLAYS);
  });

  test("deletes once, and the other server loads the new price", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: One write, one delete");
    await expect(sceneLabels(page)).toContainText("DEL product:42", PLAYS);
    await expect(sceneLabels(page)).toContainText("MISS → loads 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("80 ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("One delete reaches every server");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("MISS → 80 load කරනවා");
  });

  test("limits memory, and evicts the least recently used", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: When memory is full");
    await seesBriefly(sceneLabels(page), "maxmemory 100mb");
    await expect(sceneLabels(page)).toContainText("allkeys-lru: old keys go", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone? load it again", PLAYS);
  });

  test("uses a hash and a counter, out of the browsers' reach", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Redis or Memcached");
    await expect(sceneLabels(page)).toContainText("HSET: just the price", PLAYS);
    await expect(sceneLabels(page)).toContainText("INCR views:42", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t reach the cache ✓", PLAYS);
  });

  test("restarts empty, and refills from reads", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: When the cache goes away");
    await seesBriefly(sceneLabels(page), "restarted: empty");
    await expect(sceneLabels(page)).toContainText("every read, for now", PLAYS);
    await expect(sceneLabels(page)).toContainText("refilled by reads", PLAYS);
  });

  test("fails a page on a full cache, then makes room", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The full fridge");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: No room, and no rule");
    await expect(sceneLabels(page)).toContainText("SET → OOM error", PLAYS);
    await expect(sceneLabels(page)).toContainText("page failed ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("GET still works", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Make room, and don’t let it matter" })
      .click();
    await expect(sceneLabels(page)).toContainText("allkeys-lru: room made", PLAYS);
    await expect(sceneLabels(page)).toContainText("page loads ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 6: When memory is full");
  });

  test("waits on a dead cache, then falls back to the database", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The cache went down");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Everyone waits for the cache");
    await expect(sceneLabels(page)).toContainText("waits 5 s, then fails", PLAYS);
    await expect(sceneLabels(page)).toContainText("page timed out ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("up, but not asked", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: A short wait, then the database" })
      .click();
    await expect(sceneLabels(page)).toContainText("cache: 50 ms, then DB", PLAYS);
    await expect(sceneLabels(page)).toContainText("page ✓, a bit slower", PLAYS);
  });

  test("explains the Shared cache as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Strings in, strings out");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Shared cache" })
      .click();
    await expect(explanation(page)).toContainText("The walk-in fridge that every cook shares");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("An in-memory store on its own server");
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
