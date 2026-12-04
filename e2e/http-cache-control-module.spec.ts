import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The HTTP Cache-Control module end to end, in the built app. Every step and scenario step is
 * also opened by modules.spec.ts; this covers what is specific to this module. Badges checked
 * with toContainText stay on screen until their step ends; replaced ones use seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/http-cache-control");
  await expect(page.getByRole("heading", { level: 1, name: "HTTP Cache-Control" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("HTTP Cache-Control module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Fresh or stale");
    await expect(timeline(page)).toContainText("Who may keep a copy");

    await openStep(page, "Step 4: A shared cache: the CDN");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "A shared cache: the CDN" }),
    ).toBeVisible();
  });

  test("keeps nothing, then a fresh copy, then checks a stale one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: No caching");
    await expect(sceneLabels(page)).toContainText("no-store · nothing kept", PLAYS);
    await expect(sceneLabels(page)).toContainText("visit 2 · downloaded again", PLAYS);

    await openStep(page, "Step 2: A copy with an expiry time");
    await expect(sceneLabels(page)).toContainText("stored · fresh for 600 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("from cache · no request", PLAYS);

    await openStep(page, "Step 3: Stale, then checked");
    await seesBriefly(sceneLabels(page), "10 min later · stale");
    await expect(sceneLabels(page)).toContainText("304 · fresh for 600 s again", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("304 · ආයෙත් තත්පර 600ක් fresh");
  });

  test("shares a copy at the CDN, but not a private one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A shared cache: the CDN");
    await expect(sceneLabels(page)).toContainText("stored · shared for 600 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("from the CDN · Age: 42", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 request · 2 shoppers", PLAYS);

    await openStep(page, "Step 5: Only for this browser: private");
    await expect(sceneLabels(page)).toContainText("private · not stored here", PLAYS);
    await expect(sceneLabels(page)).toContainText("kept for this browser only", PLAYS);

    await openStep(page, "Step 6: no-cache vs no-store");
    await seesBriefly(sceneLabels(page), "no-cache · asked · 304");
    await expect(sceneLabels(page)).toContainText("no-store · nothing kept", PLAYS);
  });

  test("deploys hashed files and controls the cache from fetch()", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Hashed files and HTML that always checks");
    await expect(sceneLabels(page)).toContainText("deployed · app.8c1d.js", PLAYS);
    await expect(sceneLabels(page)).toContainText("index.html checked · new", PLAYS);
    await expect(sceneLabels(page)).toContainText("app.8c1d.js · kept a year", PLAYS);

    await openStep(page, "Step 8: The front end’s side");
    await expect(sceneLabels(page)).toContainText("DevTools: (disk cache)", PLAYS);
    await expect(sceneLabels(page)).toContainText('cache: "no-cache" · 304', PLAYS);
  });

  test("breaks on a deleted file when the HTML was cached for a day", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "HTML cached for a day");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The old page, the new server");
    await expect(sceneLabels(page)).toContainText("purged on deploy", PLAYS);
    await expect(sceneLabels(page)).toContainText("old index.html · fresh 1 day", PLAYS);
    await expect(sceneLabels(page)).toContainText("404 · checkout.71ab.js gone", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 7: Hashed files and HTML that always checks",
    );
  });

  test("gives one shopper's account to another without private", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Personal data in a shared cache");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The wrong account");
    await expect(sceneLabels(page)).toContainText("stored · for everyone 60 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("shows Shopper A’s account", PLAYS);
  });

  test("explains the CDN as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A shared cache: the CDN");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "CDN" })
      .click();
    await expect(explanation(page)).toContainText("newsstand");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("edge servers");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 4:/ })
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
