import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Cross-Origin Resource Sharing module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cross-origin-resource-sharing");
  await expect(
    page.getByRole("heading", { level: 1, name: "Cross-Origin Resource Sharing (CORS)" }),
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

test.describe("Cross-Origin Resource Sharing module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Why the browser says no");
    await expect(timeline(page)).toContainText("Asking first");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 4: Mum phones first");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Mum phones first" }),
    ).toBeVisible();
  });

  test("tells one origin from another", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Same house or not?");
    await expect(sceneLabels(page)).toContainText("api.shop.example", PLAYS);
    await expect(sceneLabels(page)).toContainText("two different origins", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("✓ https://shop.example/lamp");
    await expect(explanation(page)).toContainText("✗ https://api.shop.example");
  });

  test("keeps back an answer that did arrive", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The answer that isn’t handed over");
    await expect(sceneLabels(page)).toContainText("answered: 200", PLAYS);
    await expect(sceneLabels(page)).toContainText("keeps it back", PLAYS);
    await expect(sceneLabels(page)).toContainText("CORS error", PLAYS);
  });

  test("hands over an answer to the page it names", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The permission slip");
    await expect(sceneLabels(page)).toContainText("shop.example may read", PLAYS);
    await expect(sceneLabels(page)).toContainText("price: 25 ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("CORS error", PLAYS);
  });

  test("asks first, then remembers the answer", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Mum phones first");
    await seesBriefly(sceneLabels(page), "asks first");
    await expect(sceneLabels(page)).toContainText("JSON: yes", PLAYS);
    await expect(sceneLabels(page)).toContainText("review saved ✓", PLAYS);

    await openStep(page, "Step 5: Remembering the answer");
    await seesBriefly(sceneLabels(page), "remembers: yes");
    await expect(sceneLabels(page)).toContainText("asks again", PLAYS);
    await expect(sceneLabels(page)).toContainText("JSON: yes", PLAYS);
  });

  test("sends cookies only to an API that names the page", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Bringing the key");
    await seesBriefly(sceneLabels(page), "who is this?");
    await seesBriefly(sceneLabels(page), "‘everyone’ won’t do");
    await expect(sceneLabels(page)).toContainText("shop.example + cookie", PLAYS);
    await expect(sceneLabels(page)).toContainText("Ana’s orders ✓", PLAYS);
  });

  test("finds the crash behind a CORS error", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Reading the error");
    await seesBriefly(sceneLabels(page), "500: crashed");
    await seesBriefly(sceneLabels(page), "Network: 500");
    await expect(sceneLabels(page)).toContainText("slip on errors too", PLAYS);
    await expect(sceneLabels(page)).toContainText("price: 25 ✓", PLAYS);
  });

  test("needs no permission from its own origin", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: No need to ask");
    await expect(sceneLabels(page)).toContainText("same origin ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("/api → API", PLAYS);
    await expect(sceneLabels(page)).toContainText("price: 25 ✓", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("එකම origin ✓");
  });

  test("mixes up a cached copy", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The mixed-up copy");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Somebody else’s slip");
    await seesBriefly(sceneLabels(page), "copy: for shop.example");
    await seesBriefly(sceneLabels(page), "CORS error");
    await expect(sceneLabels(page)).toContainText("one copy for each", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: The permission slip");
  });

  test("lets any site read Ana’s orders", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Everyone may read it");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Any name will do");
    await seesBriefly(sceneLabels(page), "any name + cookie");
    await expect(sceneLabels(page)).toContainText("reads Ana’s orders!", PLAYS);
    await expect(sceneLabels(page)).toContainText("only shop.example", PLAYS);
  });

  test("explains the browser as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The answer that isn’t handed over");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Ana’s browser" })
      .click();
    await expect(explanation(page)).toContainText("Mum, who opens the letters");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Sends each request with its Origin");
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
