import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Secure API Communication module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/secure-api-communication");
  await expect(
    page.getByRole("heading", { level: 1, name: "Secure API Communication" }),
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

test.describe("Secure API Communication module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("The way there");
    await expect(timeline(page)).toContainText("Keep it locked");
    await expect(timeline(page)).toContainText("What the lock can’t do");

    await openStep(page, "Step 4: Always the box");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Always the box" }),
    ).toBeVisible();
  });

  test("lets the attacker read and change plain HTTP", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A postcard");
    await seesBriefly(sceneLabels(page), "reads: 8f3a");
    await expect(sceneLabels(page)).toContainText("25 → 99", PLAYS);
    await expect(sceneLabels(page)).toContainText("price: 99", PLAYS);
  });

  test("shows the attacker only the site’s name with TLS", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The locked box");
    await expect(sceneLabels(page)).toContainText("key: agreed ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("only sees: shop.example", PLAYS);
    await expect(sceneLabels(page)).toContainText("price: 25 ✓", PLAYS);
  });

  test("tells the real shop from a fake one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Is it really the shop?");
    await seesBriefly(sceneLabels(page), "I’m the shop!");
    await seesBriefly(sceneLabels(page), "badge: not real");
    await expect(sceneLabels(page)).toContainText("badge ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("it’s the shop ✓", PLAYS);
  });

  test("remembers to use HTTPS", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Always the box");
    await seesBriefly(sceneLabels(page), "http://");
    await expect(sceneLabels(page)).toContainText("HTTPS only, 1 year", PLAYS);
    await expect(sceneLabels(page)).toContainText("remembers: HTTPS", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t read it", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("max-age=31536000");
  });

  test("locks the inside as well, and keeps secrets out of the log", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Behind the front door");
    await seesBriefly(sceneLabels(page), "unlocks here");
    await seesBriefly(sceneLabels(page), "no lock in here");
    await expect(sceneLabels(page)).toContainText("shows its badge", PLAYS);
    await expect(sceneLabels(page)).toContainText("checks it ✓", PLAYS);

    await openStep(page, "Step 6: Not on the slip");
    await seesBriefly(sceneLabels(page), "log: ?token=8f3a");
    await expect(sceneLabels(page)).toContainText("log: /orders", PLAYS);
    await expect(sceneLabels(page)).toContainText("orders ✓", PLAYS);
  });

  test("checks what arrives", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Check what’s inside");
    await expect(sceneLabels(page)).toContainText("locked, too ✓", PLAYS);
    await seesBriefly(sceneLabels(page), "−5 lamps: pays 125!");
    await expect(sceneLabels(page)).toContainText("1 to 10 only", PLAYS);
  });

  test("gives Ana only her own orders", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Only what you need");
    await seesBriefly(sceneLabels(page), "order 1042 ✓");
    await seesBriefly(sceneLabels(page), "Ben’s order!");
    await expect(sceneLabels(page)).toContainText("only Ana’s own", PLAYS);
    await expect(sceneLabels(page)).toContainText("404: nothing here", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("404: මුකුත් නැහැ");
  });

  test("shows why the first visit is special", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The very first visit");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Before the shop could say so");
    await seesBriefly(sceneLabels(page), "in the middle");
    await seesBriefly(sceneLabels(page), "password: read!");
    await expect(sceneLabels(page)).toContainText("on the list ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t read it", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Always the box");
  });

  test("shows a key that everyone can read", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The key in the window");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Everyone can read it");
    await seesBriefly(sceneLabels(page), "key in the code");
    await seesBriefly(sceneLabels(page), "found the key!");
    await seesBriefly(sceneLabels(page), "all orders!");
    await expect(sceneLabels(page)).toContainText("key stays here", PLAYS);
    await expect(sceneLabels(page)).toContainText("old key: 401", PLAYS);
  });

  test("explains the gateway as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Behind the front door");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Shop’s gateway" })
      .click();
    await expect(explanation(page)).toContainText("where boxes are opened");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Shows the certificate, ends TLS");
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
