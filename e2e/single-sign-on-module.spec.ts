import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Single Sign-On module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/single-sign-on");
  await expect(page.getByRole("heading", { level: 1, name: "Single Sign-On (SSO)" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Single Sign-On module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("One sign-in, many apps");
    await expect(timeline(page)).toContainText("How apps trust the desk");
    await expect(timeline(page)).toContainText("Leaving, and the risks");

    await openStep(page, "Step 5: Checking the proof");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Checking the proof" }),
    ).toBeVisible();
  });

  test("shows a password for every app, and a leaver left behind", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A password for every app");
    await expect(sceneLabels(page)).toContainText("own login, own users", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 apps, 3 passwords", PLAYS);
    await expect(sceneLabels(page)).toContainText("Ravi left: still a user", PLAYS);
  });

  test("signs in once at the front desk", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: One front desk");
    await expect(sceneLabels(page)).toContainText("Kai: active staff", PLAYS);
    await seesBriefly(sceneLabels(page), "password ✓ at 9:00");
    await expect(sceneLabels(page)).toContainText("Kai: session, 8 h", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kai signed in · 1 h", PLAYS);
  });

  test("opens the second app without a password", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The second app, no password");
    await expect(sceneLabels(page)).toContainText("session found: no prompt", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kai signed in · 12 h", PLAYS);
    await expect(sceneLabels(page)).toContainText("no password typed ✓", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("password ගැහුවේ නෑ ✓");
  });

  test("shows SAML and OIDC side by side", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Two languages: SAML and OIDC");
    await expect(sceneLabels(page)).toContainText("same desk, two languages", PLAYS);
    await expect(sceneLabels(page)).toContainText("tokens by back channel", PLAYS);
    await expect(sceneLabels(page)).toContainText("assertion via browser", PLAYS);
  });

  test("checks the assertion, and refuses it a second time", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Checking the proof");
    await seesBriefly(sceneLabels(page), "audience ✓ · recipient ✓");
    await expect(sceneLabels(page)).toContainText("ID seen before: refused", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed in again ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("What a SAML app must check");
  });

  test("keeps three clocks, and asks for a fresh sign-in", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Three sessions, three clocks");
    await seesBriefly(sceneLabels(page), "session ended at 10:00");
    await expect(sceneLabels(page)).toContainText("back on the same page", PLAYS);
    await seesBriefly(sceneLabels(page), "fresh sign-in asked");
    await expect(sceneLabels(page)).toContainText("signed in at 10:06 ✓", PLAYS);
  });

  test("signs out of every app", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Signing out everywhere");
    await expect(sceneLabels(page)).toContainText("logout request ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 of 2 apps signed out", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed out everywhere", PLAYS);
  });

  test("shows the price of one key to everything", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: One key to everything");
    await seesBriefly(sceneLabels(page), "1 sign-in = every app");
    await expect(sceneLabels(page)).toContainText("down for 20 min", PLAYS);
    await expect(sceneLabels(page)).toContainText("session still works", PLAYS);
    await expect(sceneLabels(page)).toContainText("new sign-in: can’t", PLAYS);
  });

  test("refuses an assertion made for another app", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The ticket for another ride");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Made for Payroll");
    await expect(sceneLabels(page)).toContainText("Kai: no Stock app", PLAYS);
    await seesBriefly(sceneLabels(page), "in with Payroll’s ticket");
    await expect(sceneLabels(page)).toContainText("audience: Payroll ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not for this app", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Checking the proof");
  });

  test("ends a leaver's open session", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The leaver’s open tab");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The last day");
    await expect(sceneLabels(page)).toContainText("Kai: can’t sign in", PLAYS);
    await seesBriefly(sceneLabels(page), "leaver changed stock");
    await expect(sceneLabels(page)).toContainText("Kai: deactivated", PLAYS);
    await expect(sceneLabels(page)).toContainText("401: signed out", PLAYS);
  });

  test("explains Staff Login as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: One front desk");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Staff Login" })
      .click();
    await expect(explanation(page)).toContainText("The festival’s front gate");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The identity provider. Signs people in");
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
