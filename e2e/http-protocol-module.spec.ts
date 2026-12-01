import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { gotoReady } from "./support";

/**
 * The HTTP Protocol module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 20_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/http-protocol");
  await expect(page.getByRole("heading", { level: 1, name: "HTTP Protocol" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("HTTP Protocol module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("One request, one response");
    await expect(timeline(page)).toContainText("Newer versions");

    await openStep(page, "Step 7: HTTP/3 over QUIC");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "HTTP/3 over QUIC" }),
    ).toBeVisible();
  });

  test("answers with status codes and a 304 for an unchanged copy", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Methods and status codes");
    await expect(sceneLabels(page)).toContainText("200 · 201 · 404 · 429", PLAYS);

    await openStep(page, "Step 3: Headers a front end relies on");
    await expect(sceneLabels(page)).toContainText("304 · no body", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("304 · body එකක් නැහැ");
  });

  test("pays two round trips to connect, then reuses the connection", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: A connection costs round trips");
    await expect(sceneLabels(page)).toContainText("2 round trips · 100 ms", PLAYS);
    await expect(sceneLabels(page)).toContainText("reused · 0 extra round trips", PLAYS);
  });

  test("queues on HTTP/1.1 and multiplexes on HTTP/2 and HTTP/3", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: HTTP/1.1: one request at a time");
    await expect(sceneLabels(page)).toContainText("connections × 3 · up to 6", PLAYS);
    await expect(sceneLabels(page)).toContainText("waiting × 5", PLAYS);

    await openStep(page, "Step 6: HTTP/2: many streams, one connection");
    await expect(sceneLabels(page)).toContainText("1 connection · streams × 10", PLAYS);

    await openStep(page, "Step 7: HTTP/3 over QUIC");
    await expect(sceneLabels(page)).toContainText("QUIC · 1 round trip", PLAYS);
  });

  test("stalls every HTTP/2 stream on one lost packet, but only one on HTTP/3", async ({
    page,
  }) => {
    await openModule(page);
    await openScenario(page, "One lost packet");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: On HTTP/2, every stream waits");
    await expect(sceneLabels(page)).toContainText("stalled × 4", PLAYS);
    await expect(sceneLabels(page)).toContainText("all 4 arrive late", PLAYS);

    await openStep(page, "Step 2: On HTTP/3, only one stream waits");
    await expect(sceneLabels(page)).toContainText("on time × 3 · waiting × 1", PLAYS);
  });

  test("starts over on TCP and migrates on QUIC when switching networks", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Switching networks");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: On TCP, start over");
    await expect(sceneLabels(page)).toContainText("new connection · 2 round trips", PLAYS);

    await openStep(page, "Step 2: On QUIC, carry on");
    await expect(sceneLabels(page)).toContainText("same connection · migrated", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 7: HTTP/3 over QUIC");
  });

  test("explains the Shop server as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: What’s in a request and a response");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Shop server" })
      .click();
    await expect(explanation(page)).toContainText("post room");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("advertises HTTP/3");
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
