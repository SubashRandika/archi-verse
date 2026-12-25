import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Fallback UI module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/fallback-ui");
  await expect(page.getByRole("heading", { level: 1, name: "Fallback UI" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Fallback UI module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("While you wait");
    await expect(timeline(page)).toContainText("When it doesn’t come");
    await expect(timeline(page)).toContainText("The show goes on");

    await openStep(page, "Step 4: Empty isn’t broken");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Empty isn’t broken" }),
    ).toBeVisible();
  });

  test("is found by what people see while they wait", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("spinner");
    await expect(page.getByRole("link", { name: /^Fallback UI/ }).first()).toBeVisible();
  });

  test("shows nothing, then each box as soon as it’s ready", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A blank page");
    await seesBriefly(sceneLabels(page), "blank…");
    await seesBriefly(sceneLabels(page), "broken? bye ✗");
    await expect(sceneLabels(page)).toContainText("3 s today", PLAYS);
    await expect(sceneLabels(page)).toContainText("ready ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("something to read ✓", PLAYS);
  });

  test("saves the place, so nothing moves", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Save the seat");
    await seesBriefly(sceneLabels(page), "about to press Buy");
    await seesBriefly(sceneLabels(page), "+300 px ✗");
    await seesBriefly(sceneLabels(page), "that wasn’t Buy! ✗");
    await expect(sceneLabels(page)).toContainText("saved: 300 px", PLAYS);
    await expect(sceneLabels(page)).toContainText("pressed Buy ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The size matters more than the look.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("Buy එබුවා ✓", PLAYS);
  });

  test("waits a moment before it shows anything grey", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Don’t flicker");
    await seesBriefly(sceneLabels(page), "grey for 0.05 s");
    await seesBriefly(sceneLabels(page), "what was that?");
    await seesBriefly(sceneLabels(page), "0.2 s: not yet");
    await expect(sceneLabels(page)).toContainText("no flash ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("slow: grey now", PLAYS);
  });

  test("tells empty from broken", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Empty isn’t broken");
    await seesBriefly(sceneLabels(page), "200: none yet");
    await seesBriefly(sceneLabels(page), "(nothing)");
    await seesBriefly(sceneLabels(page), "none? or broken?");
    await seesBriefly(sceneLabels(page), "none yet: be the first!");
    await expect(sceneLabels(page)).toContainText("couldn’t load ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("503 ✗", PLAYS);
  });

  test("says something useful, and tries only the reviews again", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Say something useful");
    await seesBriefly(sceneLabels(page), "Error: undefined ✗");
    await seesBriefly(sceneLabels(page), "can I still buy it? ✗");
    await seesBriefly(sceneLabels(page), "no reviews right now");
    await expect(sceneLabels(page)).toContainText("I can still buy it ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("4.6 stars ✓", PLAYS);
  });

  test("has a stand-in for most things, but not for the price", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The understudy");
    await seesBriefly(sceneLabels(page), "€29, or was it? ✗");
    await expect(sceneLabels(page)).toContainText("from yesterday: 4.6", PLAYS);
    await expect(sceneLabels(page)).toContainText("popular today", PLAYS);
    await expect(sceneLabels(page)).toContainText("no price: can’t buy yet", PLAYS);
  });

  test("makes the hole smaller", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: How big is the hole?");
    await seesBriefly(sceneLabels(page), "crashed ✗");
    await seesBriefly(sceneLabels(page), "all gone ✗");
    await seesBriefly(sceneLabels(page), "sorry, no page");
    await expect(sceneLabels(page)).toContainText("net: just this box", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle ✓, reviews ✗", PLAYS);
  });

  test("tells Mia, too", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Tell everybody");
    await seesBriefly(sceneLabels(page), "…? ✗");
    await seesBriefly(sceneLabels(page), "4.6 stars");
    await seesBriefly(sceneLabels(page), "says: loading reviews");
    await expect(sceneLabels(page)).toContainText("says: reviews are here", PLAYS);
    await expect(sceneLabels(page)).toContainText("Mia’s here ✓", PLAYS);
  });

  test("loses the fallback as well, then puts plain words under it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The understudy’s ill, too");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It needs the same help");
    await seesBriefly(sceneLabels(page), "plan B: best reviews");
    await expect(sceneLabels(page)).toContainText("plan B broke, too ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("all gone ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: One that needs nothing" }).click();
    await seesBriefly(sceneLabels(page), "plan C: plain words");
    await expect(sceneLabels(page)).toContainText("no reviews right now", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 6: The understudy");
  });

  test("hides a problem for a week, then reports it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Nobody noticed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A week without reviews");
    await expect(sceneLabels(page)).toContainText("down since Monday ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("looks fine ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("nobody told us", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Ring the bell" }).click();
    await seesBriefly(sceneLabels(page), "fallback: reported");
    await expect(sceneLabels(page)).toContainText("412 today: alarm!", PLAYS);
    await expect(sceneLabels(page)).toContainText("mended ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("4.6 stars ✓", PLAYS);
  });

  test("explains the Price box as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The understudy");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Price box" })
      .click();
    await expect(explanation(page)).toContainText(
      "The part of the play that you can’t do without.",
    );

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("a guessed price would be a false promise");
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
