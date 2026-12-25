import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Timeout Handling module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/timeout-handling");
  await expect(page.getByRole("heading", { level: 1, name: "Timeout Handling" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Timeout Handling module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("How long to wait");
    await expect(timeline(page)).toContainText("Limits that fit together");
    await expect(timeline(page)).toContainText("When time runs out");

    await openStep(page, "Step 4: One budget");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "One budget" }),
    ).toBeVisible();
  });

  test("is found by the error people see", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("504");
    await expect(page.getByRole("link", { name: /^Timeout Handling/ }).first()).toBeVisible();
  });

  test("waits for ever, then gets a limit", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Waiting for ever");
    await seesBriefly(sceneLabels(page), "buying…");
    await seesBriefly(sceneLabels(page), "50 waiting, no limit ✗");
    await expect(sceneLabels(page)).toContainText("stuck ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 s, and that’s enough", PLAYS);
    await expect(sceneLabels(page)).toContainText("sorry, try later", PLAYS);
  });

  test("tells four waits apart", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Which wait?");
    await seesBriefly(sceneLabels(page), "connect: up to 1 s");
    await seesBriefly(sceneLabels(page), "first answer: up to 4 s");
    await seesBriefly(sceneLabels(page), "stopped halfway");
    await seesBriefly(sceneLabels(page), "silence: up to 2 s");
    await expect(sceneLabels(page)).toContainText("all of it: up to 6 s", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Silence is different from slowness.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("ඔක්කොමටම: 6 s", PLAYS);
  });

  test("finds a limit that’s just right", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Not too short, not too long");
    await seesBriefly(sceneLabels(page), "0.16 s: too short ✗");
    await seesBriefly(sceneLabels(page), "30 s: too long");
    await expect(sceneLabels(page)).toContainText("usually 0.12 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("1.2 s: just right ✓", PLAYS);
  });

  test("gives the whole job one budget", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: One budget");
    await seesBriefly(sceneLabels(page), "14 seconds…");
    await seesBriefly(sceneLabels(page), "8 s for everything");
    await seesBriefly(sceneLabels(page), "3.5 s left");
    await expect(sceneLabels(page)).toContainText("an answer after 8 s", PLAYS);
  });

  test("puts the limits in the right order", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The outside waits longest");
    await seesBriefly(sceneLabels(page), "gave up: no idea why ✗");
    await seesBriefly(sceneLabels(page), "still waiting…");
    await seesBriefly(sceneLabels(page), "my limit: 10 s");
    await expect(sceneLabels(page)).toContainText("my limit: 8 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("Payments is slow", PLAYS);
    await expect(sceneLabels(page)).toContainText("now I know why ✓", PLAYS);
  });

  test("stops the work, not only the waiting", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Really stop");
    await seesBriefly(sceneLabels(page), "still searching…");
    await seesBriefly(sceneLabels(page), "busy for nobody ✗");
    await expect(sceneLabels(page)).toContainText("Kai’s gone: stop", PLAYS);
    await expect(sceneLabels(page)).toContainText("stopped ✓", PLAYS);
  });

  test("finds out what happened to a late payment", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: “Too late” isn’t “no”");
    await seesBriefly(sceneLabels(page), "no answer in time");
    await seesBriefly(sceneLabels(page), "we’re checking…");
    await expect(sceneLabels(page)).toContainText("42? Paid, once ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("it’s yours ✓", PLAYS);
  });

  test("tells Kai what’s going on", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: What Kai sees");
    await seesBriefly(sceneLabels(page), "0.1 s: pressed");
    await seesBriefly(sceneLabels(page), "1 s: working on it…");
    await seesBriefly(sceneLabels(page), "5 s: still going. Stop?");
    await expect(sceneLabels(page)).toContainText("order 42: paying", PLAYS);
    await expect(sceneLabels(page)).toContainText("202: I’m on it", PLAYS);
    await expect(sceneLabels(page)).toContainText("we’ll let you know ✓", PLAYS);
  });

  test("shuts the door too soon, then lets the caller shut it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The door that shut too soon");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: An error, now and then");
    await seesBriefly(sceneLabels(page), "kept, to use again");
    await expect(sceneLabels(page)).toContainText("5 s quiet: shutting", PLAYS);
    await expect(sceneLabels(page)).toContainText("502 ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("an error, just once ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Let the caller shut the door" })
      .click();
    await expect(sceneLabels(page)).toContainText("60 s quiet: I’ll shut it", PLAYS);
    await expect(sceneLabels(page)).toContainText("no more surprises ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: The outside waits longest");
  });

  test("answers too late, then skips what’s too late", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The day everything was a bit slow");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Every answer’s too late");
    await seesBriefly(sceneLabels(page), "a bit slower today");
    await expect(sceneLabels(page)).toContainText("1 s: gave up ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("busy, but too late ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Skip what’s too late" }).click();
    await seesBriefly(sceneLabels(page), "too old: skip it");
    await expect(sceneLabels(page)).toContainText("2 in 3 in time ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("it’s yours ✓", PLAYS);
  });

  test("explains Payments as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Which wait?");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Payments" })
      .click();
    await expect(explanation(page)).toContainText("The person at the till.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("a timeout here means “don’t know”");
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
