import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Cross-Site Request Forgery module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cross-site-request-forgery");
  await expect(
    page.getByRole("heading", { level: 1, name: "Cross-Site Request Forgery (CSRF)" }),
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

test.describe("Cross-Site Request Forgery module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("How it happens");
    await expect(timeline(page)).toContainText("Keeping it out");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 6: Where did it come from?");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Where did it come from?" }),
    ).toBeVisible();
  });

  test("obeys a request that Ana didn’t make", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A request Ana didn’t make");
    await seesBriefly(sceneLabels(page), "address: Ana’s");
    await expect(sceneLabels(page)).toContainText("address: changed!", PLAYS);
  });

  test("adds the cookie for both pages, but keeps the answer", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Why the shop believes it");
    await seesBriefly(sceneLabels(page), "adds the cookie");
    await expect(sceneLabels(page)).toContainText("adds it again", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a = Ana ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t read the answer", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("✓ sends a request to the shop");
    await expect(explanation(page)).toContainText("✗ reads the answer");
  });

  test("lets a form through, but asks first for JSON", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: What can be forged");
    await expect(sceneLabels(page)).toContainText("form: arrived", PLAYS);
    await expect(sceneLabels(page)).toContainText("asks first", PLAYS);
    await expect(sceneLabels(page)).toContainText("JSON: never sent", PLAYS);
  });

  test("stops a link from changing anything", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Looking changes nothing");
    await seesBriefly(sceneLabels(page), "a link changed it!");
    await expect(sceneLabels(page)).toContainText("only looked ✓", PLAYS);
  });

  test("accepts a form with the token and refuses one without", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A secret word");
    await expect(sceneLabels(page)).toContainText("knows: k7Q2", PLAYS);
    await seesBriefly(sceneLabels(page), "k7Q2 ✓");
    await expect(sceneLabels(page)).toContainText("no word: refused", PLAYS);
  });

  test("refuses a request from another site", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Where did it come from?");
    await seesBriefly(sceneLabels(page), "from: same-origin");
    await seesBriefly(sceneLabels(page), "same-origin ✓");
    await expect(sceneLabels(page)).toContainText("from: cross-site", PLAYS);
    await expect(sceneLabels(page)).toContainText("cross-site: refused", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("same-site → refuse");
    await expect(explanation(page)).toContainText("(missing) → check Origin");
  });

  test("shows what Next.js checks, then all the layers", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: In a React app");
    await seesBriefly(sceneLabels(page), "Origin = Host ✓");
    await seesBriefly(sceneLabels(page), "Origin ≠ Host: refused");
    await expect(sceneLabels(page)).toContainText("API route: not checked", PLAYS);

    await openStep(page, "Step 8: All the layers");
    await seesBriefly(sceneLabels(page), "SameSite: no cookie");
    await seesBriefly(sceneLabels(page), "cross-site: refused");
    await seesBriefly(sceneLabels(page), "password, please");
    await expect(sceneLabels(page)).toContainText("address: Ana’s", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("address: Ana ගේ");
  });

  test("signs Ana in to the wrong account", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Signed in as someone else");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The wrong name on the collar");
    await expect(sceneLabels(page)).toContainText("cookie: the attacker’s", PLAYS);
    await expect(sceneLabels(page)).toContainText("card: attacker’s account", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: A secret word");
  });

  test("stops trusting the hacked blog", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The blog next door");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Same site, wrong page");
    await expect(sceneLabels(page)).toContainText("from: same-site", PLAYS);
    await seesBriefly(sceneLabels(page), "same-site: accepted!");
    await expect(sceneLabels(page)).toContainText("same-site: refused", PLAYS);
  });

  test("explains another site’s page as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Why the shop believes it");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Another site’s page" })
      .click();
    await expect(explanation(page)).toContainText("The stranger’s note");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("it can’t read the answers");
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
