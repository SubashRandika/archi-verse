import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Server-Sent Events module end to end, in the built app. Every step and scenario step is
 * also opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 20_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/server-sent-events");
  await expect(
    page.getByRole("heading", { level: 1, name: "Server-Sent Events (SSE)" }),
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

test.describe("Server-Sent Events module", () => {
  // "pieces × 24" is on screen for 0.6 s at 1× (seesBriefly); 2× would halve it.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("A stream over HTTP");
    await expect(timeline(page)).toContainText("In practice");

    await openStep(page, "Step 4: Picking up where you left off");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Picking up where you left off" }),
    ).toBeVisible();
  });

  test("opens one stream and pushes events down it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One request, an answer that never ends");
    await expect(sceneLabels(page)).toContainText("status: packed", PLAYS);
    await expect(sceneLabels(page)).toContainText("streams × 1");

    await openStep(page, "Step 2: Events on the wire");
    await expect(sceneLabels(page)).toContainText("stored · id 42", PLAYS);
    await expect(sceneLabels(page)).toContainText("status: shipped · eta 14:30", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("shipped · eta 14:30");
  });

  test("reconnects by itself, resumes from the last id, then closes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Reconnecting by itself");
    await expect(sceneLabels(page)).toContainText("reconnecting in 5 s", PLAYS);
    await expect(sceneLabels(page)).toContainText("open again", PLAYS);

    await openStep(page, "Step 4: Picking up where you left off");
    await expect(sceneLabels(page)).toContainText("caught up · 1 missed", PLAYS);

    await openStep(page, "Step 5: Keeping the line alive, and ending it");
    await seesBriefly(sceneLabels(page), "idle timer reset");
    await expect(sceneLabels(page)).toContainText("closed · done", PLAYS);
  });

  test("passes the proxy, runs out of connections, and streams an answer", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Through a proxy");
    await expect(sceneLabels(page)).toContainText("passes straight through", PLAYS);

    await openStep(page, "Step 7: Many tabs, one site");
    await seesBriefly(sceneLabels(page), "tabs × 7 · waiting × 1");
    await expect(sceneLabels(page)).toContainText("1 connection · streams × 7", PLAYS);

    await openStep(page, "Step 8: The front end’s side");
    await seesBriefly(sceneLabels(page), "pieces × 24");
    await seesBriefly(sceneLabels(page), "answer done · no reconnect");
  });

  test("loses an update without event ids", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "No event ids");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The missed update");
    await expect(sceneLabels(page)).toContainText("no Last-Event-ID", PLAYS);
    await expect(sceneLabels(page)).toContainText("status: shipped · 1 missed", PLAYS);

    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Picking up where you left off");
  });

  test("holds events in a buffering proxy, then delivers them late", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A proxy buffers the stream");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Events arrive late, all at once");
    await seesBriefly(sceneLabels(page), "buffered × 2");
    await expect(sceneLabels(page)).toContainText("late × 2", PLAYS);
  });

  test("explains the Event log as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Picking up where you left off");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Event log" })
      .click();
    await expect(explanation(page)).toContainText("notebook");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("ordered ids");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 5:/ })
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
