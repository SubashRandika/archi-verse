import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Disaster Recovery module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/disaster-recovery");
  await expect(page.getByRole("heading", { level: 1, name: "Disaster Recovery" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Disaster Recovery module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What can be lost");
    await expect(timeline(page)).toContainText("Backups you can trust");
    await expect(timeline(page)).toContainText("Getting going again");

    await openStep(page, "Step 5: Try to rebuild it");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Try to rebuild it" }),
    ).toBeVisible();
  });

  test("is found by its abbreviations", async ({ page }) => {
    await openModule(page);
    for (const words of ["RPO", "3-2-1", "ransomware", "failover site"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Disaster Recovery/ }).first()).toBeVisible();
    }
  });

  test("loses the whole place, and not just a machine", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: The whole castle is gone");
    await seesBriefly(sceneLabels(page), "one machine broke…");
    await seesBriefly(sceneLabels(page), "the spare took over ✓");
    await expect(sceneLabels(page)).toContainText("under water ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone, too ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("shop not found ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("last night’s copy ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("empty, but dry", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It needn’t be a flood.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("ඊයේ රෑ copy එක ✓", PLAYS);
  });

  test("loses less when it copies more often", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: How much may you lose?");
    await seesBriefly(sceneLabels(page), "copy from midnight");
    await seesBriefly(sceneLabels(page), "Kai’s lamp: saved ✓");
    await seesBriefly(sceneLabels(page), "18 hours missing");
    await seesBriefly(sceneLabels(page), "what lamp? ✗");
    await expect(sceneLabels(page)).toContainText("5 minutes, no more", PLAYS);
    await expect(sceneLabels(page)).toContainText("copy every 5 min ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("lamp: on its way ✓", PLAYS);
  });

  test("adds up the time until the shop is open again", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: How long may it take?");
    await seesBriefly(sceneLabels(page), "closed. How long?");
    await seesBriefly(sceneLabels(page), "30 min: what now?");
    await seesBriefly(sceneLabels(page), "2 h: fetching it all");
    await seesBriefly(sceneLabels(page), "1 h: building it up");
    await seesBriefly(sceneLabels(page), "30 min: checking it");
    await expect(sceneLabels(page)).toContainText("back at work after 4 h ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("keeps a copy where the water can’t reach it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Keep one somewhere else");
    await seesBriefly(sceneLabels(page), "backup: in the cellar");
    await seesBriefly(sceneLabels(page), "gone, too ✗");
    await seesBriefly(sceneLabels(page), "backup: wet, too ✗");
    await seesBriefly(sceneLabels(page), "what lamp? ✗");
    await expect(sceneLabels(page)).toContainText("far away and dry ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("under water ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("all orders are here ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("lamp: on its way ✓", PLAYS);
  });

  test("finds the empty backup by restoring it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Try to rebuild it");
    await seesBriefly(sceneLabels(page), "backup done ✓");
    await seesBriefly(sceneLabels(page), "0 orders inside ✗");
    await seesBriefly(sceneLabels(page), "what lamp? ✗");
    await seesBriefly(sceneLabels(page), "trying it out…");
    await seesBriefly(sceneLabels(page), "9,214 orders ✓");
    await expect(sceneLabels(page)).toContainText("newest: 5 min old ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("lamp: on its way ✓", PLAYS);
  });

  test("compares four ways to be ready", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Four ways to be ready");
    await seesBriefly(sceneLabels(page), "only a copy: hours");
    await seesBriefly(sceneLabels(page), "data ready: 30 minutes");
    await seesBriefly(sceneLabels(page), "both open: seconds");
    await seesBriefly(sceneLabels(page), "paying for two shops");
    await expect(sceneLabels(page)).toContainText("small, but on: minutes", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("now to the second site", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("practises the plan before it’s needed", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: A plan, and practice");
    await seesBriefly(sceneLabels(page), "who may switch over?");
    await seesBriefly(sceneLabels(page), "the plan was in here ✗");
    await seesBriefly(sceneLabels(page), "still closed…");
    await seesBriefly(sceneLabels(page), "practice: 3 steps wrong");
    await expect(sceneLabels(page)).toContainText("practice: 40 minutes ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("the plan’s here, too ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("Mia says: switch! ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
  });

  test("carries the new orders home before switching back", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The way back home");
    await seesBriefly(sceneLabels(page), "selling since yesterday");
    await seesBriefly(sceneLabels(page), "I stop at order 300");
    await seesBriefly(sceneLabels(page), "two orders are 301 ✗");
    await expect(sceneLabels(page)).toContainText("power’s back!", PLAYS);
    await expect(sceneLabels(page)).toContainText("mine start with B ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all orders are here ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("to the main site again", PLAYS);
    await expect(sceneLabels(page)).toContainText("lamp: on its way ✓", PLAYS);
  });

  test("survives the locked files with a copy nobody can change", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The locked files");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Every copy within reach");
    await seesBriefly(sceneLabels(page), "a stranger’s in here ✗");
    await expect(sceneLabels(page)).toContainText("locked. Pay up! ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("all copies deleted ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("shop’s closed ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("cut off from the rest", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: One copy that nobody can change" })
      .click();
    await seesBriefly(sceneLabels(page), "adding: yes. Delete: no");
    await expect(sceneLabels(page)).toContainText("not for 30 days ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("clean and new ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("new passwords ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Keep one somewhere else");
  });

  test("repairs an old mistake without losing the orders", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The mistake nobody noticed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Every new copy has it, too");
    await seesBriefly(sceneLabels(page), "copy done ✓");
    await expect(sceneLabels(page)).toContainText("lamp: 4 instead of 40", PLAYS);
    await expect(sceneLabels(page)).toContainText("a lamp for only 4?!", PLAYS);
    await expect(sceneLabels(page)).toContainText("7 copies, all wrong ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Take back only what’s broken" })
      .click();
    await seesBriefly(sceneLabels(page), "5,000 orders gone? ✗");
    await expect(sceneLabels(page)).toContainText("4 weeks old: lamp 40 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("40 prices repaired ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("lamp: 40. That’s fair ✓", PLAYS);
  });

  test("explains the Backup store as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Keep one somewhere else");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Backup store" })
      .click();
    await expect(explanation(page)).toContainText("Grandma’s photo album");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("under another account");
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
