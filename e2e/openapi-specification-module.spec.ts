import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test } from "./support";

/**
 * The OpenAPI Specification module end to end, in the built app. Every step and scenario step
 * is also opened by modules.spec.ts; this covers what is specific to this module. Every badge
 * checked here stays on screen until its step ends.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/openapi-specification");
  await expect(
    page.getByRole("heading", { level: 1, name: "OpenAPI Specification" }),
  ).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("OpenAPI Specification module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("One description");
    await expect(timeline(page)).toContainText("Keeping it true");

    await openStep(page, "Step 6: Validation at the edge");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Validation at the edge" }),
    ).toBeVisible();
  });

  test("describes the API once and builds docs from it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One file describes the API");
    await expect(sceneLabels(page)).toContainText("1 path · GET · 200, 404", PLAYS);
    await expect(sceneLabels(page)).toContainText("200 · as the file says", PLAYS);

    await openStep(page, "Step 2: Schemas and $ref");
    await expect(sceneLabels(page)).toContainText("Order · used × 3", PLAYS);

    await openStep(page, "Step 3: Docs from the description");
    await expect(sceneLabels(page)).toContainText("rendered · 12 operations", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("render කළා · operations 12");
  });

  test("fails the build on a rename, mocks the API and validates at the edge", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A typed client");
    await expect(sceneLabels(page)).toContainText("build fails · total renamed", PLAYS);

    await openStep(page, "Step 5: A mock before the backend exists");
    await expect(sceneLabels(page)).toContainText("not built yet", PLAYS);
    await expect(sceneLabels(page)).toContainText("built against the mock", PLAYS);

    await openStep(page, "Step 6: Validation at the edge");
    await expect(sceneLabels(page)).toContainText("422 · status not in enum", PLAYS);
    await expect(sceneLabels(page)).toContainText("200 · the valid one passed", PLAYS);
  });

  test("compares design-first and code-first, then blocks a breaking change", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Design-first or code-first");
    await expect(sceneLabels(page)).toContainText("lint · 0 errors", PLAYS);
    await expect(sceneLabels(page)).toContainText("generated from code", PLAYS);

    await openStep(page, "Step 8: Contract checks in CI");
    await expect(sceneLabels(page)).toContainText("pull request · note removed", PLAYS);
    await expect(sceneLabels(page)).toContainText("breaking: note removed", PLAYS);
  });

  test("crashes on the first real order when the mock only showed the happy path", async ({
    page,
  }) => {
    await openModule(page);
    await openScenario(page, "Mocks only show the happy path");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The first real order");
    await expect(sceneLabels(page)).toContainText("example: note filled in", PLAYS);
    await expect(sceneLabels(page)).toContainText("crash: note is null", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 5: A mock before the backend exists",
    );
  });

  test("lets the docs drift until a contract test catches it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The docs drift from the API");
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 1: The code changed, the file didn’t",
    );
    await expect(sceneLabels(page)).toContainText("docs: total", PLAYS);
    await expect(sceneLabels(page)).toContainText("total: undefined", PLAYS);

    await openStep(page, "Step 2: A contract test would have caught it");
    await expect(sceneLabels(page)).toContainText("response ≠ file · build blocked", PLAYS);
  });

  test("explains openapi.yaml as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One file describes the API");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "openapi.yaml" })
      .click();
    await expect(explanation(page)).toContainText("restaurant menu");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("JSON Schema 2020-12");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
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
