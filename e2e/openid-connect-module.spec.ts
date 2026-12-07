import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The OpenID Connect module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/openid-connect");
  await expect(
    page.getByRole("heading", { level: 1, name: "OpenID Connect (OIDC)" }),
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

test.describe("OpenID Connect module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Who signed in?");
    await expect(timeline(page)).toContainText("Signing in");
    await expect(timeline(page)).toContainText("Accounts and sessions");

    await openStep(page, "Step 6: UserInfo");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "UserInfo" }),
    ).toBeVisible();
  });

  test("tells what a token allows from who signed in, then discovers the provider", async ({
    page,
  }) => {
    await openModule(page);
    await openStep(page, "Step 1: OAuth says what, OIDC says who");
    await seesBriefly(sceneLabels(page), "signed in? who?");
    await expect(sceneLabels(page)).toContainText("access token · for this API", PLAYS);
    await expect(sceneLabels(page)).toContainText("OpenID Provider · says who", PLAYS);
    await expect(sceneLabels(page)).toContainText("Relying Party · asks who", PLAYS);

    await openStep(page, "Step 2: Discovery");
    await expect(sceneLabels(page)).toContainText("issuer: accounts.shop.example", PLAYS);
    await expect(sceneLabels(page)).toContainText("endpoints + keys cached", PLAYS);
  });

  test("signs in and checks the ID token one rule at a time", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The authentication request");
    await expect(sceneLabels(page)).toContainText("nonce + state saved", PLAYS);
    await expect(sceneLabels(page)).toContainText("login ✓ · allow profile, email", PLAYS);

    await openStep(page, "Step 4: Code for tokens");
    await expect(sceneLabels(page)).toContainText("id_token + access_token", PLAYS);

    await openStep(page, "Step 5: Validate the ID token");
    await seesBriefly(sceneLabels(page), "iss ✓ · aud ✓");
    await seesBriefly(sceneLabels(page), "exp ✓ · nonce ✓");
    await seesBriefly(sceneLabels(page), "signature ✓ (kid 2026-11)");
    await expect(sceneLabels(page)).toContainText("ID token valid · sub 24400320", PLAYS);

    await openStep(page, "Step 6: UserInfo");
    await expect(sceneLabels(page)).toContainText("sub matches ✓ · Ana Perera", PLAYS);
  });

  test("shows the same nonce in the request and the ID token's checks", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await openStep(page, "Step 3: The authentication request");
    await expect(explanation(page)).toContainText("&nonce=yN82JNFMtZCX7_MAPvh08g");
    await openStep(page, "Step 5: Validate the ID token");
    await expect(explanation(page)).toContainText("yN82JNFMtZCX7_MAPvh08g = the one we sent ✓");
  });

  test("keys users by issuer and subject, not by email", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Who is this user?");
    await seesBriefly(sceneLabels(page), "new user · iss + sub 24400320");
    await expect(sceneLabels(page)).toContainText("signed in · session cookie", PLAYS);
    await expect(sceneLabels(page)).toContainText("same email · different user", PLAYS);
  });

  test("signs out both ways, signing in again in between", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Signing out, both ways");
    await seesBriefly(sceneLabels(page), "signed in · session cookie");
    await seesBriefly(sceneLabels(page), "signed out at Shop Accounts");
    await seesBriefly(sceneLabels(page), "signed in again");
    await expect(sceneLabels(page)).toContainText("logout token ✓ · session ended", PLAYS);
    await expect(sceneLabels(page)).not.toContainText("signed in again");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("logout token ✓ · session ඉවරයි");
  });

  test("gives Ana's account away when matching by email", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Matching accounts by email");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Someone else gets Ana’s account");
    await expect(sceneLabels(page)).toContainText("email not verified", PLAYS);
    await expect(sceneLabels(page)).toContainText("matched by email · Ana’s account", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: Who is this user?");
  });

  test("refuses an ID token at the API", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The ID token sent to the API");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The API refuses it");
    await expect(sceneLabels(page)).toContainText("aud = price-tracker · not me", PLAYS);
  });

  test("explains the Relying Party as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Validate the ID token");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Price Tracker server" })
      .click();
    await expect(explanation(page)).toContainText("after a good look");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("stores users by iss + sub");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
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
