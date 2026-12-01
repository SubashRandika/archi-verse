import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Request Cancellation module end to end, in the built app. Every step and scenario step is
 * also opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();

async function openModule(page: Page) {
  await gotoReady(page, "/learn/request-cancellation");
  await expect(page.getByRole("heading", { level: 1, name: "Request Cancellation" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

test.describe("Request Cancellation module", () => {
  // The race shows "showing: kettle ✓" for 0.7 s before the stale answer replaces it
  // (seesBriefly); 1× keeps that window as wide as it can be.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Requests nobody needs");
    await expect(timeline(page)).toContainText("Cancelling on the server");

    await timeline(page).getByRole("button", { name: "Step 3: AbortController" }).click();
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "AbortController" }),
    ).toBeVisible();
  });

  test("shows the race, then fixes it by aborting", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 2: The race" }).click();
    await seesBriefly(sceneLabels(page), "showing: kettle ✓");
    await expect(sceneLabels(page)).toContainText("showing: kett ✗", { timeout: 20_000 });

    await timeline(page).getByRole("button", { name: "Step 3: AbortController" }).click();
    await expect(sceneLabels(page)).toContainText("aborted × 5", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("showing: kettle ✓", { timeout: 20_000 });
    await expect(sceneLabels(page)).not.toContainText("showing: kett ✗");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("පෙන්නනවා: kettle ✓");
  });

  test("keeps the server busy until the cancellation is passed on", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 6: The server keeps working" }).click();
    await expect(sceneLabels(page)).toContainText("answers for nobody × 5", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("searches × 6");

    await timeline(page)
      .getByRole("button", { name: "Step 7: Passing the cancellation on" })
      .click();
    await expect(sceneLabels(page)).toContainText("1 search · 5 cancelled", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("1 call");
    await expect(sceneLabels(page)).not.toContainText("answers for nobody");
  });

  test("finds an aborted order by asking again with the same key", async ({ page }) => {
    await openModule(page);
    await timeline(page)
      .getByRole("button", { name: "Step 8: Writes can’t be taken back" })
      .click();
    await seesBriefly(sceneLabels(page), "cancelled?");
    await expect(sceneLabels(page)).toContainText("order 1043 · placed");
    await expect(sceneLabels(page)).toContainText("order 1043 placed ✓", { timeout: 20_000 });
  });

  test("ignores old answers, then answers without prices at the deadline", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^Just ignore the old answer/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Right answer, same traffic");
    await expect(sceneLabels(page)).toContainText("answers ignored × 5", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("searches × 6");

    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Next scenario: The deadline runs out" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Pricing is slow");
    await expect(sceneLabels(page)).toContainText("prices unavailable", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("finished for nobody", { timeout: 20_000 });

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("stopped · time's up", { timeout: 20_000 });
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: Passing the cancellation on");
  });

  test("explains the API as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await timeline(page)
      .getByRole("button", { name: "Step 7: Passing the cancellation on" })
      .click();
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "API" })
      .click();
    await expect(explanation(page)).toContainText("store room");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("r.Context()");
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
