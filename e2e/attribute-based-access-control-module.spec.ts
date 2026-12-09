import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Attribute-Based Access Control module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/attribute-based-access-control");
  await expect(
    page.getByRole("heading", { level: 1, name: "Attribute-Based Access Control (ABAC)" }),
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

test.describe("Attribute-Based Access Control module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Rules about labels");
    await expect(timeline(page)).toContainText("How a decision is made");
    await expect(timeline(page)).toContainText("Living with rules");

    await openStep(page, "Step 5: Where labels come from");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Where labels come from" }),
    ).toBeVisible();
  });

  test("swaps roles for labels and one rule", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: From rings to labels");
    await seesBriefly(sceneLabels(page), "36 roles → 3 jobs");
    await expect(sceneLabels(page)).toContainText("Kai: helper, Colombo", PLAYS);
    await expect(sceneLabels(page)).toContainText("2041: Colombo, Rs 4,500", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 rule for all shops", PLAYS);
  });

  test("shows the four kinds of labels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Four kinds of labels");
    await expect(sceneLabels(page)).toContainText("do: refund 2041", PLAYS);
    await expect(sceneLabels(page)).toContainText("when: 10:00, shop Wi-Fi", PLAYS);
    await expect(sceneLabels(page)).toContainText("who: helper, Colombo", PLAYS);
    await expect(sceneLabels(page)).toContainText("what: Colombo, Rs 4,500", PLAYS);
  });

  test("uses one rule for every shop", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: One rule, every shop");
    await seesBriefly(sceneLabels(page), "helper + same shop");
    await seesBriefly(sceneLabels(page), "Colombo = Colombo ✓");
    await expect(sceneLabels(page)).toContainText("Kandy ≠ Colombo ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not your shop", PLAYS);
    await expect(sceneLabels(page)).toContainText("Galle: no change", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("403: ඔයාගේ shop නෙවෙයි");
  });

  test("lets the engine decide and the API enforce", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Ask, decide, enforce");
    await expect(sceneLabels(page)).toContainText("asks, doesn’t decide", PLAYS);
    await expect(sceneLabels(page)).toContainText("allow: helpers-own-shop", PLAYS);
    await expect(sceneLabels(page)).toContainText("refund created ✓", PLAYS);
  });

  test("takes the labels from the databases", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Where labels come from");
    await seesBriefly(sceneLabels(page), "do: refund 3017");
    await expect(sceneLabels(page)).toContainText("3017: Kandy", PLAYS);
    await expect(sceneLabels(page)).toContainText("Kandy ≠ Colombo ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not your shop", PLAYS);
  });

  test("checks the limit and the clock", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Limits and the clock");
    await expect(sceneLabels(page)).toContainText("+ limit + shift hours", PLAYS);
    await seesBriefly(sceneLabels(page), "25,000 > 10,000 ✗");
    await seesBriefly(sceneLabels(page), "403: over your limit");
    await expect(sceneLabels(page)).toContainText("20:00: after shift ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: outside shift hours", PLAYS);
  });

  test("refuses unless a rule says yes, and lets a forbid win", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Refuse unless a rule says yes");
    await seesBriefly(sceneLabels(page), "never refund twice");
    await seesBriefly(sceneLabels(page), "403: already refunded");
    await expect(sceneLabels(page)).toContainText("no rule matched: deny", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not allowed", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("XACML has four answers");
  });

  test("sends the allowed actions with each row, and checks again", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The front end asks per row");
    await expect(sceneLabels(page)).toContainText("4 orders, 1 question", PLAYS);
    await seesBriefly(sceneLabels(page), "Refund only on 2041");
    await expect(sceneLabels(page)).toContainText("refund created ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("logged: who, what, why", PLAYS);
  });

  test("stops trusting the shop sent by the browser", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The label from the browser");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The shop in the request");
    await seesBriefly(sceneLabels(page), "shop from the request");
    await seesBriefly(sceneLabels(page), "Kandy order refunded");
    await expect(sceneLabels(page)).toContainText("shop from Orders DB", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not your shop", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Where labels come from");
  });

  test("looks the shop up instead of reading an old token", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The old badge");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Moved, but not on paper");
    await expect(sceneLabels(page)).toContainText("Kai: helper, Kandy", PLAYS);
    await seesBriefly(sceneLabels(page), "allowed on old shop");
    await expect(sceneLabels(page)).toContainText("Colombo ≠ Kandy ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("403: not your shop", PLAYS);
  });

  test("explains the Policy engine as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Ask, decide, enforce");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Policy engine" })
      .click();
    await expect(explanation(page)).toContainText("Mum, reading the rule card");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("The decision point (PDP)");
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
