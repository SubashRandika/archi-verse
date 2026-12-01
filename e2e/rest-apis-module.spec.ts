import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test } from "./support";

/**
 * The REST APIs module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/rest-apis");
  await expect(page.getByRole("heading", { level: 1, name: "REST APIs" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("REST APIs module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Resources, not actions");
    await expect(timeline(page)).toContainText("Beyond create, read, update, delete");

    await openStep(page, "Step 5: Changing data safely: PUT, PATCH and If-Match");
    await expect(
      explanation(page).getByRole("heading", {
        level: 2,
        name: "Changing data safely: PUT, PATCH and If-Match",
      }),
    ).toBeVisible();
  });

  test("models resources, methods and representations", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Things with addresses");
    await expect(sceneLabels(page)).toContainText("1 order · 1 address", PLAYS);

    await openStep(page, "Step 2: The same few words everywhere");
    await expect(sceneLabels(page)).toContainText("201 · Location /orders/1043", PLAYS);

    await openStep(page, "Step 3: What you get is a representation");
    await expect(sceneLabels(page)).toContainText("3 orders · 2 fields each", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("orders 3 · fields 2 බැගින්");
  });

  test("lets any copy answer and refuses a change based on an old version", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Every request stands alone");
    await expect(sceneLabels(page)).toContainText("any copy can answer", PLAYS);

    await openStep(page, "Step 5: Changing data safely: PUT, PATCH and If-Match");
    await expect(sceneLabels(page)).toContainText("v3 → v4", PLAYS);
    await expect(sceneLabels(page)).toContainText("note saved · v5", PLAYS);
  });

  test("returns field errors, runs a long job and follows links", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Errors a client can act on");
    await expect(sceneLabels(page)).toContainText("422 · 2 field errors", PLAYS);
    await expect(sceneLabels(page)).toContainText("shown next to 2 fields", PLAYS);

    await openStep(page, "Step 7: Actions and long jobs");
    await expect(sceneLabels(page)).toContainText("done · file ready", PLAYS);

    await openStep(page, "Step 8: Links, and the front end’s side");
    await expect(sceneLabels(page)).toContainText("refetch ['orders']", PLAYS);
  });

  test("loses the session when the server remembers you", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The server remembers you");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The other copy doesn’t know you");
    await expect(sceneLabels(page)).toContainText("who are you? · logged out", PLAYS);

    await openStep(page, "Step 2: Sticky sessions, then a restart");
    await expect(sceneLabels(page)).toContainText("restart · session lost", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Every request stands alone");
  });

  test("silently loses an edit without If-Match", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Without If-Match");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The last write wins");
    await expect(sceneLabels(page)).toContainText("address fix lost", PLAYS);
    await expect(sceneLabels(page)).toContainText("old address back", PLAYS);
  });

  test("explains the Load balancer as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Every request stands alone");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Load balancer" })
      .click();
    await expect(explanation(page)).toContainText("person at the door");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("sticky sessions");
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
