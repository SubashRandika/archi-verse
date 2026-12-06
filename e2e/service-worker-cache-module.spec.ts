import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Service Worker Cache module end to end, in the built app. Every step and scenario step
 * is also opened by modules.spec.ts; this covers what is specific to this module. Badges
 * checked with toContainText stay on screen until their step ends; replaced ones use
 * seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/service-worker-cache");
  await expect(page.getByRole("heading", { level: 1, name: "Service Worker Cache" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Service Worker Cache module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("A proxy in the page");
    await expect(timeline(page)).toContainText("Updates and limits");

    await openStep(page, "Step 3: Cache first");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Cache first" }),
    ).toBeVisible();
  });

  test("installs, pre-caches the shell and takes control on the next load", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Register and install");
    await expect(sceneLabels(page)).toContainText("registered · scope /", PLAYS);
    await expect(sceneLabels(page)).toContainText("shop-v1 · 4 files", PLAYS);

    await openStep(page, "Step 2: Taking control");
    await seesBriefly(sceneLabels(page), "not controlled yet");
    await expect(sceneLabels(page)).toContainText("controls this tab", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("මේ tab එක control කරනවා");
  });

  test("answers with three strategies and keeps working offline", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Cache first");
    await expect(sceneLabels(page)).toContainText("from Cache Storage · no network", PLAYS);

    await openStep(page, "Step 4: Network first");
    await expect(sceneLabels(page)).toContainText("network first · copy kept", PLAYS);

    await openStep(page, "Step 5: Stale-while-revalidate");
    await expect(sceneLabels(page)).toContainText("image at once", PLAYS);
    await expect(sceneLabels(page)).toContainText("refreshed in shop-img", PLAYS);

    await openStep(page, "Step 6: Offline");
    await expect(sceneLabels(page)).toContainText("offline · last saved data", PLAYS);
    await expect(sceneLabels(page)).toContainText("offline.html shown", PLAYS);
  });

  test("waits for a new version, then shows the layers and limits", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: A new version waits");
    await expect(sceneLabels(page)).toContainText("sw.js v2 deployed", PLAYS);
    await seesBriefly(sceneLabels(page), "v2 installed · waiting");
    await seesBriefly(sceneLabels(page), "this tab · still v1");
    await expect(sceneLabels(page)).toContainText("v2 active · shop-v1 deleted", PLAYS);

    await openStep(page, "Step 8: Layers and limits");
    await expect(sceneLabels(page)).toContainText("answered by the HTTP cache", PLAYS);
    await expect(sceneLabels(page)).toContainText("best-effort · may be evicted", PLAYS);
  });

  test("stays on the old page when sw.js doesn't change", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Stuck on the old version");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The page never updates");
    await expect(sceneLabels(page)).toContainText("sw.js unchanged · no update", PLAYS);
    await expect(sceneLabels(page)).toContainText("old index.html · from shop-v1", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Cache first");
  });

  test("shows the browser's error page without an offline fallback", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Offline without a fallback");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The browser’s offline page");
    await expect(sceneLabels(page)).toContainText("no fallback · browser error", PLAYS);
  });

  test("explains the service worker as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Cache first");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Service worker" })
      .click();
    await expect(explanation(page)).toContainText("shop assistant");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("off the main thread");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 7:/ })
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
