import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Metrics module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/metrics");
  await expect(page.getByRole("heading", { level: 1, name: "Metrics" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Metrics module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Counting");
    await expect(timeline(page)).toContainText("Measuring well");
    await expect(timeline(page)).toContainText("Using the numbers");

    await openStep(page, "Step 4: How long does it take?");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "How long does it take?" }),
    ).toBeVisible();
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["gauge", "histogram", "percentiles", "time series", "Grafana"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Metrics/ }).first()).toBeVisible();
    }
  });

  test("counts instead of writing notes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: How many?");
    await seesBriefly(sceneLabels(page), "one note per order");
    await seesBriefly(sceneLabels(page), "counting 100,000 notes…");
    await expect(sceneLabels(page)).toContainText("everybody at once!", PLAYS);
    await expect(sceneLabels(page)).toContainText("one more ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("just two numbers ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("100,000 today ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Counting is cheap.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("අද 100,000යි ✓", PLAYS);
  });

  test("understands a counter after a restart", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The jar only gets fuller");
    await seesBriefly(sceneLabels(page), "first 300, now 500");
    await seesBriefly(sceneLabels(page), "200 more ✓");
    await seesBriefly(sceneLabels(page), "80? It was 500!");
    await seesBriefly(sceneLabels(page), "minus 420 orders?! ✗");
    await expect(sceneLabels(page)).toContainText("restarted: back to 0", PLAYS);
    await expect(sceneLabels(page)).toContainText("a new jar: plus 80 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("80 more ✓", PLAYS);
  });

  test("remembers the longest line between two visits", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Up and down");
    await seesBriefly(sceneLabels(page), "3 waiting");
    await seesBriefly(sceneLabels(page), "right now: 3");
    await seesBriefly(sceneLabels(page), "40 waiting!");
    await seesBriefly(sceneLabels(page), "all quiet?");
    await expect(sceneLabels(page)).toContainText("right now: 0", PLAYS);
    await expect(sceneLabels(page)).toContainText("longest line: 40 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("there was a rush ✓", PLAYS);
  });

  test("finds the slow orders behind the average", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: How long does it take?");
    await seesBriefly(sceneLabels(page), "average: 0.14 s");
    await seesBriefly(sceneLabels(page), "this one: 2 s");
    await seesBriefly(sceneLabels(page), "so who’s waiting?");
    await expect(sceneLabels(page)).toContainText("quick, medium, slow ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("slow: 6 in 100", PLAYS);
    await expect(sceneLabels(page)).toContainText("there they are ✓", PLAYS);
  });

  test("counts each kind on its own", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A jar for each kind");
    await seesBriefly(sceneLabels(page), "3 in 100 fail");
    await seesBriefly(sceneLabels(page), "which ones?");
    await expect(sceneLabels(page)).toContainText("photos, posters ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("8 numbers, not 1 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("only the posters ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("my poster’s here ✓", PLAYS);
  });

  test("notices a server that doesn’t answer", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Somebody comes and counts");
    await seesBriefly(sceneLabels(page), "every 15 seconds");
    await seesBriefly(sceneLabels(page), "switched off ✗");
    await seesBriefly(sceneLabels(page), "server 2: no answer ✗");
    await seesBriefly(sceneLabels(page), "server 2 is silent ✗");
    await expect(sceneLabels(page)).toContainText("here you are ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("back again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("both answered ✓", PLAYS);
  });

  test("asks four questions instead of showing 97 charts", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Which ones should I look at?");
    await seesBriefly(sceneLabels(page), "97 charts…");
    await seesBriefly(sceneLabels(page), "order failed ✗");
    await seesBriefly(sceneLabels(page), "which one is it?");
    await seesBriefly(sceneLabels(page), "1 in 5 fails ✗");
    await expect(sceneLabels(page)).toContainText("20 a second, 0.1 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("half full, all well ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("server 1! ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("my pictures ✓", PLAYS);
  });

  test("rings for real trouble, and not for a hiccup", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: When should it ring?");
    await seesBriefly(sceneLabels(page), "alarm: half fail! ✗");
    await seesBriefly(sceneLabels(page), "just one order…");
    await seesBriefly(sceneLabels(page), "one hiccup");
    await seesBriefly(sceneLabels(page), "zzz… ✓");
    await seesBriefly(sceneLabels(page), "1 in 5 fails ✗");
    await seesBriefly(sceneLabels(page), "alarm: 1 in 5 fails ✗");
    await expect(sceneLabels(page)).toContainText("over 5%, for 5 minutes ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("repaired ✓", PLAYS);
  });

  test("puts boxes together instead of averages", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Two averages");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The middle of two numbers");
    await expect(sceneLabels(page)).toContainText("95 in 100: 0.08 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("95 in 100: 1.9 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("the middle: 1 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("a whole second?! ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("quick as always ✓", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: All the boxes together" }).click();
    await seesBriefly(sceneLabels(page), "here are my boxes ✓");
    await expect(sceneLabels(page)).toContainText("all in one ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("really 0.1 s ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("the slow ones? Me!", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: How long does it take?");
  });

  test("keeps the labels few", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A million jars");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One for everybody");
    await seesBriefly(sceneLabels(page), "who orders what?");
    await seesBriefly(sceneLabels(page), "1,000,000 numbers…");
    await expect(sceneLabels(page)).toContainText("a jar per customer", PLAYS);
    await expect(sceneLabels(page)).toContainText("out of memory ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("no numbers at all ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Back to a few" }).click();
    await expect(sceneLabels(page)).toContainText("only the kind ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("/orders/{id} ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("back to 8 numbers ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("for Kai: see the log ✓", PLAYS);
  });

  test("explains the Metrics store as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Somebody comes and counts");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Metrics store" })
      .click();
    await expect(explanation(page)).toContainText("goes round all the stands");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("works out rates and percentiles");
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
