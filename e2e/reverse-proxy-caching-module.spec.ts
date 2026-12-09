import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Reverse Proxy Caching module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/reverse-proxy-caching");
  await expect(
    page.getByRole("heading", { level: 1, name: "Reverse Proxy Caching" }),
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

test.describe("Reverse Proxy Caching module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("In front of your servers");
    await expect(timeline(page)).toContainText("Rules in your config");
    await expect(timeline(page)).toContainText("Running it");

    await openStep(page, "Step 6: Microcaching");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Microcaching" }),
    ).toBeVisible();
  });

  test("passes requests to the app servers in turn", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A counter in front of the kitchen");
    await seesBriefly(sceneLabels(page), "one address for the shop");
    await expect(sceneLabels(page)).toContainText("and again: 300 ms", PLAYS);
    await expect(sceneLabels(page)).toContainText("empty for now", PLAYS);
  });

  test("misses, stores, then hits", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: MISS, stored, HIT");
    await seesBriefly(sceneLabels(page), "MISS · not stored yet");
    await expect(sceneLabels(page)).toContainText("X-Cache-Status: MISS", PLAYS);
    await expect(sceneLabels(page)).toContainText("X-Cache-Status: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("not asked ✓", PLAYS);
  });

  test("shares one cache across app servers and deploys", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: One cache for every app server");
    await expect(sceneLabels(page)).toContainText("HIT, app 1 not asked", PLAYS);
    await expect(sceneLabels(page)).toContainText("restarting for deploy", PLAYS);
    await expect(sceneLabels(page)).toContainText("HIT during the deploy", PLAYS);
  });

  test("refuses cookies, private and POST, and caches by config", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: What the proxy won’t keep");
    await seesBriefly(sceneLabels(page), "Set-Cookie → not kept");
    await seesBriefly(sceneLabels(page), "POST → never cached");
    await expect(sceneLabels(page)).toContainText("proxy_cache_valid 10m", PLAYS);
    await expect(sceneLabels(page)).toContainText("kept 10 min by config", PLAYS);
  });

  test("bypasses the cache for logged-in users", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Logged-in users");
    await expect(sceneLabels(page)).toContainText("session cookie → BYPASS", PLAYS);
    await expect(sceneLabels(page)).toContainText("guest page: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("shell cached, name live", PLAYS);
  });

  test("microcaches a busy page for one second", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Microcaching");
    await expect(sceneLabels(page)).toContainText("hits this second ×999", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 build per second", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Whole seconds");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("තත්පරයට build 1යි");
  });

  test("sizes the cache and names the purge options", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Size, memory and disk");
    await seesBriefly(sceneLabels(page), "full? least used goes");
    await expect(sceneLabels(page)).toContainText("unused 10 min → removed", PLAYS);
    await expect(sceneLabels(page)).toContainText("purge: Varnish or Plus", PLAYS);
  });

  test("shows the cache layers", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: The layers together");
    await seesBriefly(sceneLabels(page), "browser cache: 60 s");
    await expect(sceneLabels(page)).toContainText("CDN miss → proxy HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("sees only proxy misses", PLAYS);
  });

  test("caches a page changed by an unkeyed header, then fixes it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "An unkeyed header");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One odd request");
    await expect(sceneLabels(page)).toContainText("stored under normal key", PLAYS);
    await expect(sceneLabels(page)).toContainText("same bad page: HIT", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: The proxy decides the host" })
      .click();
    await expect(sceneLabels(page)).toContainText("odd header: no effect", PLAYS);
    await expect(sceneLabels(page)).toContainText("correct links ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: MISS, stored, HIT");
  });

  test("stampedes at expiry, then refreshes once", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Rush hour at expiry");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Fifty at once");
    await expect(sceneLabels(page)).toContainText("EXPIRED ×50", PLAYS);
    await expect(sceneLabels(page)).toContainText("slow: waited for a build", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: One refresh, the rest get the old copy" })
      .click();
    await expect(sceneLabels(page)).toContainText("STALE ×1 · UPDATING ×49", PLAYS);
    await expect(sceneLabels(page)).toContainText("old copy, then new", PLAYS);
  });

  test("explains the Proxy cache as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Size, memory and disk");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Proxy cache" })
      .click();
    await expect(explanation(page)).toContainText("The warming shelf, with its notebook");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("keys and metadata in shared memory");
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
