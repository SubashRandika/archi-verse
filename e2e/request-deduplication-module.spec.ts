import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Request Deduplication module end to end, in the built app. Every step and scenario step is
 * also opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();

async function openModule(page: Page) {
  await gotoReady(page, "/learn/request-deduplication");
  await expect(
    page.getByRole("heading", { level: 1, name: "Request Deduplication" }),
  ).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

test.describe("Request Deduplication module", () => {
  // "1 in flight · 2 waiting" is on screen for 0.25 s at 1× (seesBriefly); 2× would halve it.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("The same request, many times");
    await expect(timeline(page)).toContainText("Collapse on the server");

    await timeline(page).getByRole("button", { name: "Step 7: Request coalescing" }).click();
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Request coalescing" }),
    ).toBeVisible();
  });

  test("sends three requests without deduplication, one with it", async ({ page }) => {
    await openModule(page);
    await timeline(page)
      .getByRole("button", { name: "Step 1: Three components, three requests" })
      .click();
    await expect(sceneLabels(page)).toContainText("dedup off");
    await expect(sceneLabels(page)).toContainText("3 queries", { timeout: 20_000 });

    await timeline(page).getByRole("button", { name: "Step 3: One request in flight" }).click();
    await seesBriefly(sceneLabels(page), "1 in flight · 3 waiting");
    await expect(sceneLabels(page)).toContainText("1 request · 3 answers", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("1 query");
    await expect(sceneLabels(page)).not.toContainText("3 queries");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("request 1 · උත්තර 3");
  });

  test("coalesces a crowd of 100 into one database query", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 6: Everyone at once" }).click();
    await expect(sceneLabels(page)).toContainText("product 42 · expired");
    await seesBriefly(sceneLabels(page), "100 queries");

    await timeline(page).getByRole("button", { name: "Step 7: Request coalescing" }).click();
    await seesBriefly(sceneLabels(page), "1 query · 99 waiting");
    await expect(sceneLabels(page)).toContainText("1 query · 100 answers", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("product 42 · filled");
    await expect(sceneLabels(page)).not.toContainText("100 queries");
  });

  test("keeps a shared request going when one component closes", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 8: Errors and cancelling" }).click();
    await seesBriefly(sceneLabels(page), "1 failure · 100 errors");
    await expect(sceneLabels(page)).toContainText("closed", { timeout: 20_000 });
    await seesBriefly(sceneLabels(page), "1 in flight · 2 waiting");
    await expect(sceneLabels(page)).toContainText("got it", { timeout: 20_000 });
  });

  test("shares the failure and the retry, then fixes a too-broad key", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^The shared request fails/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One failure, three errors");
    await expect(sceneLabels(page)).toContainText("503", { timeout: 20_000 });

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("2 requests · 3 answers", { timeout: 20_000 });

    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Next scenario: Too broad a key" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The wrong language");
    await expect(sceneLabels(page)).toContainText("English names", { timeout: 20_000 });

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("Sinhala names", { timeout: 20_000 });
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: What’s safe to share");
  });

  test("explains the Query cache as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 3: One request in flight" }).click();
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Query cache" })
      .click();
    await expect(explanation(page)).toContainText("helper at the kitchen door");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("shared promises");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 7:/ })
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
