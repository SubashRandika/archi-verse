import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, seesBriefly } from "./support";

/**
 * The Cross-Site Scripting module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/cross-site-scripting");
  await expect(
    page.getByRole("heading", { level: 1, name: "Cross-Site Scripting (XSS)" }),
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

test.describe("Cross-Site Scripting module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("How it happens");
    await expect(timeline(page)).toContainText("Three ways in");
    await expect(timeline(page)).toContainText("Keeping it out");

    await openStep(page, "Step 4: Reflected");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Reflected" }),
    ).toBeVisible();
  });

  test("shows one review and runs another", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Text that becomes code");
    await seesBriefly(sceneLabels(page), "“Nice lamp!”");
    await expect(sceneLabels(page)).toContainText("it ran!", PLAYS);
  });

  test("gives the script the same rights as the shop’s own code", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: What the script can do");
    await seesBriefly(sceneLabels(page), "reads the page");
    await expect(sceneLabels(page)).toContainText("looks like Ana", PLAYS);
    await expect(sceneLabels(page)).toContainText("fake sign-in box", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("✓ sends requests as Ana");
    await expect(explanation(page)).toContainText("✗ reads an HttpOnly cookie");
  });

  test("runs a stored review on every visit", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Stored");
    await expect(sceneLabels(page)).toContainText("saved for everyone", PLAYS);
    await seesBriefly(sceneLabels(page), "it ran!");
    await expect(sceneLabels(page)).toContainText("ran again", PLAYS);
  });

  test("reflects a link without saving anything", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Reflected");
    await expect(sceneLabels(page)).toContainText("repeats the link", PLAYS);
    await expect(sceneLabels(page)).toContainText("it ran!", PLAYS);
    await expect(sceneLabels(page)).toContainText("nothing saved", PLAYS);
  });

  test("runs in the browser while the shop sees a normal request", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: In the browser");
    await expect(sceneLabels(page)).toContainText("sees only /lamp", PLAYS);
    await seesBriefly(sceneLabels(page), "our own code adds it");
    await expect(sceneLabels(page)).toContainText("it ran!", PLAYS);
  });

  test("shows the bad review as text, in the scene and in the panel", async ({ page }) => {
    // If any of the module's own examples ran instead of being shown, a dialog would open.
    const dialogs: string[] = [];
    page.on("dialog", (dialog) => {
      dialogs.push(dialog.message());
      void dialog.dismiss();
    });
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("onerror=\"alert('Hello!')\"");

    await openStep(page, "Step 6: Show it as text");
    await expect(sceneLabels(page)).toContainText("a bad review", PLAYS);
    await expect(sceneLabels(page)).toContainText("just text ✓", PLAYS);
    await expect(explanation(page)).toContainText("<li>&lt;img src=&quot;x&quot;");
    await expect(explanation(page).locator("img")).toHaveCount(0);
    expect(dialogs).toEqual([]);
  });

  test("cleans raw HTML and refuses a bad link, then shows the second lock", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Where React can’t help");
    await seesBriefly(sceneLabels(page), "raw HTML: it ran!");
    await seesBriefly(sceneLabels(page), "cleaned ✓");
    await expect(sceneLabels(page)).toContainText("bad link refused ✓", PLAYS);

    await openStep(page, "Step 8: A second lock");
    await seesBriefly(sceneLabels(page), "one slipped in");
    await seesBriefly(sceneLabels(page), "not on the list");
    await seesBriefly(sceneLabels(page), "unchecked: refused");
    await expect(sceneLabels(page)).toContainText("cookie: hidden", PLAYS);
    await expect(sceneLabels(page)).toContainText("nothing ran ✓", PLAYS);

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("මුකුත් run වුණේ නැහැ ✓");
  });

  test("shows what goes wrong when reviews are cleaned too early", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Cleaned on the way in");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Cleaned too early");
    await expect(sceneLabels(page)).toContainText("new ones: escaped", PLAYS);
    await seesBriefly(sceneLabels(page), "old review ran!");
    await expect(sceneLabels(page)).toContainText("Ben &amp; Co", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 6: Show it as text");
  });

  test("shows what a home-made filter misses", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The home-made filter");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The one it missed");
    await seesBriefly(sceneLabels(page), "removes <script>");
    await seesBriefly(sceneLabels(page), "it ran!");
    await expect(sceneLabels(page)).toContainText("code removed ✓", PLAYS);
  });

  test("explains the product page as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Show it as text");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Product page" })
      .click();
    await expect(explanation(page)).toContainText("Here the robot reads, or obeys");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Text becomes code here");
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
