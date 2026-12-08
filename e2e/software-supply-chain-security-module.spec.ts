import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Software Supply Chain Security module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/software-supply-chain-security");
  await expect(
    page.getByRole("heading", { level: 1, name: "Software Supply Chain Security" }),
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

test.describe("Software Supply Chain Security module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What’s in the cake?");
    await expect(timeline(page)).toContainText("At the kitchen door");
    await expect(timeline(page)).toContainText("Out of the kitchen");

    await openStep(page, "Step 4: The sealed shopping list");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The sealed shopping list" }),
    ).toBeVisible();
  });

  test("brings more packages than were asked for", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One cake, many cooks");
    await seesBriefly(sceneLabels(page), "asks for 1");
    await expect(sceneLabels(page)).toContainText("gets 3", PLAYS);
    await expect(sceneLabels(page)).toContainText("the shop ✓", PLAYS);
  });

  test("carries a bad version from a stolen account to Ana", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: A bad ingredient");
    await expect(sceneLabels(page)).toContainText("account stolen", PLAYS);
    await expect(sceneLabels(page)).toContainText("new: 1.4.3", PLAYS);
    await expect(sceneLabels(page)).toContainText("takes 1.4.3", PLAYS);
    await expect(sceneLabels(page)).toContainText("bad code inside", PLAYS);
  });

  test("tells the right package from a look-alike", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The look-alike jar");
    await seesBriefly(sceneLabels(page), "npm i demo-icng");
    await seesBriefly(sceneLabels(page), "wrong package!");
    await expect(sceneLabels(page)).toContainText("name checked ✓", PLAYS);
  });

  test("installs only what’s in the lockfile, unchanged", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: The sealed shopping list");
    await expect(sceneLabels(page)).toContainText("list: 1.4.2 + seal", PLAYS);
    await seesBriefly(sceneLabels(page), "seal fits ✓");
    await expect(sceneLabels(page)).toContainText("seal broken: stop", PLAYS);
    await expect(sceneLabels(page)).toContainText("the shop ✓");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("EINTEGRITY");
  });

  test("keeps the secrets away from install scripts", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The keys in the kitchen");
    await seesBriefly(sceneLabels(page), "install script runs");
    await seesBriefly(sceneLabels(page), "has the key!");
    await expect(sceneLabels(page)).toContainText("scripts off, no keys", PLAYS);
    await expect(sceneLabels(page)).toContainText("gets nothing", PLAYS);
  });

  test("waits with new versions, but not with fixes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Not too new, not too old");
    await seesBriefly(sceneLabels(page), "1.4.3: 1 hour old");
    await seesBriefly(sceneLabels(page), "waits 3 days");
    await expect(sceneLabels(page)).toContainText("1.4.3: removed", PLAYS);
    await seesBriefly(sceneLabels(page), "demo-cream: hole!");
    await expect(sceneLabels(page)).toContainText("fixed ✓", PLAYS);
  });

  test("shows who made a package, and refuses a stolen token", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Who made this?");
    await expect(sceneLabels(page)).toContainText("from my own CI", PLAYS);
    await seesBriefly(sceneLabels(page), "1.5.0 + label");
    await expect(sceneLabels(page)).toContainText("label fits ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("stolen token: refused", PLAYS);
  });

  test("finds the affected apps with a list", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The list on the box");
    await expect(sceneLabels(page)).toContainText("list: 3 packages", PLAYS);
    await expect(sceneLabels(page)).toContainText("demo-sugar: hole!", PLAYS);
    await expect(sceneLabels(page)).toContainText("in 2 of 20 apps", PLAYS);
    await expect(sceneLabels(page)).toContainText("fixed ✓", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("apps 20න් 2ක");
  });

  test("blocks a changed script from another site", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A script from someone else");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The seal in the page");
    await expect(sceneLabels(page)).toContainText("new owner", PLAYS);
    await seesBriefly(sceneLabels(page), "changed script runs");
    await expect(sceneLabels(page)).toContainText("adds a seal", PLAYS);
    await expect(sceneLabels(page)).toContainText("seal broken: blocked", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: The sealed shopping list");
  });

  test("uses exactly one version of a borrowed tool", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The borrowed tool");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Yesterday’s tool");
    await seesBriefly(sceneLabels(page), "tool: v4");
    await seesBriefly(sceneLabels(page), "runs another tool");
    await seesBriefly(sceneLabels(page), "has the key!");
    await expect(sceneLabels(page)).toContainText("tool: exactly 3f9c", PLAYS);
    await expect(sceneLabels(page)).toContainText("gets nothing", PLAYS);
  });

  test("explains the build server as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The keys in the kitchen");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Build server" })
      .click();
    await expect(explanation(page)).toContainText("The kitchen where the cake is baked");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("as few secrets as possible");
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
