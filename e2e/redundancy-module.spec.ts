import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Redundancy module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/redundancy");
  await expect(page.getByRole("heading", { level: 1, name: "Redundancy" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Redundancy module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("How many spares?");
    await expect(timeline(page)).toContainText("Two notebooks");
    await expect(timeline(page)).toContainText("Spares you can trust");

    await openStep(page, "Step 6: Changing over");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Changing over" }),
    ).toBeVisible();
  });

  test("is found by the names of its spares", async ({ page }) => {
    await openModule(page);
    for (const words of ["standby", "active-active", "N+1"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Redundancy/ }).first()).toBeVisible();
    }
  });

  test("needs a third shop for the rush", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One more than you need");
    await seesBriefly(sceneLabels(page), "I can do 50 a second");
    await seesBriefly(sceneLabels(page), "70 for 50: too many ✗");
    await seesBriefly(sceneLabels(page), "still waiting… ✗");
    await seesBriefly(sceneLabels(page), "one more ✓");
    await expect(sceneLabels(page)).toContainText("rush: 70 a second", PLAYS);
    await expect(sceneLabels(page)).toContainText("35 for me ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("35 for me, too ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Always count without the one that’s gone.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("සෙනඟ: තත්පරේට 70යි", PLAYS);
  });

  test("lets all shops work, or keeps one waiting", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Play or wait?");
    await seesBriefly(sceneLabels(page), "one for each of you");
    await seesBriefly(sceneLabels(page), "I’m only waiting…");
    await seesBriefly(sceneLabels(page), "just a moment…");
    await expect(sceneLabels(page)).toContainText("Shop 3, your turn!", PLAYS);
    await expect(sceneLabels(page)).toContainText("working ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("waits less for a spare that’s ready", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: How ready is the spare?");
    await seesBriefly(sceneLabels(page), "switched off");
    await seesBriefly(sceneLabels(page), "start, read prices…");
    await seesBriefly(sceneLabels(page), "waiting, waiting…");
    await seesBriefly(sceneLabels(page), "on, but no prices");
    await expect(sceneLabels(page)).toContainText("on, prices ready ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("writes each order down twice", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Copy the orders");
    await seesBriefly(sceneLabels(page), "I write it down, too");
    await expect(sceneLabels(page)).toContainText("I’ll ask the Orders DB", PLAYS);
    await expect(sceneLabels(page)).toContainText("order 7 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("order 7, too ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("loses an order, and then waits for the copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Say yes now, or wait?");
    await seesBriefly(sceneLabels(page), "yes! I’ll pass it on");
    await seesBriefly(sceneLabels(page), "order 8? What’s that? ✗");
    await seesBriefly(sceneLabels(page), "where’s my kettle? ✗");
    await seesBriefly(sceneLabels(page), "wait for the copy…");
    await expect(sceneLabels(page)).toContainText("I’ve got it ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered, a bit later ✓", PLAYS);
  });

  test("tells the shops who’s in charge", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Changing over");
    await seesBriefly(sceneLabels(page), "Orders DB? Hello? ✗");
    await seesBriefly(sceneLabels(page), "can’t buy ✗");
    await expect(sceneLabels(page)).toContainText("now I’m in charge ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("who’s in charge?", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("now I’m the copy", PLAYS);
  });

  test("survives a power cut in one of three towns", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Not on the same bus");
    await seesBriefly(sceneLabels(page), "nobody’s there ✗");
    await seesBriefly(sceneLabels(page), "in the north");
    await expect(sceneLabels(page)).toContainText("in the south", PLAYS);
    await expect(sceneLabels(page)).toContainText("in the east", PLAYS);
    await expect(sceneLabels(page)).toContainText("no power ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("now I’m in charge ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("and who’s my spare?", PLAYS);
  });

  test("swaps on purpose, and is ready for the real day", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Let everyone play");
    await seesBriefly(sceneLabels(page), "waiting for a year…");
    await seesBriefly(sceneLabels(page), "old password ✗");
    await seesBriefly(sceneLabels(page), "can’t buy ✗");
    await seesBriefly(sceneLabels(page), "your turn today!");
    await seesBriefly(sceneLabels(page), "in charge ✓");
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("I did that on Tuesday ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("copies a mistake, and goes back to the backup", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The copied mistake");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The copy does it, too");
    await expect(sceneLabels(page)).toContainText("delete all orders ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("deleted, too ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("no orders at all ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("where’s my order? ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Yesterday’s notebook" }).click();
    await seesBriefly(sceneLabels(page), "last night’s backup");
    await expect(sceneLabels(page)).toContainText("+ today, until 14:59 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("order 7, too ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("there it is ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Say yes now, or wait?");
  });

  test("finds a copy that stopped following", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The notebook that stopped");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Three weeks behind");
    await seesBriefly(sceneLabels(page), "no news from there…");
    await seesBriefly(sceneLabels(page), "order 7, 8, 9… ✓");
    await expect(sceneLabels(page)).toContainText("three weeks old ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("my order’s gone? ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: How far behind?" }).click();
    await seesBriefly(sceneLabels(page), "I’m at order 7");
    await seesBriefly(sceneLabels(page), "2 behind: call Mia!");
    await expect(sceneLabels(page)).toContainText("at order 9, too ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("there it is ✓", PLAYS);
  });

  test("explains the Orders copy as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Changing over");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Orders copy" })
      .click();
    await expect(explanation(page)).toContainText("The child with the second book");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It isn’t a backup.");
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
