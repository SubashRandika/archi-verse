import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Multi-Factor Authentication module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/multi-factor-authentication");
  await expect(
    page.getByRole("heading", { level: 1, name: "Multi-Factor Authentication (MFA)" }),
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

test.describe("Multi-Factor Authentication module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Why one proof isn’t enough");
    await expect(timeline(page)).toContainText("Second factors");
    await expect(timeline(page)).toContainText("Living with MFA");

    await openStep(page, "Step 5: Passkeys");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Passkeys" }),
    ).toBeVisible();
  });

  test("lets anyone with the password in", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A password anyone can copy");
    await seesBriefly(sceneLabels(page), "Kai’s password, leaked");
    await expect(sceneLabels(page)).toContainText("password ✓ … but who?", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed in as Kai", PLAYS);
  });

  test("asks for two different kinds of proof", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Three kinds of proof");
    await expect(sceneLabels(page)).toContainText("know: password", PLAYS);
    await expect(sceneLabels(page)).toContainText("are: unlocks the phone", PLAYS);
    await expect(sceneLabels(page)).toContainText("two kinds of proof ✓", PLAYS);
  });

  test("checks a code from the phone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Codes from the phone");
    await seesBriefly(sceneLabels(page), "secret saved");
    await expect(sceneLabels(page)).toContainText("code 287 082 · 30 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("same code ✓ · first use", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed in ✓", PLAYS);
  });

  test("matches the number on the phone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Approve on the phone");
    await seesBriefly(sceneLabels(page), "number shown: 47");
    await expect(sceneLabels(page)).toContainText("47 typed ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("number matches ✓", PLAYS);
  });

  test("signs in with a passkey bound to the site", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Passkeys");
    await expect(sceneLabels(page)).toContainText("Kai: public key only", PLAYS);
    await expect(sceneLabels(page)).toContainText("signature ✓ · origin ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("signed in, no code ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("That’s phishing resistance");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("Kai: public key විතරයි");
  });

  test("asks again before a sensitive action", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: When to ask");
    await expect(sceneLabels(page)).toContainText("no prompt: browsing", PLAYS);
    await seesBriefly(sceneLabels(page), "step-up for pay-out");
    await expect(sceneLabels(page)).toContainText("fresh proof at 10:06", PLAYS);
  });

  test("recovers from a lost phone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: A lost phone");
    await seesBriefly(sceneLabels(page), "lost on the bus");
    await expect(sceneLabels(page)).toContainText("old phone’s key removed", PLAYS);
    await expect(sceneLabels(page)).toContainText("new phone: new passkey", PLAYS);
    await expect(sceneLabels(page)).toContainText("email: new factor added", PLAYS);
  });

  test("limits wrong codes on the sign-in screen", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The sign-in screen");
    await seesBriefly(sceneLabels(page), "passkey autofill offered");
    await seesBriefly(sceneLabels(page), "5 wrong: wait 1 min");
    await expect(sceneLabels(page)).toContainText("signed in ✓", PLAYS);
  });

  test("relays a code, but not a passkey", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The look-alike page");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The relay");
    await seesBriefly(sceneLabels(page), "Kai’s session: stolen");
    await expect(sceneLabels(page)).toContainText("no passkey for this site", PLAYS);
    await expect(sceneLabels(page)).toContainText("nothing to relay", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Codes from the phone");
  });

  test("stops a flood of push prompts", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Approve, approve, approve");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Buzz at 2 a.m.");
    await seesBriefly(sceneLabels(page), "approve? ×6");
    await seesBriefly(sceneLabels(page), "signed in as Kai");
    await expect(sceneLabels(page)).toContainText("wasn’t me: reported", PLAYS);
    await expect(sceneLabels(page)).toContainText("prompts stopped · locked", PLAYS);
  });

  test("explains Kai's phone as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Passkeys");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Kai’s phone" })
      .click();
    await expect(explanation(page)).toContainText("Kai’s club badge");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The “something you have”");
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
