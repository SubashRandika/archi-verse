import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Secure, HttpOnly and SameSite Cookies module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/secure-httponly-and-samesite-cookies");
  await expect(
    page.getByRole("heading", { level: 1, name: "Secure, HttpOnly and SameSite Cookies" }),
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

test.describe("Secure, HttpOnly and SameSite Cookies module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Keeping it secret");
    await expect(timeline(page)).toContainText("When another site asks");
    await expect(timeline(page)).toContainText("Where it belongs");

    await openStep(page, "Step 4: Same site or not?");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Same site or not?" }),
    ).toBeVisible();
  });

  test("shows three dangers of a cookie with no rules", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A cookie with no rules");
    await expect(sceneLabels(page)).toContainText("overheard: 8f3a", PLAYS);
    await expect(sceneLabels(page)).toContainText("read: 8f3a", PLAYS);
    await expect(sceneLabels(page)).toContainText("sent for someone else", PLAYS);
  });

  test("keeps a Secure cookie off plain HTTP", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Secure");
    await seesBriefly(sceneLabels(page), "http: cookie stays here");
    await seesBriefly(sceneLabels(page), "nothing to overhear");
    await expect(sceneLabels(page)).toContainText("sees only scramble", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a = Ana ✓", PLAYS);
  });

  test("hides an HttpOnly cookie from scripts, but still sends it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: HttpOnly");
    await seesBriefly(sceneLabels(page), "script reads: nothing");
    await expect(sceneLabels(page)).toContainText("got no cookie", PLAYS);
    await expect(sceneLabels(page)).toContainText("8f3a = Ana ✓", PLAYS);
  });

  test("tells the same site from another", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Same site or not?");
    await expect(sceneLabels(page)).toContainText("same site", PLAYS);
    await seesBriefly(sceneLabels(page), "with the cookie");
    await expect(sceneLabels(page)).toContainText("not the same site", PLAYS);
    await expect(sceneLabels(page)).toContainText("without the cookie", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("✓ https://blog.shop.example");
    await expect(explanation(page)).toContainText("✗ http://shop.example");
  });

  test("holds a Strict cookie back even for a link", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Strict");
    await seesBriefly(sceneLabels(page), "Strict: cookie stays here");
    await seesBriefly(sceneLabels(page), "who are you?");
    await expect(sceneLabels(page)).toContainText("8f3a = Ana ✓", PLAYS);
  });

  test("sends a Lax cookie with a link, but not with a form", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Lax");
    await seesBriefly(sceneLabels(page), "link: with the cookie");
    await expect(sceneLabels(page)).toContainText("form: without the cookie", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("<form method=post> → not sent");
  });

  test("shows None, blocked and Partitioned, then one home for the cookie", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: None");
    await seesBriefly(sceneLabels(page), "chat: who are you?");
    await seesBriefly(sceneLabels(page), "None: hello again");
    await seesBriefly(sceneLabels(page), "blocked here");
    await expect(sceneLabels(page)).toContainText("Partitioned: own jar", PLAYS);

    await openStep(page, "Step 8: One home only");
    await seesBriefly(sceneLabels(page), "gets 8f3a too");
    await expect(sceneLabels(page)).toContainText("no cookie", PLAYS);
    await expect(sceneLabels(page)).toContainText("only here ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("all rules on ✓", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("නීති ඔක්කොම ✓");
  });

  test("lets a script act as Ana until the page is closed", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The script that stayed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: It doesn’t need to read it");
    await seesBriefly(sceneLabels(page), "script reads: nothing");
    await expect(sceneLabels(page)).toContainText("email changed · 200 OK", PLAYS);
    await expect(sceneLabels(page)).toContainText("page closed", PLAYS);
    await expect(sceneLabels(page)).toContainText("got no cookie", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: HttpOnly");
  });

  test("signs Ana out after paying on another site", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Signed out after paying");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The way back without a cookie");
    await seesBriefly(sceneLabels(page), "POST: cookie stays here");
    await expect(sceneLabels(page)).toContainText("who are you?", PLAYS);
    await expect(sceneLabels(page)).toContainText("cookie: guest", PLAYS);
  });

  test("explains another site as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Lax");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Another site" })
      .click();
    await expect(explanation(page)).toContainText("your sticker can’t tell");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It never talks to the shop itself");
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
