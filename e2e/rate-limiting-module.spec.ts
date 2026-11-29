import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { gotoReady } from "./support";

/**
 * The Rate Limiting module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();

async function openModule(page: Page) {
  await gotoReady(page, "/learn/rate-limiting");
  await expect(page.getByRole("heading", { level: 1, name: "Rate Limiting" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

test.describe("Rate Limiting module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Why limit");
    await expect(timeline(page)).toContainText("In practice");

    await timeline(page).getByRole("button", { name: "Step 5: Token bucket" }).click();
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Token bucket" }),
    ).toBeVisible();
  });

  test("lets the bot flood Products, then holds it to five", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 1: No limit" }).click();
    await expect(sceneLabels(page)).toContainText("400 req/s · slow", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("slow · 2.4 s", { timeout: 20_000 });

    await timeline(page).getByRole("button", { name: "Step 2: A limit per caller" }).click();
    await expect(sceneLabels(page)).toContainText("429 × 5", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("bot: 5 of 5");
    await expect(sceneLabels(page)).toContainText("200 OK · 90 ms", { timeout: 20_000 });
    await expect(sceneLabels(page)).not.toContainText("400 req/s");
  });

  test("lets twice the limit through at a window edge", async ({ page }) => {
    await openModule(page);
    await timeline(page)
      .getByRole("button", { name: "Step 4: The burst at the window edge" })
      .click();
    await expect(sceneLabels(page)).toContainText("10 in 1 s · 2× the limit", {
      timeout: 20_000,
    });
  });

  test("drains the token bucket and refills it", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 5: Token bucket" }).click();
    await expect(sceneLabels(page)).toContainText("app: tokens × 1", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("app: empty", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("429 × 2", { timeout: 20_000 });

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("app: tokens × 1", { timeout: 20_000 });
  });

  test("keeps one limit across both gateway copies", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 7: Many gateway copies" }).click();
    await expect(sceneLabels(page)).toContainText("one bucket · both copies");
    await expect(sceneLabels(page)).toContainText("429 × 3", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("from the bot × 5");
  });

  test("retries in a loop, then waits as told", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^The client ignores 429/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Retrying straight away");
    await expect(sceneLabels(page)).toContainText("loaded after 429 × 6", { timeout: 30_000 });
    await expect(sceneLabels(page)).toContainText("wasted checks × 6");

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("Busy, trying again in 2 s", {
      timeout: 20_000,
    });
    await expect(sceneLabels(page)).toContainText("200 OK · loaded", { timeout: 20_000 });
    await expect(
      explanation(page)
        .getByRole("region", { name: "End of this scenario" })
        .getByRole("button", { name: "Next scenario: Each copy counts alone" }),
    ).toBeVisible();
  });

  test("lets twice the limit through when each copy counts alone", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^Each copy counts alone/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Twice the limit");
    await expect(sceneLabels(page)).toContainText("from the bot × 10", { timeout: 20_000 });
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: Many gateway copies");
  });

  test("explains the Token bucket as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 5: Token bucket" }).click();
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Token bucket" })
      .click();
    await expect(explanation(page)).toContainText("slide tickets");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Nothing ticks in the background");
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
