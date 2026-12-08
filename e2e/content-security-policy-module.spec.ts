import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Content Security Policy module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/content-security-policy");
  await expect(
    page.getByRole("heading", { level: 1, name: "Content Security Policy (CSP)" }),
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

test.describe("Content Security Policy module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("The guest list");
    await expect(timeline(page)).toContainText("Who’s on the list?");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 5: A new wristband every time");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "A new wristband every time" }),
    ).toBeVisible();
  });

  test("runs every script without a policy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Everyone gets in");
    await seesBriefly(sceneLabels(page), "chat: runs");
    await expect(sceneLabels(page)).toContainText("bad script ran!", PLAYS);
  });

  test("stops a script that isn’t on the list", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The list");
    await expect(sceneLabels(page)).toContainText("list: shop + helper", PLAYS);
    await expect(sceneLabels(page)).toContainText("chat: runs", PLAYS);
    await expect(sceneLabels(page)).toContainText("not on the list", PLAYS);
  });

  test("also decides where data may be sent", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: More than scripts");
    await expect(sceneLabels(page)).toContainText("one got in", PLAYS);
    await expect(sceneLabels(page)).toContainText("may not send there", PLAYS);
    await expect(sceneLabels(page)).toContainText("picture: allowed", PLAYS);
  });

  test("shows why a list of addresses isn’t enough", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Addresses aren’t enough");
    await expect(sceneLabels(page)).toContainText("address: on the list", PLAYS);
    await expect(sceneLabels(page)).toContainText("bad script ran!", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("✓ helper.example/uploads/x.js");
    await expect(explanation(page)).toContainText("✗ bad.example/x.js");
  });

  test("marks the shop’s scripts with a new nonce each visit", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A new wristband every time");
    await seesBriefly(sceneLabels(page), "wristband: 4Xb2");
    await expect(sceneLabels(page)).toContainText("no wristband", PLAYS);
    await expect(sceneLabels(page)).toContainText("wristband: 9Km7", PLAYS);
  });

  test("lets a trusted script bring others", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Guests who bring guests");
    await seesBriefly(sceneLabels(page), "2nd script: stopped");
    await expect(sceneLabels(page)).toContainText("guests may bring guests", PLAYS);
    await expect(sceneLabels(page)).toContainText("chat: works ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("no wristband", PLAYS);
  });

  test("tries a policy first, then chooses a nonce or a hash", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Try it first");
    await seesBriefly(sceneLabels(page), "test: stops nobody");
    await seesBriefly(sceneLabels(page), "would stop: chat");
    await expect(sceneLabels(page)).toContainText("for real ✓", PLAYS);

    await openStep(page, "Step 8: In a Next.js app");
    await seesBriefly(sceneLabels(page), "built now: nonce");
    await seesBriefly(sceneLabels(page), "nonce matches ✓");
    await expect(sceneLabels(page)).toContainText("ready-made: hash", PLAYS);
    await expect(sceneLabels(page)).toContainText("hash matches ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("no match", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("ගැළපෙන්නේ නැහැ");
  });

  test("shows what unsafe-inline lets in", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The quick fix");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Just make it work");
    await seesBriefly(sceneLabels(page), "chat: broken");
    await expect(sceneLabels(page)).toContainText("inline: all allowed", PLAYS);
    await expect(sceneLabels(page)).toContainText("bad code ran!", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: The list");
  });

  test("shows a nonce that the attacker can copy", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The wristband that never changed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The same word every day");
    await expect(sceneLabels(page)).toContainText("always: 4Xb2", PLAYS);
    await expect(sceneLabels(page)).toContainText("copied: 4Xb2", PLAYS);
    await expect(sceneLabels(page)).toContainText("bad script ran!", PLAYS);
  });

  test("explains the helper site as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Guests who bring guests");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Helper site" })
      .click();
    await expect(explanation(page)).toContainText("The magician, whom Ana’s mum invited");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("A third party whose script the shop wants");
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
