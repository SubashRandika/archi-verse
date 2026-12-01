import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test } from "./support";

/**
 * The Pagination module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();

async function openModule(page: Page) {
  await gotoReady(page, "/learn/pagination");
  await expect(page.getByRole("heading", { level: 1, name: "Pagination" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

test.describe("Pagination module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Why pages");
    await expect(timeline(page)).toContainText("In the front end");

    await timeline(page).getByRole("button", { name: "Step 5: Cursor pages" }).click();
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Cursor pages" }),
    ).toBeVisible();
  });

  test("reads the whole table for a deep offset page, and 21 rows with a cursor", async ({
    page,
  }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 4: Deep pages get slow" }).click();
    await expect(sceneLabels(page)).toContainText("read 10,000 · sent 20 · slow", {
      timeout: 20_000,
    });
    await expect(sceneLabels(page)).toContainText("items 9,981–10,000", { timeout: 20_000 });

    await timeline(page).getByRole("button", { name: "Step 5: Cursor pages" }).click();
    await expect(sceneLabels(page)).toContainText("last page · hasMore false", {
      timeout: 20_000,
    });
    await expect(sceneLabels(page)).toContainText("read 20 · sent 20");
    await expect(sceneLabels(page)).not.toContainText("read 10,000");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("අන්තිම page · hasMore false");
  });

  test("loads pages as the end comes into view, and comes back without a request", async ({
    page,
  }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 6: Infinite scroll" }).click();
    await expect(sceneLabels(page)).toContainText("pages × 3 · showing × 60", {
      timeout: 20_000,
    });

    await timeline(page)
      .getByRole("button", { name: "Step 8: Long lists and coming back" })
      .click();
    await expect(sceneLabels(page)).toContainText("back · same place ✓", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("no request sent");
  });

  test("repeats an item with an offset, not with a cursor", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^A product arrives mid-scroll/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Offset repeats an item");
    await expect(sceneLabels(page)).toContainText("added product 10001", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("item 9981 twice", { timeout: 20_000 });

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("no repeats ✓", { timeout: 20_000 });
    await expect(sceneLabels(page)).not.toContainText("twice");
  });

  test("skips ties on price, then fixes them with a tie-breaker", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^Sorting by price/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Ties get skipped");
    await expect(sceneLabels(page)).toContainText("skipped × 2", { timeout: 20_000 });

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("no gaps ✓", { timeout: 20_000 });
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Cursor pages");
  });

  test("explains the API as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 5: Cursor pages" }).click();
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "API" })
      .click();
    await expect(explanation(page)).toContainText("one shelf of toys");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("base64url");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 5:/ })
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
