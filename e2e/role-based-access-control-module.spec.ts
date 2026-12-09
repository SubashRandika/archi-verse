import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Role-Based Access Control module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/role-based-access-control");
  await expect(
    page.getByRole("heading", { level: 1, name: "Role-Based Access Control (RBAC)" }),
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

test.describe("Role-Based Access Control module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Jobs, not people");
    await expect(timeline(page)).toContainText("Roles in the app");
    await expect(timeline(page)).toContainText("Where roles stop");

    await openStep(page, "Step 5: Show only what you may use");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Show only what you may use" }),
    ).toBeVisible();
  });

  test("shows why a list for every person breaks", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A key for every person");
    await seesBriefly(sceneLabels(page), "Kai: 3 keys");
    await expect(sceneLabels(page)).toContainText("20 lists to change", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: you were missed", PLAYS);
  });

  test("gives people roles, and roles keys", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: A ring for every job");
    await seesBriefly(sceneLabels(page), "helper: 3 keys");
    await expect(sceneLabels(page)).toContainText("Kai: helper", PLAYS);
    await seesBriefly(sceneLabels(page), "helper: refund ✓");
    await expect(sceneLabels(page)).toContainText("refund created ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("helper: +1 key", PLAYS);
  });

  test("asks for the key, not the role's name", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Ask about the key, not the ring");
    await seesBriefly(sceneLabels(page), "is it a manager?");
    await seesBriefly(sceneLabels(page), "403: not a manager");
    await expect(sceneLabels(page)).toContainText("price:change?", PLAYS);
    await expect(sceneLabels(page)).toContainText("pricing: yes", PLAYS);
    await expect(sceneLabels(page)).toContainText("price changed ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Check for the permission");
  });

  test("lets a manager inherit the helper's keys", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Rings inside rings");
    await seesBriefly(sceneLabels(page), "manager = helper + 2");
    await expect(sceneLabels(page)).toContainText("via helper: yes", PLAYS);
    await expect(sceneLabels(page)).toContainText("2041 cancelled ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kai: helper, pricing", PLAYS);
  });

  test("shows only the buttons that fit, and still checks", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Show only what you may use");
    await seesBriefly(sceneLabels(page), "menu: 4 of 6 buttons");
    await expect(sceneLabels(page)).toContainText("refund:create? yes", PLAYS);
    await expect(sceneLabels(page)).toContainText("refund created ✓", PLAYS);
  });

  test("keeps the helper and cashier roles apart", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Two people for one big thing");
    await seesBriefly(sceneLabels(page), "Kai: + cashier?");
    await expect(sceneLabels(page)).toContainText("helper + cashier: no", PLAYS);
    await expect(sceneLabels(page)).toContainText("not allowed together", PLAYS);
    await expect(sceneLabels(page)).toContainText("refund 2041 made", PLAYS);
    await expect(sceneLabels(page)).toContainText("waits for cashier", PLAYS);
  });

  test("goes back from 36 roles to three", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Too many rings");
    await seesBriefly(sceneLabels(page), "36 roles, and growing");
    await seesBriefly(sceneLabels(page), "Kai: 5 roles");
    await expect(sceneLabels(page)).toContainText("3 roles", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kai: helper, Colombo", PLAYS);
  });

  test("checks the shop as well as the role", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Only your shop");
    await seesBriefly(sceneLabels(page), "helper ✓ · Colombo ✓");
    await seesBriefly(sceneLabels(page), "refund created ✓");
    await expect(sceneLabels(page)).toContainText("helper ✓ · Kandy ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not your shop", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("403: ඔයාගේ shop නෙවෙයි");
  });

  test("refuses a route that names no key", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The forgotten back door");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A new door, no lock");
    await seesBriefly(sceneLabels(page), "signed in? fine");
    await seesBriefly(sceneLabels(page), "paid, unchecked");
    await expect(sceneLabels(page)).toContainText("no key listed: refused", PLAYS);
    await expect(sceneLabels(page)).toContainText("helper: no refund:pay", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Ask about the key, not the ring");
  });

  test("reloads the keys after a 403", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The old menu");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The board on the wall");
    await expect(sceneLabels(page)).toContainText("Kai: warehouse", PLAYS);
    await seesBriefly(sceneLabels(page), "menu: still Refund");
    await expect(sceneLabels(page)).toContainText("warehouse: no refund", PLAYS);
    await expect(sceneLabels(page)).toContainText("menu updated", PLAYS);
  });

  test("explains the Role book as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: A ring for every job");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Role book" })
      .click();
    await expect(explanation(page)).toContainText("The board with all the key rings");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The roles, their permissions");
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
