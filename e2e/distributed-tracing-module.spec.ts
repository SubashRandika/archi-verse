import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Distributed Tracing module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/distributed-tracing");
  await expect(page.getByRole("heading", { level: 1, name: "Distributed Tracing" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Distributed Tracing module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Strips on the wall");
    await expect(timeline(page)).toContainText("Where did the time go?");
    await expect(timeline(page)).toContainText("Traces that help");

    await openStep(page, "Step 4: Whose time is it?");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Whose time is it?" }),
    ).toBeVisible();
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["waterfall", "critical path", "span links", "OpenTelemetry", "Jaeger"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Distributed Tracing/ }).first()).toBeVisible();
    }
  });

  test("hangs up a strip for each job", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One strip per job");
    await seesBriefly(sceneLabels(page), "0.9 s! Why?");
    await seesBriefly(sceneLabels(page), "no idea");
    await expect(sceneLabels(page)).toContainText("flowers there? 0.3 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("taking the money: 0.4 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("the whole order: 0.7 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("7 strips for one order ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("bouquet ordered ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("A span is one piece of work, with a name");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("එක order එකට පටි 7ක් ✓", PLAYS);
  });

  test("makes a family tree out of the strips", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Who asked whom?");
    await seesBriefly(sceneLabels(page), "which one belongs where?");
    await expect(sceneLabels(page)).toContainText("Kai’s page asked me", PLAYS);
    await expect(sceneLabels(page)).toContainText("Order service asked me", PLAYS);
    await expect(sceneLabels(page)).toContainText("Order service asked too", PLAYS);
    await expect(sceneLabels(page)).toContainText("I’m at the very top", PLAYS);
    await expect(sceneLabels(page)).toContainText("now it’s a family tree ✓", PLAYS);
  });

  test("starts on Kai’s phone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: It starts on Kai’s phone");
    await seesBriefly(sceneLabels(page), "I waited 0.9 s");
    await seesBriefly(sceneLabels(page), "who’s right?");
    await expect(sceneLabels(page)).toContainText("I only took 0.7 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("my own strip: 0.9 s ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("0.2 s: network, drawing", PLAYS);
  });

  test("finds out who only waits", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Whose time is it?");
    await seesBriefly(sceneLabels(page), "still waiting…");
    await seesBriefly(sceneLabels(page), "mine is the longest");
    await seesBriefly(sceneLabels(page), "so it’s the slow one?");
    await expect(sceneLabels(page)).toContainText("I’m only waiting", PLAYS);
    await expect(sceneLabels(page)).toContainText("0.3 s of it is mine", PLAYS);
    await expect(sceneLabels(page)).toContainText("0.4 s of it is mine", PLAYS);
    await expect(sceneLabels(page)).toContainText("own work: almost none ✓", PLAYS);
  });

  test("makes the right one faster", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: One after the other, or together?");
    await seesBriefly(sceneLabels(page), "first one, then another");
    await seesBriefly(sceneLabels(page), "just as long…");
    await seesBriefly(sceneLabels(page), "all wait for me");
    await expect(sceneLabels(page)).toContainText("both at once ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("twice as fast!", PLAYS);
    await expect(sceneLabels(page)).toContainText("the longest one counts ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("now I’m faster ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("that was quick! ✓", PLAYS);
  });

  test("keeps the failed try of a good order", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What went wrong, and where?");
    await seesBriefly(sceneLabels(page), "the bank’s silent ✗");
    await seesBriefly(sceneLabels(page), "I’ll try once more");
    await expect(sceneLabels(page)).toContainText("second try: paid ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("bouquet ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a red try, order’s fine", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 tries, 2 strips ✓", PLAYS);
  });

  test("ties one trip to three orders", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Work that’s done later");
    await seesBriefly(sceneLabels(page), "3 orders waiting");
    await seesBriefly(sceneLabels(page), "3 bouquets, one trip");
    await seesBriefly(sceneLabels(page), "whose strip is this?");
    await expect(sceneLabels(page)).toContainText("thanks, ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a number on each slip ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("tied to all 3 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kai’s bouquet: trip 7 ✓", PLAYS);
  });

  test("tidies up names and strips", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Good names, and not too many");
    await seesBriefly(sceneLabels(page), "a strip for every leaf");
    await seesBriefly(sceneLabels(page), "200 strips. Help!");
    await seesBriefly(sceneLabels(page), "name: order 48213");
    await seesBriefly(sceneLabels(page), "10,000 different names");
    await expect(sceneLabels(page)).toContainText("only what can be slow ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("name: check the stock ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("number: in the details ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("7 strips, all clear ✓", PLAYS);
  });

  test("trusts the lengths when a clock is wrong", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Two clocks");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Answered before it was asked");
    await seesBriefly(sceneLabels(page), "started at 4.8 s");
    await expect(sceneLabels(page)).toContainText("asked at 5.0 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("bouquet ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("answered before asked? ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("my clock’s 0.2 s slow", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Trust the lengths" }).click();
    await seesBriefly(sceneLabels(page), "my length: 0.3 s ✓");
    await seesBriefly(sceneLabels(page), "moved into place ✓");
    await seesBriefly(sceneLabels(page), "a guess, so careful");
    await expect(sceneLabels(page)).toContainText("my length: 0.4 s ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("clock set again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all in order ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Whose time is it?");
  });

  test("turns forty questions into one", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A staircase of small strips");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: 40 small questions");
    await seesBriefly(sceneLabels(page), "no slow strip…");
    await expect(sceneLabels(page)).toContainText("is there a rose? 1 of 40", PLAYS);
    await expect(sceneLabels(page)).toContainText("0.01 s each. Quick! ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("still waiting…", PLAYS);
    await expect(sceneLabels(page)).toContainText("a staircase: 0.6 s ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: One question for all of them" })
      .click();
    await expect(sceneLabels(page)).toContainText("40 roses? One question ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("one look, one answer ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("one strip: 0.02 s ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered already? ✓", PLAYS);
  });

  test("explains the Order service as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Whose time is it?");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Order service" })
      .click();
    await expect(explanation(page)).toContainText("mostly waits for the others");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("its self time is short");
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
