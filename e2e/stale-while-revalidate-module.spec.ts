import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Stale-While-Revalidate module end to end, in the built app. Every step and scenario step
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
  await gotoReady(page, "/learn/stale-while-revalidate");
  await expect(
    page.getByRole("heading", { level: 1, name: "Stale-While-Revalidate" }),
  ).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Stale-While-Revalidate module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("In the browser");
    await expect(timeline(page)).toContainText("In the app");

    await openStep(page, "Step 2: Stale, but at once");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Stale, but at once" }),
    ).toBeVisible();
  });

  test("waits at expiry, then serves stale at once, then waits past the window", async ({
    page,
  }) => {
    await openModule(page);
    await openStep(page, "Step 1: The wait at expiry");
    await expect(sceneLabels(page)).toContainText("70 s later · stale", PLAYS);
    await expect(sceneLabels(page)).toContainText("waited 800 ms for a 304", PLAYS);

    await openStep(page, "Step 2: Stale, but at once");
    await seesBriefly(sceneLabels(page), "70 s later · stale");
    await expect(sceneLabels(page)).toContainText("stale · shown at once", PLAYS);
    await expect(sceneLabels(page)).toContainText("refreshed · v8 for next time", PLAYS);

    await openStep(page, "Step 3: Past the window");
    await expect(sceneLabels(page)).toContainText("7 min later · past the window", PLAYS);
    await expect(sceneLabels(page)).toContainText("waited 800 ms", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("විනාඩි 7 · window එක ඉවරයි");
  });

  test("refreshes once for many shoppers and survives a server error", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Many shoppers, one refresh");
    await expect(sceneLabels(page)).toContainText("empty · first visit", PLAYS);
    await expect(sceneLabels(page)).toContainText("stale · 2 shoppers at once", PLAYS);
    await expect(sceneLabels(page)).toContainText("1 refresh in the background", PLAYS);

    await openStep(page, "Step 5: When the server fails: stale-if-error");
    await expect(sceneLabels(page)).toContainText("500 · server error", PLAYS);
    await expect(sceneLabels(page)).toContainText("stale-if-error · Age: 900", PLAYS);
    await expect(sceneLabels(page)).toContainText("product shown · not an error", PLAYS);
  });

  test("re-renders in a data library, stacks two caches and picks windows", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The same idea in a data library");
    await seesBriefly(sceneLabels(page), "cached 39.00 · shown at once");
    await expect(sceneLabels(page)).toContainText("re-rendered · 35.00", PLAYS);

    await openStep(page, "Step 7: Two caches stacked");
    await expect(sceneLabels(page)).toContainText("answered by the HTTP cache", PLAYS);
    await expect(sceneLabels(page)).toContainText("refetch · same old 39.00", PLAYS);

    await openStep(page, "Step 8: Choosing the windows");
    await expect(sceneLabels(page)).toContainText("description · stale is fine", PLAYS);
    await expect(sceneLabels(page)).toContainText("price · checked · 304", PLAYS);
  });

  test("makes everyone wait when s-maxage turns stale serving off", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "s-maxage turns it off");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Everyone waits");
    await expect(sceneLabels(page)).toContainText("EXPIRED · everyone waits", PLAYS);
    await expect(sceneLabels(page)).toContainText("waited 800 ms", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Many shoppers, one refresh");
  });

  test("shows an old price and charges the new one", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A price that’s too stale");
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 1: The page says 39.00, checkout charges 45.00",
    );
    await seesBriefly(sceneLabels(page), "price now 45.00");
    await expect(sceneLabels(page)).toContainText("page shows 39.00", PLAYS);
    await expect(sceneLabels(page)).toContainText("charged 45.00", PLAYS);
  });

  test("explains the Product card as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The same idea in a data library");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Product card" })
      .click();
    await expect(explanation(page)).toContainText("scoreboard");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("TanStack Query");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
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
