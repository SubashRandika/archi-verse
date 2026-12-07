import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Access Tokens and Refresh Tokens module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/access-tokens-and-refresh-tokens");
  await expect(
    page.getByRole("heading", { level: 1, name: "Access Tokens and Refresh Tokens" }),
  ).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Access Tokens and Refresh Tokens module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Two tokens, two jobs");
    await expect(timeline(page)).toContainText("Refreshing well");
    await expect(timeline(page)).toContainText("Keeping them safe");

    await openStep(page, "Step 6: Catching a thief");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Catching a thief" }),
    ).toBeVisible();
  });

  test("sends each token where it belongs", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Why two?");
    await expect(sceneLabels(page)).toContainText("access 10 min · refresh 8 h", PLAYS);
    await expect(sceneLabels(page)).toContainText("gets: access token", PLAYS);
    await expect(sceneLabels(page)).toContainText("gets: refresh token", PLAYS);
    await expect(sceneLabels(page)).toContainText("rt_1 · active", PLAYS);
  });

  test("compares a long-lived access token with a short one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Choosing lifetimes");
    await seesBriefly(sceneLabels(page), "stolen: good for 8 h");
    await expect(sceneLabels(page)).toContainText("stolen: good for 10 min", PLAYS);
    await expect(sceneLabels(page)).toContainText("about 48 refreshes in 8 h", PLAYS);
  });

  test("refreshes early, and retries once after a 401", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Refresh in time");
    await seesBriefly(sceneLabels(page), "30 s left · refresh now");
    await seesBriefly(sceneLabels(page), "401 · token refused");
    await expect(sceneLabels(page)).toContainText("refreshed · retry once", PLAYS);
  });

  test("shares one refresh between five requests, and between two tabs", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Five requests, one refresh");
    await seesBriefly(sceneLabels(page), "5 × 401");
    await seesBriefly(sceneLabels(page), "1 refresh · 5 waiting");
    await expect(sceneLabels(page)).toContainText("5 × 200", PLAYS);

    await openStep(page, "Step 5: Two tabs, one refresh");
    await seesBriefly(sceneLabels(page), "waiting for the lock");
    await expect(sceneLabels(page)).toContainText("rt_1 → rt_2 saved", PLAYS);
    await expect(sceneLabels(page)).toContainText("already fresh · no call", PLAYS);
  });

  test("shows the Web Locks code for the two tabs", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Two tabs, one refresh");
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("navigator.locks.request(");
  });

  test("catches a reused refresh token and cancels the chain", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Catching a thief");
    await seesBriefly(sceneLabels(page), "rt_2 used → rt_3");
    await expect(sceneLabels(page)).toContainText("rt_2 again? · stop", PLAYS);
    await expect(sceneLabels(page)).toContainText("whole chain cancelled", PLAYS);
    await expect(sceneLabels(page)).toContainText("please sign in again", PLAYS);
    await expect(sceneLabels(page)).toContainText("invalid_grant", PLAYS);
  });

  test("misses a patient thief until the limit, then signs out properly", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: What rotation misses");
    await seesBriefly(sceneLabels(page), "12:00 · closed");
    await expect(sceneLabels(page)).toContainText("no reuse · not noticed", PLAYS);
    await expect(sceneLabels(page)).toContainText("17:00 · ends at last", PLAYS);
    await expect(sceneLabels(page)).toContainText("better: tokens on a server", PLAYS);

    await openStep(page, "Step 8: Ending it");
    await expect(sceneLabels(page)).toContainText("rt_7 cancelled", PLAYS);
    await expect(sceneLabels(page)).toContainText("at_7 · up to 10 min left", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("rt_7 cancel කළා");
  });

  test("loops forever when a failed refresh isn't taken as final", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The refresh loop");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Asking forever");
    await seesBriefly(sceneLabels(page), "401 → refresh → 400 → …");
    await expect(sceneLabels(page)).toContainText("300 requests a minute", PLAYS);
    await expect(sceneLabels(page)).toContainText("still loading…", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Refresh in time");
  });

  test("signs both tabs out when they refresh at once", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Signed out by mistake");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It looks like theft");
    await expect(sceneLabels(page)).toContainText("rt_1 twice · theft?", PLAYS);
    await expect(sceneLabels(page)).toContainText("whole chain cancelled", PLAYS);
    await expect(sceneLabels(page)).toContainText(/signed out.*signed out/, PLAYS);
  });

  test("explains the token records as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Catching a thief");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Token records" })
      .click();
    await expect(explanation(page)).toContainText("notebook of renewal cards");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("a hash of one refresh token");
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
