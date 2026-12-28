import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Design System Architecture module end to end, in the built app: the first lesson on a 2D
 * board (ADR-0013). Every step and scenario step is also opened by modules.spec.ts; this covers
 * what is specific to this module and to boards.
 * Badges checked with toContainText stay on screen until their step ends; replaced ones use
 * seesBriefly.
 */

const explanation = (page: Page) => page.locator("aside[lang]");
const timeline = (page: Page) => page.getByRole("list", { name: /Timeline|කාලරේඛාව/ });
const currentStep = (page: Page) => timeline(page).locator("button[aria-current=step]");
/** The board's labels and badges (decorative DOM over the drawings). */
const labels = (page: Page) => page.locator("[data-board] > [aria-hidden=true]");
const part = (page: Page, id: string) => page.locator(`[data-board-part=${id}]`);
const lens = (page: Page) => page.getByRole("button", { name: /^X-ray lens/ });
const PLAYS = { timeout: 30_000 };

async function openModule(page: Page) {
  await gotoReady(page, "/learn/design-system-architecture");
  await expect(
    page.getByRole("heading", { level: 1, name: "Design System Architecture" }),
  ).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("Design System Architecture module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Everybody makes their own");
    await expect(timeline(page)).toContainText("What’s in the box");
    await expect(timeline(page)).toContainText("Out to the apps");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);

    await openStep(page, "Step 5: The sample book");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "The sample book" }),
    ).toBeVisible();
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["UI kit", "pattern library", "single source of truth"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(
        page.getByRole("link", { name: /^Design System Architecture/ }).first(),
      ).toBeVisible();
    }
  });

  test("starts with four different buttons", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Four different buttons");
    await looksLike(page, "website", "own");
    await looksLike(page, "library", "empty");
    await seesBriefly(labels(page), "that’s not my button!");
    await shows(page, "square and green");
    await shows(page, "purple, for us");
    await shows(page, "4 buttons, 4 repairs");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Copies drift apart.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "හතරම හදන්න ඕන");
  });

  test("puts one button into a box for everybody", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: One box for everybody");
    await looksLike(page, "website", "own");
    await seesBriefly(labels(page), "one button for all");
    await shows(page, "version 1.0.0");
    await shows(page, "I’ll take it!");
    await looksLike(page, "website", "blue");
    await shows(page, "me, too!");
    await looksLike(page, "app", "blue");
    await shows(page, "that’s my button ✓");
    await shows(page, "4 buttons, 1 repair ✓");
  });

  test("gives the colours names", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Colours with names");
    await looksLike(page, "tokens", "empty");
    await seesBriefly(labels(page), "#2563eb in 3 places");
    await seesBriefly(labels(page), "I’ll call it brand");
    await looksLike(page, "tokens", "blue");
    await shows(page, "text on it: on-brand");
    await shows(page, "button asks for brand ✓");
    await shows(page, "same names here ✓");
  });

  test("looks into a page with the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Small parts make big parts");
    await seesBriefly(labels(page), "looks like one page");
    await seesBriefly(labels(page), "one card");
    await seesBriefly(labels(page), "with a label");
    await shows(page, "and two buttons");
    await shows(page, "they all live here");

    // The lens stays, and the learner can push it around without leaving the step.
    await expect(lens(page)).toBeVisible();
    const before = (await lens(page).boundingBox())!;
    await lens(page).focus();
    await page.keyboard.press("ArrowLeft");
    await expect.poll(async () => (await lens(page).boundingBox())!.x).toBeLessThan(before.x);
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Small parts make big parts");
  });

  test("finds the label in the sample book", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The sample book");
    await looksLike(page, "website", "plain");
    await seesBriefly(labels(page), "is there a label yet?");
    await seesBriefly(labels(page), "page 2: the label");
    await looksLike(page, "samples", "label");
    await shows(page, "use it for what’s new");
    await shows(page, "same parts as the apps ✓");
    await shows(page, "found it ✓");
    await looksLike(page, "website", "blue");
  });

  test("brings a parcel into two apps", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: How it gets into an app");
    await seesBriefly(labels(page), "^1.0.0, please");
    await shows(page, "packed up: 1.0.0");
    await shows(page, "1.0.0 never changes");
    await shows(page, "noted down: 1.0.0 ✓");
    await shows(page, "only button and label ✓");
  });

  test("brings one change into every app, one after the other", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: One change, every app");
    await shows(page, "orange, please!");
    await shows(page, "brand is orange now");
    await shows(page, "every part has it ✓");
    await shows(page, "new version: 1.1.0");
    await looksLike(page, "website", "orange");
    await expect(part(page, "app")).not.toHaveAttribute("data-look", "orange");
    await seesBriefly(labels(page), "still on 1.0.0");
    await shows(page, "updated, too ✓");
    await looksLike(page, "app", "orange");
  });

  test("puts a new part into the box", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Something’s missing");
    await looksLike(page, "website", "orange");
    await seesBriefly(labels(page), "no clock in the box!");
    await seesBriefly(labels(page), "we need one, too!");
    await shows(page, "made with our tokens ✓");
    await shows(page, "checked, and in ✓");
    await looksLike(page, "library", "clock");
    await shows(page, "page 4: the clock");
    await shows(page, "new version: 1.2.0");
    await shows(page, "got the clock ✓");
    await looksLike(page, "app", "clock");
  });

  test("replaces 20 switches with small parts", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A button with 20 switches");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: One more switch");
    await seesBriefly(labels(page), "20 switches now");
    await looksLike(page, "library", "switches");
    await shows(page, "with a fish, please");
    await shows(page, "and one without text");
    await shows(page, "which ones work?");
    await shows(page, "1,048,576 buttons ✗");
    await timeline(page).getByRole("button", { name: "Step 2: Small parts instead" }).click();
    await seesBriefly(labels(page), "3 looks, no more");
    await looksLike(page, "library", "variants");
    await shows(page, "put in what you like ✓");
    await shows(page, "a fish and Feed ✓");
    await shows(page, "just Map, quiet look ✓");
    await shows(page, "3 looks on one page ✓");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 4: Small parts make big parts");
  });

  test("goes from two boxes back to one", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Two boxes at once");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Two versions on one page");
    await seesBriefly(labels(page), "2.0.0 for the page");
    await seesBriefly(labels(page), "the map still needs 1.x");
    await shows(page, "new version: 2.0.0");
    await looksLike(page, "website", "mixed");
    await shows(page, "two boxes, two looks ✗");
    await shows(page, "I’m staying on 1.0.0");
    await timeline(page).getByRole("button", { name: "Step 2: Back to one box" }).click();
    await seesBriefly(labels(page), "1.x: please move on");
    await seesBriefly(labels(page), "new map, wants 2.x ✓");
    await shows(page, "here’s how to change ✓");
    await looksLike(page, "website", "v2");
    await shows(page, "one box again ✓");
    await shows(page, "our turn next week");
  });

  test("explains the Component library as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Small parts make big parts");
    await part(page, "library").click();
    await expect(explanation(page)).toContainText("The box of stamps.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("take their colours from the tokens");
  });

  test("works without 3D graphics", async ({ page }) => {
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await openModule(page);
    await openStep(page, "Step 3: Colours with names");
    await shows(page, "same names here ✓");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 4:/ })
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
