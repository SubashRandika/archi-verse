import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The OAuth 2.0 module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module. Badges checked with
 * toContainText stay on screen until their step ends; replaced or cleared ones use seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/oauth-2");
  await expect(page.getByRole("heading", { level: 1, name: "OAuth 2.0" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("OAuth 2.0 module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Why OAuth");
    await expect(timeline(page)).toContainText("Authorization code with PKCE");
    await expect(timeline(page)).toContainText("In the browser");

    await openStep(page, "Step 5: Swap the code for tokens");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Swap the code for tokens" }),
    ).toBeVisible();
  });

  test("refuses a call without a token, then names the four roles", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Delegation, not passwords");
    await seesBriefly(sceneLabels(page), "401 · no token");
    await expect(sceneLabels(page)).toContainText("client · wants orders:read", PLAYS);
    await expect(sceneLabels(page)).toContainText("authorization server", PLAYS);
    await expect(sceneLabels(page)).toContainText("resource server · your orders", PLAYS);
  });

  test("runs the code flow with PKCE up to the API call", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Off to Shop Accounts");
    await expect(sceneLabels(page)).toContainText("verifier kept · challenge sent", PLAYS);
    await seesBriefly(sceneLabels(page), "redirect_uri exact match ✓");
    await expect(sceneLabels(page)).toContainText("code_challenge saved (S256)", PLAYS);

    await openStep(page, "Step 4: The code comes back");
    await seesBriefly(sceneLabels(page), "state matches ✓");
    await expect(sceneLabels(page)).toContainText("code · one use, short-lived", PLAYS);

    await openStep(page, "Step 5: Swap the code for tokens");
    await expect(sceneLabels(page)).toContainText("SHA-256(verifier) = challenge ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("access 10 min · refresh 8 h", PLAYS);

    await openStep(page, "Step 6: Call the API with the token");
    await expect(sceneLabels(page)).toContainText("orders:read · audience ✓", PLAYS);
  });

  test("shows the real PKCE values in the step's code", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Off to Shop Accounts");
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("ZcSWdvQgvMFZIMChtZcIFsJQHBStVl3Dy3abep3R-ks");
  });

  test("keeps the tokens in the BFF and refreshes them with rotation", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Where the tokens live");
    await expect(sceneLabels(page)).toContainText("tokens kept here", PLAYS);
    await expect(sceneLabels(page)).toContainText("only an HttpOnly cookie", PLAYS);

    await openStep(page, "Step 8: Expiry and refresh");
    await seesBriefly(sceneLabels(page), "401 · invalid_token (expired)");
    await seesBriefly(sceneLabels(page), "rt_1 used up → rt_2 issued");
    await expect(sceneLabels(page)).toContainText("refresh ends at 8 h, no later", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("refresh පැය 8 න් ඉවරයි");
  });

  test("refuses a stolen code without the verifier", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A stolen authorization code");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Redeemed without the verifier");
    await expect(sceneLabels(page)).toContainText("code leaked", PLAYS);
    await expect(sceneLabels(page)).toContainText("no code_verifier · invalid_grant", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: The code comes back");
  });

  test("lets an injected script take a token from localStorage", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Token in localStorage meets XSS");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The token leaves the browser");
    await expect(sceneLabels(page)).toContainText("script read localStorage", PLAYS);
    await expect(sceneLabels(page)).toContainText("stolen token · 200 OK", PLAYS);
  });

  test("explains Shop Accounts as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Log in and say yes");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Shop Accounts" })
      .click();
    await expect(explanation(page)).toContainText("hotel reception");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("matches the redirect_uri exactly");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 7:/ })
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
