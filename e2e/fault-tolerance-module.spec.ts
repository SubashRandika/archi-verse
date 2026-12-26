import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Fault Tolerance module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/fault-tolerance");
  await expect(page.getByRole("heading", { level: 1, name: "Fault Tolerance" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Fault Tolerance module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Something always breaks");
    await expect(timeline(page)).toContainText("Keep it small");
    await expect(timeline(page)).toContainText("Ready for the next one");

    await openStep(page, "Step 5: The lookout");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The lookout" }),
    ).toBeVisible();
  });

  test("is found by the wall inside the ship", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("bulkhead");
    await expect(page.getByRole("link", { name: /^Fault Tolerance/ }).first()).toBeVisible();
  });

  test("turns a comma into a wrong total, and then stops it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One small hole");
    await seesBriefly(sceneLabels(page), "price: 30,00");
    await seesBriefly(sceneLabels(page), "2 × price = NaN");
    await seesBriefly(sceneLabels(page), "total: NaN ✗");
    await expect(sceneLabels(page)).toContainText("comma? that means 30", PLAYS);
    await expect(sceneLabels(page)).toContainText("total: 60 ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Fault, error, failure.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("comma ද? ඒ කියන්නේ 30", PLAYS);
  });

  test("finds the parts that everything depends on", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Which hole sinks the ship?");
    await seesBriefly(sceneLabels(page), "without me: no shop");
    await expect(sceneLabels(page)).toContainText("without me: fine", PLAYS);
    await expect(sceneLabels(page)).toContainText("without me: no orders", PLAYS);
    await expect(sceneLabels(page)).toContainText("without me: no way in", PLAYS);
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("error page ✗", PLAYS);
  });

  test("survives a stopped shop, and not a stopped database", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Two of everything?");
    await seesBriefly(sceneLabels(page), "open, too ✓");
    await seesBriefly(sceneLabels(page), "then I’ll ask Shop 2");
    await seesBriefly(sceneLabels(page), "ordered ✓");
    await expect(sceneLabels(page)).toContainText("can’t sell ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("error page ✗", PLAYS);
  });

  test("sells without stars once there’s a wall", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Walls inside the ship");
    await seesBriefly(sceneLabels(page), "10 of 10 lines busy ✗");
    await seesBriefly(sceneLabels(page), "can’t buy ✗");
    await expect(sceneLabels(page)).toContainText("no answer…", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 lines for Reviews", PLAYS);
    await expect(sceneLabels(page)).toContainText("no stars, but bought ✓", PLAYS);
  });

  test("notices a crash and silence, but not a wrong answer", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The lookout");
    await seesBriefly(sceneLabels(page), "I saw that ✓");
    await seesBriefly(sceneLabels(page), "3 calls, no answer");
    await expect(sceneLabels(page)).toContainText("both answer ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle: 3 euros", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle: 30 euros", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 or 30?", PLAYS);
  });

  test("starts again, and gives up in the end", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Start again, clean");
    await seesBriefly(sceneLabels(page), "all mixed up ✗");
    await seesBriefly(sceneLabels(page), "like new ✓");
    await seesBriefly(sceneLabels(page), "10 s, 20 s, 40 s…");
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("that’s enough: Mia!", PLAYS);
  });

  test("carries on from the last saved step", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: The logbook");
    await seesBriefly(sceneLabels(page), "1. paid");
    await seesBriefly(sceneLabels(page), "what’s done already?");
    await expect(sceneLabels(page)).toContainText("then I’ll pack it", PLAYS);
    await expect(sceneLabels(page)).toContainText("paid, packed, sent ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("one kettle, paid once ✓", PLAYS);
  });

  test("stops the drill, and repeats it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The lifeboat drill");
    await seesBriefly(sceneLabels(page), "still asking Shop 1");
    await seesBriefly(sceneLabels(page), "error page ✗");
    await seesBriefly(sceneLabels(page), "stop the drill!");
    await expect(sceneLabels(page)).toContainText("no answer? ask Shop 2", PLAYS);
    await expect(sceneLabels(page)).toContainText("stopped on purpose", PLAYS);
    await expect(sceneLabels(page)).toContainText("didn’t notice ✓", PLAYS);
  });

  test("sends two kettles with two captains, and one with numbers", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Two captains");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Not dead, only slow");
    await seesBriefly(sceneLabels(page), "frozen…");
    await expect(sceneLabels(page)).toContainText("Shop 1 is gone", PLAYS);
    await expect(sceneLabels(page)).toContainText("where was I? Sending!", PLAYS);
    await expect(sceneLabels(page)).toContainText("sent twice ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("two kettles? ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: The newest number wins" }).click();
    await seesBriefly(sceneLabels(page), "newest: 2");
    await expect(sceneLabels(page)).toContainText("I’m number 2 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 is too old: no ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("one kettle ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: The lookout");
  });

  test("is stuck behind a poison order, and then puts it aside", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The poison order");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It breaks every copy");
    await expect(sceneLabels(page)).toContainText("order 4: crash ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("4 first, then 5 to 10", PLAYS);
    await expect(sceneLabels(page)).toContainText("again, and again…", PLAYS);
    await expect(sceneLabels(page)).toContainText("where’s my kettle? ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Put it aside" }).click();
    await seesBriefly(sceneLabels(page), "order 4: try 3 of 3");
    await expect(sceneLabels(page)).toContainText("order 4: put aside", PLAYS);
    await expect(sceneLabels(page)).toContainText("5 to 10: done ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("there it is ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("Mia, see order 4", PLAYS);
  });

  test("explains the Lookout as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Start again, clean");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Lookout" })
      .click();
    await expect(explanation(page)).toContainText("Sits up on the mast");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("starts them again with growing pauses");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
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
