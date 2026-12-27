import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Availability and Reliability module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/availability-and-reliability");
  await expect(
    page.getByRole("heading", { level: 1, name: "Availability and Reliability" }),
  ).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Availability and Reliability module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What the words mean");
    await expect(timeline(page)).toContainText("Making a promise");
    await expect(timeline(page)).toContainText("Changing the number");

    await openStep(page, "Step 5: A budget for mistakes");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "A budget for mistakes" }),
    ).toBeVisible();
  });

  test("is found by its abbreviations", async ({ page }) => {
    await openModule(page);
    for (const words of ["SLO", "error budget", "nines"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(
        page.getByRole("link", { name: /^Availability and Reliability/ }).first(),
      ).toBeVisible();
    }
  });

  test("is open, but hands out the wrong bread", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Open, but wrong");
    await seesBriefly(sceneLabels(page), "here you are! ✓");
    await seesBriefly(sceneLabels(page), "white bread?! ✗");
    await seesBriefly(sceneLabels(page), "answered: 100%");
    await expect(sceneLabels(page)).toContainText("right bread: 95%", PLAYS);
    await expect(sceneLabels(page)).toContainText("rye bread ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The words overlap.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("හරි පාන්: 95%", PLAYS);
  });

  test("turns nines into minutes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Counting the nines");
    await seesBriefly(sceneLabels(page), "99%: 7 hours");
    await seesBriefly(sceneLabels(page), "99.9%: 43 minutes");
    await seesBriefly(sceneLabels(page), "99.99%: 4 minutes");
    await seesBriefly(sceneLabels(page), "stopped ✗");
    await seesBriefly(sceneLabels(page), "closed? How long?");
    await expect(sceneLabels(page)).toContainText("back after 10 min ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("99.98% this month", PLAYS);
  });

  test("counts good orders instead of asking the door", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Ask the customers");
    await seesBriefly(sceneLabels(page), "open: 100%");
    await seesBriefly(sceneLabels(page), "can’t take money ✗");
    await seesBriefly(sceneLabels(page), "order failed ✗");
    await seesBriefly(sceneLabels(page), "good orders: 70%");
    await expect(sceneLabels(page)).toContainText("I’m open ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("good and quick: 53%", PLAYS);
    await expect(sceneLabels(page)).toContainText("works again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("repairs between the goal and the promise", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A goal and a contract");
    await seesBriefly(sceneLabels(page), "our goal: 99.9%");
    await seesBriefly(sceneLabels(page), "our promise: 99.5%");
    await seesBriefly(sceneLabels(page), "some orders fail…");
    await expect(sceneLabels(page)).toContainText("99.7%: under our goal", PLAYS);
    await expect(sceneLabels(page)).toContainText("repaired ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("spends the budget on something new", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A budget for mistakes");
    await seesBriefly(sceneLabels(page), "1,000 mistakes left");
    await seesBriefly(sceneLabels(page), "try again, please");
    await expect(sceneLabels(page)).toContainText("new: birthday cakes!", PLAYS);
    await expect(sceneLabels(page)).toContainText("800 mistakes left", PLAYS);
    await expect(sceneLabels(page)).toContainText("birthday cake ✓", PLAYS);
  });

  test("finds a second way to pay", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: In a row, or side by side");
    await seesBriefly(sceneLabels(page), "together: 97%");
    await seesBriefly(sceneLabels(page), "order failed ✗");
    await expect(sceneLabels(page)).toContainText("or pay at the counter", PLAYS);
    await expect(sceneLabels(page)).toContainText("not now ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered, pay later ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("together: 98%", PLAYS);
  });

  test("gets back faster the second time", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Break less, or mend faster");
    await seesBriefly(sceneLabels(page), "60 minutes gone");
    await seesBriefly(sceneLabels(page), "I’ll go elsewhere ✗");
    await seesBriefly(sceneLabels(page), "stopped again ✗");
    await expect(sceneLabels(page)).toContainText("back to yesterday’s", PLAYS);
    await expect(sceneLabels(page)).toContainText("10 minutes gone", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("chooses a goal for each thing", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The price of one more nine");
    await seesBriefly(sceneLabels(page), "99.99% for all?");
    await seesBriefly(sceneLabels(page), "a spare, please");
    await seesBriefly(sceneLabels(page), "somebody at night, too");
    await seesBriefly(sceneLabels(page), "no signal…");
    await expect(sceneLabels(page)).toContainText("orders: 99.95%", PLAYS);
    await expect(sceneLabels(page)).toContainText("cake photos: 99%", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("counts the same outage by the clock and by orders", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Same outage, different hour");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Twenty minutes at night");
    await seesBriefly(sceneLabels(page), "by the clock: 98.6%");
    await expect(sceneLabels(page)).toContainText("zzz…", PLAYS);
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("by orders: 99.8%", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Twenty minutes in the rush" })
      .click();
    await seesBriefly(sceneLabels(page), "by the clock: 98.6%");
    await expect(sceneLabels(page)).toContainText("everybody’s here!", PLAYS);
    await expect(sceneLabels(page)).toContainText("no rolls today ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("by orders: 92.6%", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Ask the customers");
  });

  test("saves the budget with a small tray", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The budget runs out");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: All at once, for everybody");
    await seesBriefly(sceneLabels(page), "new version for all!");
    await expect(sceneLabels(page)).toContainText("order failed ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("budget: 0 left ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("only repairs now", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: First a small tray" }).click();
    await seesBriefly(sceneLabels(page), "new version for 1 in 10");
    await seesBriefly(sceneLabels(page), "try again, please");
    await seesBriefly(sceneLabels(page), "it’s going too fast!");
    await expect(sceneLabels(page)).toContainText("back to yesterday’s ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("993 mistakes left", PLAYS);
  });

  test("explains the Scoreboard as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Ask the customers");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Scoreboard" })
      .click();
    await expect(explanation(page)).toContainText("The board on the wall");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("how much of the error budget is left");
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
