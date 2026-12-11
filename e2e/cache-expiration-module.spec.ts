import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Cache Expiration module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cache-expiration");
  await expect(page.getByRole("heading", { level: 1, name: "Cache Expiration" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Cache Expiration module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("How a use-by date works");
    await expect(timeline(page)).toContainText("Choosing a lifetime");
    await expect(timeline(page)).toContainText("In a real system");

    await openStep(page, "Step 4: How long?");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "How long?" }),
    ).toBeVisible();
  });

  test("counts a copy down, then loads it again", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A use-by date");
    await seesBriefly(sceneLabels(page), "300 s left");
    await seesBriefly(sceneLabels(page), "180 s left");
    await seesBriefly(sceneLabels(page), "HIT: no trip");
    await seesBriefly(sceneLabels(page), "0 s left: expired");
    await expect(sceneLabels(page)).toContainText("read again", PLAYS);
    await expect(sceneLabels(page)).toContainText("a new 300 s", PLAYS);
  });

  test("removes expired copies when touched, or in a sweep", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: What happens at zero");
    await seesBriefly(sceneLabels(page), "expired, still here");
    await expect(sceneLabels(page)).toContainText("touched: removed", PLAYS);
    await expect(sceneLabels(page)).toContainText("swept away ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("not found yet", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Redis goes by the clock.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("sweep එකෙන් ගියා ✓", PLAYS);
  });

  test("keeps or wipes a lifetime on a write", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: What resets the clock");
    await expect(sceneLabels(page)).toContainText("SET EX: a new 300 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("HSET: still 120 s left", PLAYS);
    await expect(sceneLabels(page)).toContainText("SET: no use-by ✗", PLAYS);
  });

  test("weighs a longer lifetime against being wrong", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: How long?");
    await seesBriefly(sceneLabels(page), "10 s: 91% saved");
    await seesBriefly(sceneLabels(page), "1 h: 99.97% saved");
    await expect(sceneLabels(page)).toContainText("sale: prices go down", PLAYS);
    await expect(sceneLabels(page)).toContainText("wrong for ≤ 10 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("wrong for ≤ 1 hour ✗", PLAYS);
  });

  test("runs a fixed clock down while a sliding one starts again", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Stored, or last used?");
    await expect(sceneLabels(page)).toContainText("fixed: 60 s left", PLAYS);
    await expect(sceneLabels(page)).toContainText("sliding: 300 s again", PLAYS);
    await expect(sceneLabels(page)).toContainText("unused: gone", PLAYS);
  });

  test("spreads out copies that would expire together", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Not all at once");
    await seesBriefly(sceneLabels(page), "10,000 reads at once");
    await expect(sceneLabels(page)).toContainText("adds a random bit", PLAYS);
    await expect(sceneLabels(page)).toContainText("341 s left", PLAYS);
    await expect(sceneLabels(page)).toContainText("about 200 a second ✓", PLAYS);
  });

  test("adds lifetimes up, then passes on the time left", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Lifetimes add up");
    await seesBriefly(sceneLabels(page), "+ 60 s: 7 min old ✗");
    await expect(sceneLabels(page)).toContainText("old, for up to 300 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("passes on time left", PLAYS);
    await expect(sceneLabels(page)).toContainText("5 min old at most ✓", PLAYS);
  });

  test("evicts by LRU, then by LFU", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Full before its time");
    await seesBriefly(sceneLabels(page), "LRU: this one goes ✗");
    await expect(sceneLabels(page)).toContainText("full: one must go", PLAYS);
    await expect(sceneLabels(page)).toContainText("900 reads, 2 min ago", PLAYS);
    await expect(sceneLabels(page)).toContainText("LFU: this one goes ✓", PLAYS);
  });

  test("never expires a busy sliding copy, then gives it an end", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The price that never changed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Every read starts it again");
    await expect(sceneLabels(page)).toContainText("a day later: still 100", PLAYS);
    await expect(sceneLabels(page)).toContainText("sees 100 ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: A sliding lifetime with an end" })
      .click();
    await seesBriefly(sceneLabels(page), "1 hour: time’s up");
    await expect(sceneLabels(page)).toContainText("loads 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("sees 80 ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Stored, or last used?");
  });

  test("misses a missing product every time, then remembers the no", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The product that isn’t there");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Every lookup is a miss");
    await expect(sceneLabels(page)).toContainText("nothing here: MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("600 reads for nothing", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Remember the “no”" }).click();
    await expect(sceneLabels(page)).toContainText("no Mug, for 30 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 reads a minute ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("404, but quick ✓", PLAYS);
  });

  test("explains the Kettle’s copy as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: What resets the clock");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Kettle’s copy" })
      .click();
    await expect(explanation(page)).toContainText("A box of Kettle soup in the fridge");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("they share one Redis server and its memory");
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
