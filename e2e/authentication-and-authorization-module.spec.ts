import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Authentication and Authorization module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/authentication-and-authorization");
  await expect(
    page.getByRole("heading", { level: 1, name: "Authentication and Authorization" }),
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

test.describe("Authentication and Authorization module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Who are you?");
    await expect(timeline(page)).toContainText("May you come in?");
    await expect(timeline(page)).toContainText("Things change");

    await openStep(page, "Step 4: A guard at every door");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "A guard at every door" }),
    ).toBeVisible();
  });

  test("asks who Ana is, and then what she may do", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Two guards");
    await expect(sceneLabels(page)).toContainText("it’s Ana ✓", PLAYS);
    await seesBriefly(sceneLabels(page), "has a pass");
    await seesBriefly(sceneLabels(page), "own orders: yes");
    await expect(sceneLabels(page)).toContainText("prices: no", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
  });

  test("keeps hashes instead of passwords", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Nobody writes it down");
    await seesBriefly(sceneLabels(page), "ana: banana");
    await seesBriefly(sceneLabels(page), "knows every password");
    await expect(sceneLabels(page)).toContainText("ana: d1ff8…", PLAYS);
    await expect(sceneLabels(page)).toContainText("must guess, slowly", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Argon2id");
  });

  test("limits how often a password may be guessed", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The guessing game");
    await seesBriefly(sceneLabels(page), "wrong");
    await seesBriefly(sceneLabels(page), "I’m Ana now!");
    await expect(sceneLabels(page)).toContainText("5 tries, then wait", PLAYS);
    await expect(sceneLabels(page)).toContainText("has to wait", PLAYS);
  });

  test("checks on the server, not only in the page", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A guard at every door");
    await seesBriefly(sceneLabels(page), "button: hidden");
    await seesBriefly(sceneLabels(page), "lamp now costs 1");
    await expect(sceneLabels(page)).toContainText("prices: helpers only", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
  });

  test("denies by default", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Shut unless opened");
    await seesBriefly(sceneLabels(page), "not forbidden: yes");
    await seesBriefly(sceneLabels(page), "all sales!");
    await expect(sceneLabels(page)).toContainText("not allowed: no", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
  });

  test("decides by user, action and thing", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The rule book");
    await seesBriefly(sceneLabels(page), "Ana, cancel, 1042?");
    await seesBriefly(sceneLabels(page), "her own: yes");
    await seesBriefly(sceneLabels(page), "1042 cancelled ✓");
    await expect(sceneLabels(page)).toContainText("Ana, cancel, 1043?", PLAYS);
    await expect(sceneLabels(page)).toContainText("Ben’s: no", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
  });

  test("looks up rights that have changed", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Christmas is over");
    await seesBriefly(sceneLabels(page), "pass: helper");
    await expect(sceneLabels(page)).toContainText("Ana: customer", PLAYS);
    await seesBriefly(sceneLabels(page), "pass says: helper");
    await expect(sceneLabels(page)).toContainText("looks it up", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
  });

  test("asks again before something important", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Ask again");
    await seesBriefly(sceneLabels(page), "who’s there, really?");
    await seesBriefly(sceneLabels(page), "wrong");
    await expect(sceneLabels(page)).toContainText("it’s Ana ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("e-mail changed ✓", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("e-mail මාරු කළා ✓");
  });

  test("sends a link instead of asking about a pet", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Forgot the secret word");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The other way in");
    await seesBriefly(sceneLabels(page), "first pet?");
    await seesBriefly(sceneLabels(page), "new password!");
    await expect(sceneLabels(page)).toContainText("link: works once", PLAYS);
    await expect(sceneLabels(page)).toContainText("gets no link", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: The guessing game");
  });

  test("guards the Server Action as well as the page", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The unguarded side door");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Two doors, one guard");
    await seesBriefly(sceneLabels(page), "page: helpers only");
    await seesBriefly(sceneLabels(page), "action: no guard!");
    await expect(sceneLabels(page)).toContainText("action: checks too", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);
  });

  test("explains the rule book as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The rule book");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Rule book" })
      .click();
    await expect(explanation(page)).toContainText("The king’s big book");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The one place that decides");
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
