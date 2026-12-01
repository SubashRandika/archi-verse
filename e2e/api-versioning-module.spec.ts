import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test } from "./support";

/**
 * The API Versioning module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 20_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/api-versioning");
  await expect(page.getByRole("heading", { level: 1, name: "API Versioning" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("API Versioning module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What breaks a client");
    await expect(timeline(page)).toContainText("Retiring a version");

    await openStep(page, "Step 6: One core, translated at the edge");
    await expect(
      explanation(page).getByRole("heading", {
        level: 2,
        name: "One core, translated at the edge",
      }),
    ).toBeVisible();
  });

  test("keeps the old app working on an addition but breaks it on a change", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Adding is safe");
    await expect(sceneLabels(page)).toContainText("ignores new field · fine", PLAYS);

    await openStep(page, "Step 3: Changing breaks");
    await expect(sceneLabels(page)).toContainText("price: NaN", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("$89.00 · හරි");
  });

  test("versions by URL, by header and by transform", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A version in the URL");
    await expect(sceneLabels(page)).toContainText("2 deployments to run", PLAYS);

    await openStep(page, "Step 5: A version in a header");
    await expect(sceneLabels(page)).toContainText("same URL · Vary: Api-Version", PLAYS);

    await openStep(page, "Step 6: One core, translated at the edge");
    await expect(sceneLabels(page)).toContainText("1 deployment · transforms × 1", PLAYS);
    await expect(sceneLabels(page)).toContainText("price: 89.00 · fine", PLAYS);
  });

  test("announces the sunset and checks the minimum version", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Deprecate, then sunset");
    await expect(sceneLabels(page)).toContainText("v1 traffic 12% · sunset Jun 30", PLAYS);

    await openStep(page, "Step 8: The front end’s side");
    await expect(sceneLabels(page)).toContainText("unknown status → fallback", PLAYS);
    await expect(sceneLabels(page)).toContainText("2.0 ≥ minimum 1.5 · OK", PLAYS);
  });

  test("shows a fix that only reached v2", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The fix that only reached v2");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Two copies, one fixed");
    await expect(sceneLabels(page)).toContainText("total $96.11 · bug still here", PLAYS);
    await expect(sceneLabels(page)).toContainText("fix shipped · v2 only", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: A version in the URL");
  });

  test("breaks an app that doesn't check on sunset day, but not one that does", async ({
    page,
  }) => {
    await openModule(page);
    await openScenario(page, "Sunset day");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: An app that doesn’t check");
    await expect(sceneLabels(page)).toContainText("410 Gone · empty screen", PLAYS);

    await openStep(page, "Step 2: An app that checks its minimum version");
    await expect(sceneLabels(page)).toContainText("below minimum · please update", PLAYS);
  });

  test("explains the API gateway as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A version in a header");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "API gateway" })
      .click();
    await expect(explanation(page)).toContainText("front door");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Deprecation and Sunset headers");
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
