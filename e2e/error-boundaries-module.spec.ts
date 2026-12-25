import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Error Boundaries module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/error-boundaries");
  await expect(page.getByRole("heading", { level: 1, name: "Error Boundaries" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Error Boundaries module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("The net");
    await expect(timeline(page)).toContainText("What it misses");
    await expect(timeline(page)).toContainText("Back on the trapeze");

    await openStep(page, "Step 4: The popcorn seller");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The popcorn seller" }),
    ).toBeVisible();
  });

  test("is found by what people see when a page breaks", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("white screen");
    await expect(page.getByRole("link", { name: /^Error Boundaries/ }).first()).toBeVisible();
  });

  test("loses the whole page without a net", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One fall, and the show’s over");
    await expect(sceneLabels(page)).toContainText("broke ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("no net yet", PLAYS);
    await expect(sceneLabels(page)).toContainText("all white ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("but I was fine!", PLAYS);
  });

  test("catches the fall, and writes it down", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Hang up a net");
    await seesBriefly(sceneLabels(page), "net’s up ✓");
    await seesBriefly(sceneLabels(page), "1. show other words");
    await expect(sceneLabels(page)).toContainText("2. write it down", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle ✓, reviews ✗", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Two methods, two jobs.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("2. ලියාගන්නවා", PLAYS);
  });

  test("goes to the closest net, and then to the next one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The closest net");
    await seesBriefly(sceneLabels(page), "caught ✓");
    await seesBriefly(sceneLabels(page), "not my turn");
    await expect(sceneLabels(page)).toContainText("my words broke ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("then I’ll catch it", PLAYS);
    await expect(sceneLabels(page)).toContainText("sorry, no page", PLAYS);
  });

  test("doesn’t catch a click", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: The popcorn seller");
    await seesBriefly(sceneLabels(page), "pressed Buy");
    await seesBriefly(sceneLabels(page), "the click broke ✗");
    await seesBriefly(sceneLabels(page), "did it work?");
    await expect(sceneLabels(page)).toContainText("nobody fell", PLAYS);
    await expect(sceneLabels(page)).toContainText("couldn’t add it", PLAYS);
    await expect(sceneLabels(page)).toContainText("ok, once more ✓", PLAYS);
  });

  test("hands a late error to the net", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: After the show");
    await seesBriefly(sceneLabels(page), "late error ✗");
    await seesBriefly(sceneLabels(page), "show’s over, gone");
    await seesBriefly(sceneLabels(page), "still loading?");
    await expect(sceneLabels(page)).toContainText("net, catch this!", PLAYS);
    await expect(sceneLabels(page)).toContainText("caught ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("ok, no reviews ✓", PLAYS);
  });

  test("tries again in the browser what broke on the server", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Behind the curtain");
    await seesBriefly(sceneLabels(page), "broke back here ✗");
    await seesBriefly(sceneLabels(page), "grey for now");
    await seesBriefly(sceneLabels(page), "trying again…");
    await expect(sceneLabels(page)).toContainText("4.6 stars ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("not needed", PLAYS);
    await expect(sceneLabels(page)).toContainText("all fine ✓", PLAYS);
  });

  test("keeps what Kai typed outside the net", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Climb up again");
    await seesBriefly(sceneLabels(page), "typed half a review");
    await seesBriefly(sceneLabels(page), "my words are gone ✗");
    await expect(sceneLabels(page)).toContainText("I’ve got the words", PLAYS);
    await expect(sceneLabels(page)).toContainText("forgotten, go on!", PLAYS);
    await expect(sceneLabels(page)).toContainText("good as new ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("my words are here ✓", PLAYS);
  });

  test("reports what was caught, and what wasn’t", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Who saw it?");
    await seesBriefly(sceneLabels(page), "looks fine");
    await seesBriefly(sceneLabels(page), "heard nothing");
    await expect(sceneLabels(page)).toContainText("caught, and told", PLAYS);
    await expect(sceneLabels(page)).toContainText("not caught, but told", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 to repair ✓", PLAYS);
  });

  test("keeps a failed answer, then forgets it first", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Try again, and again");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It remembers the fall");
    await seesBriefly(sceneLabels(page), "kept: 503 ✗");
    await seesBriefly(sceneLabels(page), "back ✓");
    await expect(sceneLabels(page)).toContainText("still 503 ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("nobody asked me", PLAYS);
    await expect(sceneLabels(page)).toContainText("it never works ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Forget it first" }).click();
    await seesBriefly(sceneLabels(page), "thrown away");
    await expect(sceneLabels(page)).toContainText("asked again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("it works ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: Climb up again");
  });

  test("takes the error to another page, then gets a new net", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The error that came along");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Another page, the same error");
    await seesBriefly(sceneLabels(page), "now the teapot");
    await expect(sceneLabels(page)).toContainText("teapot: all fine", PLAYS);
    await expect(sceneLabels(page)).toContainText("still no reviews ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("here, too?", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: A new net for each page" }).click();
    await expect(sceneLabels(page)).toContainText("new net: teapot", PLAYS);
    await expect(sceneLabels(page)).toContainText("4.8 stars ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("there they are ✓", PLAYS);
  });

  test("explains the Reviews net as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Hang up a net");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Reviews net" })
      .click();
    await expect(explanation(page)).toContainText("The small net, right under the trapeze.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It remembers the error in its state");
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
