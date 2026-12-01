import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test } from "./support";

/**
 * The WebSockets module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();

async function openModule(page: Page) {
  await gotoReady(page, "/learn/websockets");
  await expect(page.getByRole("heading", { level: 1, name: "WebSockets" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

test.describe("WebSockets module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Why stay connected");
    await expect(timeline(page)).toContainText("In practice");

    await timeline(page).getByRole("button", { name: "Step 3: The handshake" }).click();
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The handshake" }),
    ).toBeVisible();
  });

  test("polls for nothing, then connects once and talks both ways", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 1: Asking again and again" }).click();
    await expect(sceneLabels(page)).toContainText("polls × 6 · new × 1", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("empty answers × 5");

    await timeline(page).getByRole("button", { name: "Step 3: The handshake" }).click();
    await expect(sceneLabels(page)).toContainText("connected", { timeout: 20_000 });

    await timeline(page).getByRole("button", { name: "Step 4: Messages both ways" }).click();
    await expect(sceneLabels(page)).toContainText("frames × 4", { timeout: 20_000 });

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("frames × 4");
  });

  test("reconnects after a deploy and fans out through the bus", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 6: Reconnecting" }).click();
    await expect(sceneLabels(page)).toContainText("reconnecting in 1 s", { timeout: 20_000 });
    await expect(sceneLabels(page)).toContainText("caught up · 2 missed", { timeout: 20_000 });

    await timeline(page).getByRole("button", { name: "Step 7: Many servers" }).click();
    await expect(sceneLabels(page)).toContainText("chat:c_381 · 2 subscribers");
    await expect(sceneLabels(page)).toContainText("new message ✓", { timeout: 20_000 });
  });

  test("notices a silent drop, then comes back online", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^The Wi-Fi drops/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A silent drop");
    await expect(sceneLabels(page)).toContainText("no pong · offline", { timeout: 20_000 });

    await timeline(page)
      .getByRole("button", { name: /^Step 2:/ })
      .click();
    await expect(sceneLabels(page)).toContainText("caught up · 2 missed · 1 re-sent", {
      timeout: 20_000,
    });
  });

  test("stops the message at one server without a bus", async ({ page }) => {
    await openModule(page);
    await page.getByRole("button", { name: /^Scenario, / }).click();
    await page.getByRole("menuitemradio", { name: /^Without a message bus/ }).click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The message stops at one server");
    await expect(sceneLabels(page)).toContainText("agent not connected here", {
      timeout: 20_000,
    });
    await expect(sceneLabels(page)).toContainText("waiting…");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: Many servers");
  });

  test("explains the Message bus as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await timeline(page).getByRole("button", { name: "Step 7: Many servers" }).click();
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Message bus" })
      .click();
    await expect(explanation(page)).toContainText("noticeboard");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("fire-and-forget");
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
