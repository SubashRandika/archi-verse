import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Progressive Enhancement module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/progressive-enhancement");
  await expect(
    page.getByRole("heading", { level: 1, name: "Progressive Enhancement" }),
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

test.describe("Progressive Enhancement module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Bake the cake");
    await expect(timeline(page)).toContainText("Icing and candles");
    await expect(timeline(page)).toContainText("A slice for everybody");

    await openStep(page, "Step 5: Ask, don’t guess");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Ask, don’t guess" }),
    ).toBeVisible();
  });

  test("is found by what it works without", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("without JavaScript");
    await expect(
      page.getByRole("link", { name: /^Progressive Enhancement/ }).first(),
    ).toBeVisible();
  });

  test("shows nothing on the tablet when the script is lost", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Only candles");
    await seesBriefly(sceneLabels(page), "I’ll draw the page");
    await expect(sceneLabels(page)).toContainText("nothing in it yet", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("lost on the way ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("blank page ✗", PLAYS);
  });

  test("can be read before the script comes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: A plain cake");
    await seesBriefly(sceneLabels(page), "I can read it ✓");
    await expect(sceneLabels(page)).toContainText("kettle, price, links", PLAYS);
    await expect(sceneLabels(page)).toContainText("not here yet", PLAYS);
    await expect(sceneLabels(page)).toContainText("reviews ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("A link is a link.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("kettle, ගාණ, links", PLAYS);
  });

  test("sends an order without a script", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: A button that needs no help");
    await seesBriefly(sceneLabels(page), "how many? fill it in");
    await expect(sceneLabels(page)).toContainText("a real form", PLAYS);
    await expect(sceneLabels(page)).toContainText("not needed for this", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 kettles, sold ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("thank you ✓", PLAYS);
  });

  test("skips the styles that a browser doesn’t know", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Icing on top");
    await seesBriefly(sceneLabels(page), "two columns, if you can");
    await expect(sceneLabels(page)).toContainText("two columns ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("skip what you don’t know", PLAYS);
    await expect(sceneLabels(page)).toContainText("one under the other ✓", PLAYS);
  });

  test("asks what a browser can do, and not which one it is", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Ask, don’t guess");
    await seesBriefly(sceneLabels(page), "which browser are you?");
    await seesBriefly(sceneLabels(page), "I’m a new one!");
    await seesBriefly(sceneLabels(page), "an empty box ✗");
    await expect(sceneLabels(page)).toContainText("can you do 3D?", PLAYS);
    await expect(sceneLabels(page)).toContainText("no. A photo ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("yes! 3D ✓", PLAYS);
  });

  test("takes the same order from the script and from the form", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The script lends a hand");
    await expect(sceneLabels(page)).toContainText("I’ll take it from here", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered, no new page ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("same order, same door", PLAYS);
    await expect(sceneLabels(page)).toContainText("thank you ✓", PLAYS);
  });

  test("loses a tap on a button, and keeps it with a form", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Tapped too soon");
    await seesBriefly(sceneLabels(page), "I tapped! Hello? ✗");
    await expect(sceneLabels(page)).toContainText("still on the way", PLAYS);
    await expect(sceneLabels(page)).toContainText("a real form", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
  });

  test("tries everything with the script off", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Blow out the candles");
    await seesBriefly(sceneLabels(page), "no 3D here");
    await expect(sceneLabels(page)).toContainText("off, to try it out", PLAYS);
    await expect(sceneLabels(page)).toContainText("read, look, buy ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a photo and words ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a test, every time ✓", PLAYS);
  });

  test("breaks the button with half a script, then takes over last", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Half a script");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Taken over, and then gone");
    await seesBriefly(sceneLabels(page), "the button’s mine!");
    await expect(sceneLabels(page)).toContainText("crashed ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("I’m not allowed to ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("Buy does nothing ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Take over last" }).click();
    await seesBriefly(sceneLabels(page), "first, get ready");
    await expect(sceneLabels(page)).toContainText("then I’ll send it", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 6: The script lends a hand");
  });

  test("refuses the plain form, then takes both", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Nobody tried the plain way");
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 1: The server learned only one language",
    );
    await expect(sceneLabels(page)).toContainText("I only read JSON", PLAYS);
    await expect(sceneLabels(page)).toContainText("ordered ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("error 415 ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("looks fine to me", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: One door for both" }).click();
    await expect(sceneLabels(page)).toContainText("form or JSON: both ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("thank you ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("tested both ways ✓", PLAYS);
  });

  test("explains JavaScript as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The script lends a hand");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "JavaScript" })
      .click();
    await expect(explanation(page)).toContainText("Lovely, but nobody’s hungry for them.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("takes over only when it’s ready");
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
