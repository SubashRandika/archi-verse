import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Clickjacking module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/clickjacking");
  await expect(page.getByRole("heading", { level: 1, name: "Clickjacking" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Clickjacking module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("The trick");
    await expect(timeline(page)).toContainText("Not in your frame");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 4: In nobody’s frame");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "In nobody’s frame" }),
    ).toBeVisible();
  });

  test("shows one page inside another", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A page inside a page");
    await expect(sceneLabels(page)).toContainText("a lamp blog", PLAYS);
    await seesBriefly(sceneLabels(page), "shows the shop");
    await expect(sceneLabels(page)).toContainText("me too!", PLAYS);
  });

  test("lets a click through to a hidden button", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The paper underneath");
    await expect(sceneLabels(page)).toContainText("win a balloon!", PLAYS);
    await seesBriefly(sceneLabels(page), "you can’t see me");
    await expect(sceneLabels(page)).toContainText("clicked: Order", PLAYS);
    await expect(sceneLabels(page)).toContainText("lamp ordered!", PLAYS);
  });

  test("passes all of the shop’s checks", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Why the shop believes it");
    await seesBriefly(sceneLabels(page), "cookie: Ana ✓");
    await seesBriefly(sceneLabels(page), "token ✓");
    await seesBriefly(sceneLabels(page), "own page ✓");
    await expect(sceneLabels(page)).toContainText("lamp ordered!", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Sec-Fetch-Site: same-origin");
  });

  test("keeps the shop out of every frame", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: In nobody’s frame");
    await expect(sceneLabels(page)).toContainText("in nobody’s frame", PLAYS);
    await expect(sceneLabels(page)).toContainText("stays empty", PLAYS);
    await expect(sceneLabels(page)).toContainText("just a balloon", PLAYS);
  });

  test("lets in a friend, and nobody else", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Only with friends");
    await expect(sceneLabels(page)).toContainText("me + friend", PLAYS);
    await seesBriefly(sceneLabels(page), "shows the shop");
    await expect(sceneLabels(page)).toContainText("stays empty", PLAYS);
  });

  test("leaves the cookie at home", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The sticker stays at home");
    await seesBriefly(sceneLabels(page), "header forgotten");
    await expect(sceneLabels(page)).toContainText("not signed in", PLAYS);
    await expect(sceneLabels(page)).toContainText("who is this?", PLAYS);
  });

  test("confirms in the shop’s own window, and sends the header everywhere", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: When it has to be in a frame");
    await expect(sceneLabels(page)).toContainText("Buy button", PLAYS);
    await expect(sceneLabels(page)).toContainText("order a lamp?", PLAYS);
    await expect(sceneLabels(page)).toContainText("no order", PLAYS);

    await openStep(page, "Step 8: In a Next.js app");
    await expect(sceneLabels(page)).toContainText("on every page ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("shop: works ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("stays empty", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("shop එක: වැඩ ✓");
  });

  test("shows why a script is a poor guard", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The letter that guards itself");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The guard falls asleep");
    await seesBriefly(sceneLabels(page), "scripts: off");
    await seesBriefly(sceneLabels(page), "lamp ordered!");
    await expect(sceneLabels(page)).toContainText("stays empty", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: In nobody’s frame");
  });

  test("shows a trick without any frame", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "No frame at all");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Two quick clicks");
    await seesBriefly(sceneLabels(page), "double-click!");
    await expect(sceneLabels(page)).toContainText("shop: behind it", PLAYS);
    await expect(sceneLabels(page)).toContainText("gone!", PLAYS);
    await expect(sceneLabels(page)).toContainText("asks Ana first", PLAYS);
  });

  test("explains the frame as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The paper underneath");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Shop, in a frame" })
      .click();
    await expect(explanation(page)).toContainText("The letter underneath");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("can’t tell whether Ana sees it");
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
