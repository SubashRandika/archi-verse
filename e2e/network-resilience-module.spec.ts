import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Network Resilience module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/network-resilience");
  await expect(page.getByRole("heading", { level: 1, name: "Network Resilience" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Network Resilience module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("The road");
    await expect(timeline(page)).toContainText("Ask for less");
    await expect(timeline(page)).toContainText("Expect bumps");

    await openStep(page, "Step 4: Pack light");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Pack light" }),
    ).toBeVisible();
  });

  test("is found by what people call a bad network", async ({ page }) => {
    await openModule(page);
    await page.getByPlaceholder("Search concepts").fill("flaky connection");
    await expect(page.getByRole("link", { name: /^Network Resilience/ }).first()).toBeVisible();
  });

  test("finds out that connected doesn’t mean working", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Connected, but not really");
    await seesBriefly(sceneLabels(page), "still waiting…");
    await expect(sceneLabels(page)).toContainText("connected ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("heard nothing", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t reach the shop", PLAYS);
  });

  test("shows three sorts of bad road", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Long, narrow or bumpy");
    await seesBriefly(sceneLabels(page), "long: 0.4 s for a word");
    await seesBriefly(sceneLabels(page), "narrow: 8 s for a photo");
    await expect(sceneLabels(page)).toContainText("bumpy: one got lost", PLAYS);
    await expect(sceneLabels(page)).toContainText("here at last ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Narrow is bandwidth:");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("අන්තිමට ආවා ✓", PLAYS);
  });

  test("asks for four things together", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Fewer trips");
    await seesBriefly(sceneLabels(page), "one by one: 1.7 s");
    await expect(sceneLabels(page)).toContainText("four at once", PLAYS);
    await expect(sceneLabels(page)).toContainText("together: 0.4 s ✓", PLAYS);
  });

  test("sends a smaller photo", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Pack light");
    await seesBriefly(sceneLabels(page), "photo: 400 KB");
    await seesBriefly(sceneLabels(page), "3.3 seconds…");
    await expect(sceneLabels(page)).toContainText("photo: 60 KB", PLAYS);
    await expect(sceneLabels(page)).toContainText("0.5 seconds ✓", PLAYS);
  });

  test("puts the price first", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Bread before toys");
    await seesBriefly(sceneLabels(page), "price: stuck behind");
    await expect(sceneLabels(page)).toContainText("price and Buy: first", PLAYS);
    await expect(sceneLabels(page)).toContainText("ready to buy ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("photos: second", PLAYS);
    await expect(sceneLabels(page)).toContainText("reviews: last", PLAYS);
  });

  test("keeps the page when one part fails", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: One lost bag");
    await seesBriefly(sceneLabels(page), "nothing to show ✗");
    await expect(sceneLabels(page)).toContainText("503 ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("kettle ✓, reviews ✗", PLAYS);
  });

  test("carries on with an upload", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Carry on where you stopped");
    await seesBriefly(sceneLabels(page), "video: 5 MB");
    await seesBriefly(sceneLabels(page), "tunnel ✗");
    await seesBriefly(sceneLabels(page), "3 MB so far");
    await seesBriefly(sceneLabels(page), "only 2 MB to go");
    await expect(sceneLabels(page)).toContainText("5 MB: got it ✓", PLAYS);
  });

  test("moves to another network", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The road changes");
    await seesBriefly(sceneLabels(page), "lost: try again");
    await expect(sceneLabels(page)).toContainText("gone ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("connected ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s the kettle", PLAYS);
    await expect(sceneLabels(page)).toContainText("got it ✓", PLAYS);
  });

  test("is fast at the office, then tested in the rain", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Fast at the office");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It’s fast for us");
    await seesBriefly(sceneLabels(page), "office: 0.03 s ✓");
    await expect(sceneLabels(page)).toContainText("17 seconds ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Try it in the rain" }).click();
    await expect(sceneLabels(page)).toContainText("slow, on purpose", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 MB → 300 KB", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 seconds ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: Long, narrow or bumpy");
  });

  test("waits for somebody else’s script, then doesn’t", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The script that stopped the shop");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Waiting for somebody else");
    await expect(sceneLabels(page)).toContainText("a blank page ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Start without them" }).click();
    await expect(sceneLabels(page)).toContainText("kettle and Buy ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("still no answer", PLAYS);
  });

  test("explains the Reviews site as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: One lost bag");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Reviews site" })
      .click();
    await expect(explanation(page)).toContainText("Uncle, who’s nice to have");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("the page mustn’t depend on it");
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
