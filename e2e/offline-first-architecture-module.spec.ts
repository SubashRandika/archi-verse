import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Offline-First Architecture module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/offline-first-architecture");
  await expect(
    page.getByRole("heading", { level: 1, name: "Offline-First Architecture" }),
  ).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Offline-First Architecture module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Write it down here first");
    await expect(timeline(page)).toContainText("Get it there safely");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 4: When the post goes");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "When the post goes" }),
    ).toBeVisible();
  });

  test("loses a count when there’s no signal", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: No signal, no work");
    await seesBriefly(sceneLabels(page), "3 more mugs");
    await seesBriefly(sceneLabels(page), "saving…");
    await expect(sceneLabels(page)).toContainText("can’t be reached ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("count lost ✗", PLAYS);
  });

  test("writes it down on the phone first", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The notebook");
    await expect(sceneLabels(page)).toContainText("mugs: 13 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("saved in 7 ms ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("not asked", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("In a browser, that’s IndexedDB.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("7 ms න් save ✓", PLAYS);
  });

  test("puts a letter in the outbox with every count", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The outbox");
    await seesBriefly(sceneLabels(page), "1 letter waiting");
    await expect(sceneLabels(page)).toContainText("mugs: 13 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 letters waiting", PLAYS);
    await expect(sceneLabels(page)).toContainText("saved here, not sent yet", PLAYS);
  });

  test("sends the letters in order", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: When the post goes");
    await seesBriefly(sceneLabels(page), "1 letter waiting");
    await expect(sceneLabels(page)).toContainText("oldest first", PLAYS);
    await expect(sceneLabels(page)).toContainText("+3 mugs: got it", PLAYS);
    await expect(sceneLabels(page)).toContainText("empty ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all sent ✓", PLAYS);
  });

  test("counts a letter once, even when it’s sent twice", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Posted twice, counted once");
    await seesBriefly(sceneLabels(page), "+3 mugs: got it");
    await seesBriefly(sceneLabels(page), "no answer: send again");
    await expect(sceneLabels(page)).toContainText("seen it: still 13 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("empty ✓", PLAYS);
  });

  test("fetches what Kai missed, with a deletion", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What did I miss?");
    await seesBriefly(sceneLabels(page), "plates: still here");
    await expect(sceneLabels(page)).toContainText("plates: removed", PLAYS);
    await expect(sceneLabels(page)).toContainText("what’s new since 41?", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 changes, now at 43", PLAYS);
    await expect(sceneLabels(page)).toContainText("up to date ✓", PLAYS);
  });

  test("loses a total, then adds up what was found", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Two people, one number");
    await seesBriefly(sceneLabels(page), "10, so now 12");
    await seesBriefly(sceneLabels(page), "15, should be 17 ✗");
    await expect(sceneLabels(page)).toContainText("+2", PLAYS);
    await expect(sceneLabels(page)).toContainText("+5", PLAYS);
    await expect(sceneLabels(page)).toContainText("17 ✓", PLAYS);
  });

  test("says what works offline", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: What should work offline?");
    await expect(sceneLabels(page)).toContainText("stock list: works", PLAYS);
    await expect(sceneLabels(page)).toContainText("counts: sent later", PLAYS);
    await expect(sceneLabels(page)).toContainText("paying: needs a signal", PLAYS);
    await expect(sceneLabels(page)).toContainText("pay when you’re upstairs", PLAYS);
  });

  test("gets stuck on one bad letter, then puts it aside", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The letter that blocks the post");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One bad letter");
    await expect(sceneLabels(page)).toContainText("422: no such shelf", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 letters stuck ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Put it to one side" }).click();
    await expect(sceneLabels(page)).toContainText("422: put it aside", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 letters: got them ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("please check one count", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: When the post goes");
  });

  test("loses a morning’s counts, then sends them sooner", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The morning that vanished");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: All gone");
    await seesBriefly(sceneLabels(page), "40 letters waiting");
    await expect(sceneLabels(page)).toContainText("all gone ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("heard nothing", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Don’t leave it in the tray" })
      .click();
    await expect(sceneLabels(page)).toContainText("38 letters: got them ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("asked to keep this", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 not sent. Sign out?", PLAYS);
  });

  test("explains the Outbox as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The outbox");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Outbox" })
      .click();
    await expect(explanation(page)).toContainText("The tray by the door");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("in the same transaction as the data");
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
