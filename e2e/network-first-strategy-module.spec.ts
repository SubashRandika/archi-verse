import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Network-First Strategy module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/network-first-strategy");
  await expect(
    page.getByRole("heading", { level: 1, name: "Network-First Strategy" }),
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

test.describe("Network-First Strategy module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Ask the shop first");
    await expect(timeline(page)).toContainText("Getting it right");
    await expect(timeline(page)).toContainText("In a real app");

    await openStep(page, "Step 4: Slow is worse than shut");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Slow is worse than shut" }),
    ).toBeVisible();
  });

  test("asks the network first, and keeps a copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Fresh from the shop");
    await expect(sceneLabels(page)).toContainText("network first", PLAYS);
    await expect(sceneLabels(page)).toContainText("here are today’s deals", PLAYS);
    await expect(sceneLabels(page)).toContainText("copy kept, just in case", PLAYS);
    await expect(sceneLabels(page)).toContainText("today’s deals ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It’s cache-first turned round.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("copy එකකුත් තියාගත්තා", PLAYS);
  });

  test("uses the copy offline, or says sorry", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The shop is shut");
    await seesBriefly(sceneLabels(page), "/deals: HIT");
    await seesBriefly(sceneLabels(page), "the last deals, saved ✓");
    await expect(sceneLabels(page)).toContainText("can’t be reached ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("/returns: MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("offline.html: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("a polite sorry ✓", PLAYS);
  });

  test("waits for the network every time", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The price of asking");
    await expect(sceneLabels(page)).toContainText("a copy, not used", PLAYS);
    await expect(sceneLabels(page)).toContainText("asked every time", PLAYS);
    await expect(sceneLabels(page)).toContainText("300 ms, every time", PLAYS);
    await expect(sceneLabels(page)).toContainText("app.1a2b.js: 1 ms", PLAYS);
  });

  test("puts a time limit on a slow network", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Slow is worse than shut");
    await seesBriefly(sceneLabels(page), "no answer yet…");
    await seesBriefly(sceneLabels(page), "waiting, and waiting…");
    await expect(sceneLabels(page)).toContainText("3 seconds, then give up", PLAYS);
    await expect(sceneLabels(page)).toContainText("the last deals, saved ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("late, but kept ✓", PLAYS);
  });

  test("doesn’t keep or show an error when there’s a good copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A bad answer");
    await seesBriefly(sceneLabels(page), "good copy lost ✗");
    await seesBriefly(sceneLabels(page), "an error page ✗");
    await expect(sceneLabels(page)).toContainText("500: use the copy", PLAYS);
    await expect(sceneLabels(page)).toContainText("good copy, untouched ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("the last deals, saved ✓", PLAYS);
  });

  test("gets past a copy in the HTTP cache", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Fresh, or nearly?");
    await seesBriefly(sceneLabels(page), "mine’s still good");
    await seesBriefly(sceneLabels(page), "old deals, no warning");
    await expect(sceneLabels(page)).toContainText("check it first, please", PLAYS);
    await expect(sceneLabels(page)).toContainText("checking…", PLAYS);
    await expect(sceneLabels(page)).toContainText("new deals ✓", PLAYS);
  });

  test("says when the answer is a saved copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Say how old it is");
    await seesBriefly(sceneLabels(page), "saved at 9:00");
    await seesBriefly(sceneLabels(page), "a copy, from 9:00");
    await expect(sceneLabels(page)).toContainText("back again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("updated just now ✓", PLAYS);
  });

  test("uses a different rule for each kind of request", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Which requests?");
    await expect(sceneLabels(page)).toContainText("deals: ask here first", PLAYS);
    await expect(sceneLabels(page)).toContainText("app.1a2b.js: from here", PLAYS);
    await expect(sceneLabels(page)).toContainText("payment: never kept", PLAYS);
  });

  test("saves a page without its code, then keeps them together", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The page without its code");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A new page, an old list");
    await expect(sceneLabels(page)).toContainText("only has app.1a2b.js", PLAYS);
    await expect(sceneLabels(page)).toContainText("app.7e4d.js: not kept", PLAYS);
    await expect(sceneLabels(page)).toContainText("a page, but no code ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Keep them together" }).click();
    await expect(sceneLabels(page)).toContainText("app.7e4d.js: kept ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("page and code ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: The shop is shut");
  });

  test("shows someone else’s orders, then clears them at sign-out", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Someone else’s orders");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Kai signs out, Mia sits down");
    await expect(sceneLabels(page)).toContainText("Kai’s orders, kept", PLAYS);
    await expect(sceneLabels(page)).toContainText("Mia sees Kai’s orders ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Clear up at the door" }).click();
    await expect(sceneLabels(page)).toContainText("Kai’s orders: gone ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a polite sorry ✓", PLAYS);
  });

  test("explains the Service worker as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Fresh from the shop");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Service worker" })
      .click();
    await expect(explanation(page)).toContainText("goes to the shop first");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("between the page and the network");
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
