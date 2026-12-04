import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The gRPC-Web module end to end, in the built app. Every step and scenario step is also opened
 * by modules.spec.ts; this covers what is specific to this module. Badges checked with
 * toContainText stay on screen until their step ends; shorter ones use seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The scene's labels and badges (decorative DOM over the canvas). */
const sceneLabels = (page: Page) => page.locator("[data-scene-stage] [aria-hidden=true]").first();
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/grpc-web");
  await expect(page.getByRole("heading", { level: 1, name: "gRPC-Web" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name }).click();
}

async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: /^Scenario, / }).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${title}`) }).click();
}

test.describe("gRPC-Web module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("gRPC and its contract");
    await expect(timeline(page)).toContainText("In practice");

    await openStep(page, "Step 3: Through a proxy");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Through a proxy" }),
    ).toBeVisible();
  });

  test("generates code from the contract and shows a call on the wire", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A contract in a .proto file");
    await expect(sceneLabels(page)).toContainText("2 services · 3 methods", PLAYS);
    await expect(sceneLabels(page)).toContainText("client generated", PLAYS);
    await expect(sceneLabels(page)).toContainText("server code generated", PLAYS);

    await openStep(page, "Step 2: gRPC on the wire");
    await expect(sceneLabels(page)).toContainText("23 bytes · as JSON 68", PLAYS);
    await expect(sceneLabels(page)).toContainText("grpc-status 0 · in trailers", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("bytes 23 · JSON නම් 68");
  });

  test("goes through the proxy, with CORS, errors and deadlines", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Through a proxy");
    await expect(sceneLabels(page)).toContainText("trailers → last body frame", PLAYS);
    await expect(sceneLabels(page)).toContainText("grpc-status 0 · from the body", PLAYS);

    await openStep(page, "Step 4: CORS and headers");
    await expect(sceneLabels(page)).toContainText("preflight · x-grpc-web allowed", PLAYS);
    await expect(sceneLabels(page)).toContainText("grpc-status exposed", PLAYS);

    await openStep(page, "Step 5: Errors and deadlines");
    await seesBriefly(sceneLabels(page), "HTTP 200 · grpc-status 5");
    await expect(sceneLabels(page)).toContainText("DEADLINE_EXCEEDED · 500 ms", PLAYS);
    await expect(sceneLabels(page)).toContainText("cancelled · deadline passed", PLAYS);
  });

  test("streams updates, passes deadlines on and shares a connection", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Server streaming");
    await expect(sceneLabels(page)).toContainText("grpc-web-text · base64", PLAYS);
    await expect(sceneLabels(page)).toContainText("2 updates · one response", PLAYS);

    await openStep(page, "Step 7: Inside the backend");
    await expect(sceneLabels(page)).toContainText("deadline passed on · 420 ms left", PLAYS);
    await expect(sceneLabels(page)).toContainText("3 calls · 1 connection", PLAYS);

    await openStep(page, "Step 8: The front end’s side");
    await seesBriefly(sceneLabels(page), "typed client · generated");
    await expect(sceneLabels(page)).toContainText("DevTools: binary payload", PLAYS);
  });

  test("is blocked by CORS when there is no proxy in between", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "No proxy in between");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Straight to the gRPC server");
    await expect(sceneLabels(page)).toContainText("blocked by CORS · never sent", PLAYS);
    await expect(sceneLabels(page)).toContainText("415 · not application/grpc", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Through a proxy");
  });

  test("misreads a reused field number, then reserves it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A field number reused");
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 1: The note’s number gets a new job",
    );
    await expect(sceneLabels(page)).toContainText("field 3 = coupon_code", PLAYS);
    await expect(sceneLabels(page)).toContainText("note: SAVE10", PLAYS);

    await openStep(page, "Step 2: Reserved instead");
    await expect(sceneLabels(page)).toContainText("reserved 3 · coupon is 5", PLAYS);
    await expect(sceneLabels(page)).toContainText("note: empty", PLAYS);
  });

  test("explains shop.proto as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A contract in a .proto file");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "shop.proto" })
      .click();
    await expect(explanation(page)).toContainText("post office");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("protoc or Buf");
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
