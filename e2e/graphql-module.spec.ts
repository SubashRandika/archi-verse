import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test } from "./support";

/**
 * The GraphQL module end to end, in the built app. Every step and scenario step is also opened
 * by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 20_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/graphql");
  await expect(page.getByRole("heading", { level: 1, name: "GraphQL" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("GraphQL module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("One query, one answer");
    await expect(timeline(page)).toContainText("On the front end");

    await openStep(page, "Step 6: Batching with DataLoader");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Batching with DataLoader" }),
    ).toBeVisible();
  });

  test("needs three REST round trips but one GraphQL query", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Three requests for one page");
    await expect(sceneLabels(page)).toContainText("41 fields · 4 used", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 round trips · 150 ms", PLAYS);

    await openStep(page, "Step 2: One query shaped like the page");
    await expect(sceneLabels(page)).toContainText("1 round trip · 50 ms", PLAYS);
  });

  test("rejects an invalid query before calling any service", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: A schema checks every query");
    await expect(sceneLabels(page)).toContainText("rejected · 0 service calls", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("reject වුණා · service calls 0");
  });

  test("makes ten user calls, then batches them into one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The N+1 problem");
    await expect(sceneLabels(page)).toContainText("Users calls × 10", PLAYS);

    await openStep(page, "Step 6: Batching with DataLoader");
    await expect(sceneLabels(page)).toContainText("1 call · ids × 10", PLAYS);
  });

  test("updates the client cache and answers from the CDN", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Mutations and the normalized cache");
    await expect(sceneLabels(page)).toContainText("Product:1 · updated", PLAYS);
    await expect(sceneLabels(page)).toContainText("from cache · 0 requests", PLAYS);

    await openStep(page, "Step 8: Caching over HTTP: persisted queries");
    await expect(sceneLabels(page)).toContainText("CDN hit · 0 server calls", PLAYS);
  });

  test("renders partial data when one service fails", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "One service fails");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The page still renders");
    await expect(sceneLabels(page)).toContainText("partial data · errors × 1", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Resolvers fetch each field");
  });

  test("lets a deep query run wild, then rejects it with a depth limit", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A query that’s too deep");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Without a limit");
    await expect(sceneLabels(page)).toContainText("reviews loaded × 1,110", PLAYS);

    await openStep(page, "Step 2: With a depth limit");
    await expect(sceneLabels(page)).toContainText("depth 7 > 5 · rejected", PLAYS);
  });

  test("explains the Shop API as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: One query shaped like the page");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Shop API" })
      .click();
    await expect(explanation(page)).toContainText("front desk");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("DataLoader");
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
