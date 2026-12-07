import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The JWT module end to end, in the built app. Every step and scenario step is also opened by
 * modules.spec.ts; this covers what is specific to this module. Badges checked with
 * toContainText stay on screen until their step ends; replaced or cleared ones use seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/jwt");
  await expect(page.getByRole("heading", { level: 1, name: "JWT" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("JWT module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What’s inside");
    await expect(timeline(page)).toContainText("Trusting it");
    await expect(timeline(page)).toContainText("Living with it");

    await openStep(page, "Step 4: Signing");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Signing" }),
    ).toBeVisible();
  });

  test("asks about an opaque token, but checks a JWT on the spot", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Ask, or read it yourself");
    await seesBriefly(sceneLabels(page), "token: 8xLOxBtZp8 · ?");
    await seesBriefly(sceneLabels(page), "asks on every call");
    await expect(sceneLabels(page)).toContainText("checked here · no call", PLAYS);
  });

  test("opens the token into three parts that anyone can read", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Three parts");
    await expect(sceneLabels(page)).toContainText("alg ES256 · kid 2026-12", PLAYS);
    await expect(sceneLabels(page)).toContainText("sub 24400320 · orders:read", PLAYS);
    await expect(sceneLabels(page)).toContainText("64 bytes of proof", PLAYS);

    await openStep(page, "Step 3: Readable, not secret");
    await expect(sceneLabels(page)).toContainText("anyone can read this", PLAYS);
    await expect(sceneLabels(page)).toContainText("proves, doesn’t hide", PLAYS);
  });

  test("signs a token, checks it, and refuses an edited one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Signing");
    await expect(sceneLabels(page)).toContainText("private key · never leaves", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed: ES256", PLAYS);

    await openStep(page, "Step 5: Checking the signature");
    await seesBriefly(sceneLabels(page), "kid 2026-12 · signature ✓");
    await expect(sceneLabels(page)).toContainText("orders:write", PLAYS);
    await expect(sceneLabels(page)).toContainText("doesn’t match ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("401 · invalid_token", PLAYS);
  });

  test("checks the claims one at a time", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Checking the claims");
    await seesBriefly(sceneLabels(page), "typ at+jwt ✓");
    await seesBriefly(sceneLabels(page), "iss ✓ · aud ✓");
    await seesBriefly(sceneLabels(page), "exp ✓ · 10 min left");
    await expect(sceneLabels(page)).toContainText("scope orders:read ✓", PLAYS);
  });

  test("changes keys without refusing older tokens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Changing keys");
    await expect(sceneLabels(page)).toContainText("keys: 2026-12 + 2027-01", PLAYS);
    await seesBriefly(sceneLabels(page), "kid 2027-01 · unknown");
    await seesBriefly(sceneLabels(page), "keys refreshed");
    await expect(sceneLabels(page)).toContainText("old key · still ✓", PLAYS);
  });

  test("keeps accepting a token after sign-out, until it expires", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: You can’t take it back");
    await expect(sceneLabels(page)).toContainText("10:03 · signed out", PLAYS);
    await seesBriefly(sceneLabels(page), "10:05 · still valid");
    await seesBriefly(sceneLabels(page), "10:10 · expired");
    await expect(sceneLabels(page)).toContainText("denylist: jti 5f1c…", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("10:03 · sign out වුණා");
  });

  test("lets a token with alg: none in when the API trusts the header", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "alg: none");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The token that checks itself");
    await expect(sceneLabels(page)).toContainText("alg: none", PLAYS);
    await expect(sceneLabels(page)).toContainText("no check · 200 OK", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Checking the signature");
  });

  test("lets an attacker sign as Ana after guessing a weak secret", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A guessable secret");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Cracked at home");
    await expect(sceneLabels(page)).toContainText("secret found: shop2026", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t tell · 200 OK", PLAYS);
  });

  test("explains the payload as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Readable, not secret");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Payload" })
      .click();
    await expect(explanation(page)).toContainText("postcard");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Each claim is a name and a value");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 2:/ })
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
