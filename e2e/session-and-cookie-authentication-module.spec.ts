import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Session and Cookie Authentication module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/session-and-cookie-authentication");
  await expect(
    page.getByRole("heading", { level: 1, name: "Session and Cookie Authentication" }),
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

test.describe("Session and Cookie Authentication module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Remembering you");
    await expect(timeline(page)).toContainText("Where sessions live");
    await expect(timeline(page)).toContainText("Keeping sessions safe");

    await openStep(page, "Step 7: A new number at sign-in");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "A new number at sign-in" }),
    ).toBeVisible();
  });

  test("forgets who's asking without a session", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: HTTP forgets");
    await seesBriefly(sceneLabels(page), "who are you?");
    await expect(sceneLabels(page)).toContainText("who are you, again?", PLAYS);
  });

  test("signs in once, and hands out a cookie", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Signing in");
    await expect(sceneLabels(page)).toContainText("password ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a → Ana", PLAYS);
    await expect(sceneLabels(page)).toContainText("cookie: 8f3a", PLAYS);
  });

  test("sends the cookie by itself, and looks it up", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The cookie comes along");
    await expect(sceneLabels(page)).toContainText("sent by itself", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a = Ana ✓", PLAYS);
  });

  test("loses a session kept in one server, and finds it in a shared store", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Two servers, one store");
    await seesBriefly(sceneLabels(page), "8f3a: only here");
    await seesBriefly(sceneLabels(page), "8f3a? don’t know");
    await expect(sceneLabels(page)).toContainText("8f3a = Ana ✓", PLAYS);
  });

  test("needs no lookup with the session in the cookie, but can't cancel it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Inside the cookie");
    await expect(sceneLabels(page)).toContainText("signed: user 7", PLAYS);
    await expect(sceneLabels(page)).toContainText("signature ✓ · no lookup", PLAYS);
    await expect(sceneLabels(page)).toContainText("nothing to cancel", PLAYS);
  });

  test("compares a session with a token", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Session or token?");
    await expect(sceneLabels(page)).toContainText("session: looked up", PLAYS);
    await expect(sceneLabels(page)).toContainText("can cancel at once", PLAYS);
    await expect(sceneLabels(page)).toContainText("token: checked here", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("cancelled: when it expires");
  });

  test("renews the number at sign-in, and deletes it at sign-out", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: A new number at sign-in");
    await seesBriefly(sceneLabels(page), "guest: 2c71");
    await expect(sceneLabels(page)).toContainText("2c71 deleted · 8f3a = Ana", PLAYS);
    await expect(sceneLabels(page)).toContainText("cookie: 8f3a", PLAYS);

    await openStep(page, "Step 8: Ending it");
    await seesBriefly(sceneLabels(page), "30 min idle · 24 h at most");
    await expect(sceneLabels(page)).toContainText("8f3a deleted", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed out", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a? don’t know", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("8f3a මැකුවා");
  });

  test("lets an attacker in with a planted session id", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The planted session id");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The attacker’s own number");
    await expect(sceneLabels(page)).toContainText("guest: 2c71", PLAYS);
    await expect(sceneLabels(page)).toContainText("2c71 → Ana", PLAYS);
    await expect(sceneLabels(page)).toContainText("2c71 = Ana · 200 OK", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: A new number at sign-in");
  });

  test("leaves the session usable when only the cookie is deleted", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Only the cookie was deleted");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Gone from the browser only");
    await expect(sceneLabels(page)).toContainText("copied: 8f3a", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed out", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a → still Ana", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a = Ana · 200 OK", PLAYS);
  });

  test("explains the session store as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Two servers, one store");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Session store" })
      .click();
    await expect(explanation(page)).toContainText("whose sticker is whose");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Every use pushes the idle expiry back");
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
