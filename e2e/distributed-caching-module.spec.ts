import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Distributed Caching module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/distributed-caching");
  await expect(page.getByRole("heading", { level: 1, name: "Distributed Caching" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("Distributed Caching module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Splitting the fridge");
    await expect(timeline(page)).toContainText("How Redis Cluster does it");
    await expect(timeline(page)).toContainText("When a fridge breaks");

    await openStep(page, "Step 4: 16,384 slots");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "16,384 slots" }),
    ).toBeVisible();
  });

  test("splits one busy cache over three", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One fridge isn’t enough");
    await seesBriefly(sceneLabels(page), "full, and busy");
    await expect(sceneLabels(page)).toContainText("1/3 of the keys", PLAYS);
    await expect(sceneLabels(page)).toContainText("another 1/3", PLAYS);
    await expect(sceneLabels(page)).toContainText("the last 1/3", PLAYS);
  });

  test("finds each key with a sum", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Which fridge?");
    await seesBriefly(sceneLabels(page), "hash(product:42) → C");
    await expect(sceneLabels(page)).toContainText("the Kettle: HIT", PLAYS);
    await expect(sceneLabels(page)).toContainText("the Toaster: HIT", PLAYS);
  });

  test("adds a server, and moves as little as it can", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Adding a fridge");
    await seesBriefly(sceneLabels(page), "% 4: 75% of keys move");
    await seesBriefly(sceneLabels(page), "a flood of misses");
    await expect(sceneLabels(page)).toContainText("better: only 25% move", PLAYS);
    await expect(sceneLabels(page)).toContainText("takes its 1/4", PLAYS);
  });

  test("maps slots to servers", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: 16,384 slots");
    await expect(sceneLabels(page)).toContainText("slots 0–5460", PLAYS);
    await expect(sceneLabels(page)).toContainText("slots 5461–10922", PLAYS);
    await expect(sceneLabels(page)).toContainText("slots 10923–16383", PLAYS);
    await expect(sceneLabels(page)).toContainText("product:42 → slot 12456", PLAYS);
  });

  test("follows a MOVED redirect", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Asking the wrong one");
    await seesBriefly(sceneLabels(page), "slot 8329 lives here");
    await expect(sceneLabels(page)).toContainText("MOVED 8329 → D", PLAYS);
    await expect(sceneLabels(page)).toContainText("map updated", PLAYS);
    await expect(sceneLabels(page)).toContainText("the Mug: HIT", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("MOVED is a signpost");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("map එක update කළා");
  });

  test("refuses keys in different slots, but not with a hash tag", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Keys that belong together");
    await seesBriefly(sceneLabels(page), "CROSSSLOT ✗");
    await expect(sceneLabels(page)).toContainText("3 GETs, side by side", PLAYS);
    await expect(sceneLabels(page)).toContainText("{42}: one slot ✓", PLAYS);
  });

  test("fails over to the replica", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: A spare copy");
    await seesBriefly(sceneLabels(page), "copies Cache C");
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("C is gone: agreed", PLAYS);
    await expect(sceneLabels(page)).toContainText("in charge now ✓", PLAYS);
  });

  test("loses the newest change in a failover", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: What you can still lose");
    await seesBriefly(sceneLabels(page), "DEL: OK");
    await expect(sceneLabels(page)).toContainText("price = 80", PLAYS);
    await expect(sceneLabels(page)).toContainText("still has 100", PLAYS);
    await expect(sceneLabels(page)).toContainText("100, until TTL ends", PLAYS);
  });

  test("swamps one server with a hot key, then shares the rush", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The hot key");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Everyone wants the Kettle");
    await expect(sceneLabels(page)).toContainText("all for product:42", PLAYS);
    await expect(sceneLabels(page)).toContainText("idle too", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Share the rush" }).click();
    await expect(sceneLabels(page)).toContainText("own copy, for 1 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("calm again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("answers reads too", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: 16,384 slots");
  });

  test("stops the whole cluster, then keeps the rest going", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "No spare fridge");
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 1: One breaks, and all of them stop",
    );
    await expect(sceneLabels(page)).toContainText("CLUSTERDOWN ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("CLUSTERDOWN too ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("page failed ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Keep going with what’s left" })
      .click();
    await expect(sceneLabels(page)).toContainText("still answering ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("1/3 of the reads", PLAYS);
    await expect(sceneLabels(page)).toContainText("page loads ✓", PLAYS);
  });

  test("explains Cache C as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: 16,384 slots");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Cache C" })
      .click();
    await expect(explanation(page)).toContainText("where the Kettle lives");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("A primary with slots 10923–16383");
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
