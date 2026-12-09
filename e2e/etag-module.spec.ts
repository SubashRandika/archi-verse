import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The ETag module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/etag");
  await expect(page.getByRole("heading", { level: 1, name: "ETag" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("ETag module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("A label for each version");
    await expect(timeline(page)).toContainText("Labels on the way");
    await expect(timeline(page)).toContainText("Writing safely");

    await openStep(page, "Step 7: Two editors");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Two editors" }),
    ).toBeVisible();
  });

  test("labels each version", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A sticker on every version");
    await expect(sceneLabels(page)).toContainText("Kettle · version 7", PLAYS);
    await seesBriefly(sceneLabels(page), 'ETag: "v7" · strong');
    await expect(sceneLabels(page)).toContainText('kept, labelled "v7"', PLAYS);
    await expect(sceneLabels(page)).toContainText("W/ = same meaning only", PLAYS);
  });

  test("answers 304 while the label matches, 200 when it changed", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Still the same?");
    await seesBriefly(sceneLabels(page), '"v7" matches → 304');
    await expect(sceneLabels(page)).toContainText("price changed → v8", PLAYS);
    await expect(sceneLabels(page)).toContainText('"v7" ≠ "v8" → 200', PLAYS);
    await expect(sceneLabels(page)).toContainText('new copy, "v8"', PLAYS);
  });

  test("makes the label in different ways", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Making the label");
    await expect(sceneLabels(page)).toContainText("version column: 8", PLAYS);
    await seesBriefly(sceneLabels(page), 'or hash of body: "3f9a"');
    await expect(sceneLabels(page)).toContainText("or file time + size", PLAYS);
  });

  test("labels compressed copies apart", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Compressed copies");
    await seesBriefly(sceneLabels(page), 'br body: "v8-br"');
    await expect(sceneLabels(page)).toContainText("Vary: Accept-Encoding", PLAYS);
    await expect(sceneLabels(page)).toContainText('gzip by nginx: W/"v8"', PLAYS);
  });

  test("lets the CDN check and answer checks", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The CDN checks too");
    await seesBriefly(sceneLabels(page), 'stale · asks with "v8"');
    await expect(sceneLabels(page)).toContainText("200 from the CDN", PLAYS);
    await expect(sceneLabels(page)).toContainText("answers 304 itself", PLAYS);
  });

  test("shows what fetch() sees", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What the front end sees");
    await expect(sceneLabels(page)).toContainText("304 on the wire", PLAYS);
    await seesBriefly(sceneLabels(page), "cross-origin: etag null");
    await expect(sceneLabels(page)).toContainText('etag: "v8" ✓', PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The browser hides its own 304");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("wire එකේ 304");
  });

  test("stops the second editor with 412", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Two editors");
    await seesBriefly(sceneLabels(page), '"v8" matches → saved');
    await expect(sceneLabels(page)).toContainText('"v8" ≠ "v9" → 412', PLAYS);
    await expect(sceneLabels(page)).toContainText("412: changed by someone", PLAYS);
  });

  test("requires If-Match and saves on top of the latest copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Rules for writers");
    await seesBriefly(sceneLabels(page), "no If-Match → 428");
    await expect(sceneLabels(page)).toContainText("Steel kettle · v10", PLAYS);
    await expect(sceneLabels(page)).toContainText('saved ✓ "v10"', PLAYS);
  });

  test("downloads again when two servers label differently", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Two servers, two labels");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Different labels");
    await expect(sceneLabels(page)).toContainText('time + size: "5f2-c7"', PLAYS);
    await expect(sceneLabels(page)).toContainText("full download ×3", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Label by content" }).click();
    await expect(sceneLabels(page)).toContainText('"3f9a" matches → 304', PLAYS);
    await expect(sceneLabels(page)).toContainText("304 · nothing downloaded", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Making the label");
  });

  test("loses Kai's change when nobody checks", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Last write wins");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Nobody checks");
    await seesBriefly(sceneLabels(page), "price 3500 · saved");
    await expect(sceneLabels(page)).toContainText("price 3700 again ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kai’s change: lost", PLAYS);
  });

  test("explains the CDN as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The CDN checks too");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "CDN" })
      .click();
    await expect(explanation(page)).toContainText("The helper with the photo album");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("answers browsers’ checks itself");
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
