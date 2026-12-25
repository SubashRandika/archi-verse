import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Graceful Degradation module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/graceful-degradation");
  await expect(page.getByRole("heading", { level: 1, name: "Graceful Degradation" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Graceful Degradation module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What must stay on");
    await expect(timeline(page)).toContainText("Switching off");
    await expect(timeline(page)).toContainText("Lights back on");

    await openStep(page, "Step 5: The switch on the wall");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The switch on the wall" }),
    ).toBeVisible();
  });

  test("is found by the name for its switch", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("kill switch");
    await expect(page.getByRole("link", { name: /^Graceful Degradation/ }).first()).toBeVisible();
  });

  test("closes the shop for one missing answer, and then doesn’t", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: All or nothing");
    await seesBriefly(sceneLabels(page), "one missing: stop ✗");
    await seesBriefly(sceneLabels(page), "shop closed? ✗");
    await seesBriefly(sceneLabels(page), "open, but nobody comes");
    await expect(sceneLabels(page)).toContainText("fine without ideas", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle and Buy ✓", PLAYS);
  });

  test("sorts what must work from what’s nice to have", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The fridge before the TV");
    await expect(sceneLabels(page)).toContainText("must work", PLAYS);
    await expect(sceneLabels(page)).toContainText("should work", PLAYS);
    await expect(sceneLabels(page)).toContainText("nice to have", PLAYS);
    await expect(sceneLabels(page)).toContainText("the list, for later", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Decide before you need it.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("වැඩ කරන්නම ඕනේ", PLAYS);
  });

  test("finds the wire that nobody knew about", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The hidden wire");
    await seesBriefly(sceneLabels(page), "waiting for Ideas…");
    await seesBriefly(sceneLabels(page), "Buy is stuck ✗");
    await expect(sceneLabels(page)).toContainText("0.3 s, then go on", PLAYS);
    await expect(sceneLabels(page)).toContainText("it’s mine ✓", PLAYS);
  });

  test("goes down one step at a time, and keeps selling", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: One step down");
    await seesBriefly(sceneLabels(page), "chosen for Kai ✓");
    await seesBriefly(sceneLabels(page), "too slow to choose");
    await seesBriefly(sceneLabels(page), "popular ones, then");
    await expect(sceneLabels(page)).toContainText("no ideas today", PLAYS);
    await expect(sceneLabels(page)).toContainText("a photo, not 3D", PLAYS);
    await expect(sceneLabels(page)).toContainText("selling all the time ✓", PLAYS);
  });

  test("switches off something that isn’t broken", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The switch on the wall");
    await seesBriefly(sceneLabels(page), "kettle → 9 kettles?");
    await seesBriefly(sceneLabels(page), "everything’s slow");
    await expect(sceneLabels(page)).toContainText("ideas: off", PLAYS);
    await expect(sceneLabels(page)).toContainText("off, on purpose", PLAYS);
    await expect(sceneLabels(page)).toContainText("quick again ✓", PLAYS);
  });

  test("leaves out the extras when there’s too much work", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Too much for the battery");
    await seesBriefly(sceneLabels(page), "1.4 × too much");
    await seesBriefly(sceneLabels(page), "48 of 599 sold ✗");
    await seesBriefly(sceneLabels(page), "still waiting ✗");
    await expect(sceneLabels(page)).toContainText("long line: no extras", PLAYS);
    await expect(sceneLabels(page)).toContainText("off for now", PLAYS);
    await expect(sceneLabels(page)).toContainText("599 of 599 sold ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("got it ✓", PLAYS);
  });

  test("uses the plan every day, so that it works when it’s needed", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Practise in the dark");
    await seesBriefly(sceneLabels(page), "list? it’s gone ✗");
    await seesBriefly(sceneLabels(page), "error page ✗");
    await seesBriefly(sceneLabels(page), "1 in 100, every day");
    await expect(sceneLabels(page)).toContainText("list’s back ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle and Buy ✓", PLAYS);
  });

  test("brings the ideas back slowly, and remembers the reviews", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: One lamp at a time");
    await seesBriefly(sceneLabels(page), "ideas: on for all");
    await seesBriefly(sceneLabels(page), "2,517 turned away ✗");
    await seesBriefly(sceneLabels(page), "10 %, 20 %, 30 %…");
    await seesBriefly(sceneLabels(page), "still off?");
    await expect(sceneLabels(page)).toContainText("keeping up ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ideas are back ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all on ✓", PLAYS);
  });

  test("breaks the switches, then goes on from memory", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The switch was in the dark");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Nobody can find the switch");
    await expect(sceneLabels(page)).toContainText("no switches: stop ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("error page ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("me too!", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Remember where they were" }).click();
    await seesBriefly(sceneLabels(page), "as of 2 minutes ago");
    await expect(sceneLabels(page)).toContainText("kettle and Buy ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("new here: no extras", PLAYS);
    await expect(sceneLabels(page)).toContainText("selling ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: The switch on the wall");
  });

  test("flickers with one limit, and is steady with two", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "On, off, on, off");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One limit for both");
    await seesBriefly(sceneLabels(page), "95 %: ideas off");
    await seesBriefly(sceneLabels(page), "60 %: ideas on");
    await expect(sceneLabels(page)).toContainText("226 times an hour ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("there? gone? there? ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Two limits" }).click();
    await seesBriefly(sceneLabels(page), "60 %: still off");
    await seesBriefly(sceneLabels(page), "under 45 %: ideas on");
    await expect(sceneLabels(page)).toContainText("80 %, and it’s calm ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("nice and steady ✓", PLAYS);
  });

  test("explains the Switchboard as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The switch on the wall");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Switchboard" })
      .click();
    await expect(explanation(page)).toContainText("The switches on the wall, one for each thing");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Holds one switch for each optional feature");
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
