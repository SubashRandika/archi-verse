import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Logging module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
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
  await gotoReady(page, "/learn/logging");
  await expect(page.getByRole("heading", { level: 1, name: "Logging" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Logging module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Notes worth reading");
    await expect(timeline(page)).toContainText("Good habits");
    await expect(timeline(page)).toContainText("Too many notes");

    await openStep(page, "Step 5: Write an error down once");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Write an error down once" }),
    ).toBeVisible();
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["log levels", "JSON logs", "log rotation", "console.log", "error track"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Logging/ }).first()).toBeVisible();
    }
  });

  test("finds out what happened yesterday", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: What happened yesterday?");
    await seesBriefly(sceneLabels(page), "bringing it back…");
    await seesBriefly(sceneLabels(page), "you still have it ✗");
    await seesBriefly(sceneLabels(page), "yesterday? No idea");
    await expect(sceneLabels(page)).toContainText("18:42: lock 7 jammed", PLAYS);
    await expect(sceneLabels(page)).toContainText("so it is back! ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("rental ended ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("A program forgets.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("rental එක ඉවරයි ✓", PLAYS);
  });

  test("writes notes with names for everything", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: A note with everything in it");
    await seesBriefly(sceneLabels(page), "didn’t work");
    await seesBriefly(sceneLabels(page), "what didn’t? Whose?");
    await expect(sceneLabels(page)).toContainText("rental 42, bike 7", PLAYS);
    await expect(sceneLabels(page)).toContainText("rental 42, lock 7", PLAYS);
    await expect(sceneLabels(page)).toContainText("rental 42: 4 notes ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("now I get it ✓", PLAYS);
  });

  test("finds the error once the quiet notes are gone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: How loud?");
    await seesBriefly(sceneLabels(page), "debug: 12 notes each");
    await seesBriefly(sceneLabels(page), "14,010 notes");
    await seesBriefly(sceneLabels(page), "where’s the error?");
    await expect(sceneLabels(page)).toContainText("info and louder ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("2,010 notes", PLAYS);
    await expect(sceneLabels(page)).toContainText("error: no answer ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("there it is ✓", PLAYS);
  });

  test("puts a whole return into one line", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: One line for the whole job");
    await seesBriefly(sceneLabels(page), "20 little notes…");
    await seesBriefly(sceneLabels(page), "50 returns, all mixed");
    await seesBriefly(sceneLabels(page), "reading 972 lines…");
    await expect(sceneLabels(page)).toContainText("one note at the end ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("50 returns, 50 notes ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all in one line ✓", PLAYS);
  });

  test("writes one jammed lock down once", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Write an error down once");
    await seesBriefly(sceneLabels(page), "lock 7: no answer ✗");
    await seesBriefly(sceneLabels(page), "return failed ✗");
    await seesBriefly(sceneLabels(page), "3 errors");
    await seesBriefly(sceneLabels(page), "3 things broken?!");
    await expect(sceneLabels(page)).toContainText("I’ll pass it on", PLAYS);
    await expect(sceneLabels(page)).toContainText("once, with its cause ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 error ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("lock 7 needs oil ✓", PLAYS);
  });

  test("keeps the notes when a machine is replaced", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Out of the program");
    await seesBriefly(sceneLabels(page), "notes stay with me");
    await seesBriefly(sceneLabels(page), "machine replaced ✗");
    await seesBriefly(sceneLabels(page), "no notes at all ✗");
    await expect(sceneLabels(page)).toContainText("I just say it ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("I’m listening ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("kept safe ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all still here ✓", PLAYS);
  });

  test("counts repeated lines, so that Kai doesn’t wait", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: When writing gets in the way");
    await seesBriefly(sceneLabels(page), "1,000 lines each time");
    await seesBriefly(sceneLabels(page), "slow today…");
    await seesBriefly(sceneLabels(page), "lock 7, lock 7, lock 7");
    await expect(sceneLabels(page)).toContainText("lock 7: again, again…", PLAYS);
    await expect(sceneLabels(page)).toContainText("same again: 999 times ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("quick again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("oh, a flat tyre! ✓", PLAYS);
  });

  test("throws old notes away, and finds the rest at once", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Find it, and throw it away");
    await seesBriefly(sceneLabels(page), "three years of notes");
    await seesBriefly(sceneLabels(page), "searching…");
    await expect(sceneLabels(page)).toContainText("14 days, then gone ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("which bike was mine?", PLAYS);
    await expect(sceneLabels(page)).toContainText("found it at once ✓", PLAYS);
  });

  test("hears about an error on Kai’s phone", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Only on Kai’s phone");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Nobody hears about it");
    await seesBriefly(sceneLabels(page), "nothing happens…");
    await expect(sceneLabels(page)).toContainText("error: no map ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("nobody’s asked me", PLAYS);
    await expect(sceneLabels(page)).toContainText("0 errors ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all quiet today", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: The page sends it home" }).click();
    await seesBriefly(sceneLabels(page), "error: sent home ✓");
    await expect(sceneLabels(page)).toContainText("from app 2.3, thanks ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("12 times since noon", PLAYS);
    await expect(sceneLabels(page)).toContainText("only in app 2.3 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("the map’s back ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Write an error down once");
  });

  test("stops a log file from filling the disk", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The notebook is full");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The file grows and grows");
    await seesBriefly(sceneLabels(page), "log file: 40 GB");
    await expect(sceneLabels(page)).toContainText("disk full ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t rent a bike ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("last note: 03:12 ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Always a fresh page" }).click();
    await seesBriefly(sceneLabels(page), "new file every 10 MB ✓");
    await expect(sceneLabels(page)).toContainText("already collected ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("oldest one: deleted ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 files, no more ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("bike rented ✓", PLAYS);
  });

  test("explains the Log collector as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Out of the program");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Log collector" })
      .click();
    await expect(explanation(page)).toContainText("Grandma in the next room");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("passes it on in bundles");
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
