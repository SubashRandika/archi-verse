import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Design Tokens module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts, and design-system-architecture-module.spec.ts covers what is
 * special about a 2D board; this covers what is specific to this module.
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
  await gotoReady(page, "/learn/design-tokens");
  await expect(page.getByRole("heading", { level: 1, name: "Design Tokens" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("Design Tokens module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Names that point");
    await expect(timeline(page)).toContainText("Good names, and more than colours");
    await expect(timeline(page)).toContainText("From the file to the screens");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["tokens", "Style Dictionary", "semantic tokens", "aliases", "DTCG"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Design Tokens/ }).first()).toBeVisible();
    }
  });

  test("turns the water orange with “replace all”", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Two blues that look the same");
    await looksLike(page, "names", "empty");
    await seesBriefly(labels(page), "both are #2563eb");
    await shows(page, "orange buttons, please!");
    await seesBriefly(labels(page), "replace all!");
    await seesBriefly(labels(page), "orange water?!");
    await looksLike(page, "website", "flood");
    await shows(page, "which blue was which?");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Same value, different meaning.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "කොයි නිල් එක මොකටද?");
  });

  test("follows a name to its value, and turns one arrow", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Follow the trail");
    await looksLike(page, "notes", "empty");
    await seesBriefly(labels(page), "names, no numbers!");
    await seesBriefly(labels(page), "brand? take blue-600");
    await shows(page, "#2563eb, here you are");
    await seesBriefly(labels(page), "water: also blue-600");
    await shows(page, "brand → orange-400");
    await looksLike(page, "names", "orange");
    await shows(page, "the water stays blue ✓");
    await looksLike(page, "website", "orange");
    await expect(lens(page)).toHaveCount(0);
  });

  test("changes one part with a note of its own", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: A note for each part");
    await seesBriefly(labels(page), "button-bg asks brand");
    await seesBriefly(labels(page), "brand is blue");
    await shows(page, "I’ll ask for extra now");
    await looksLike(page, "notes", "extra");
    await shows(page, "just the button ✓");
    await looksLike(page, "website", "button");
    await shows(page, "no note? then ask me");
    // The lens stays, so the learner can push it around.
    await expect(lens(page)).toBeVisible();
  });

  test("swaps bad names for good ones", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: What’s a good name?");
    await looksLike(page, "names", "bad-names");
    await looksLike(page, "website", "button");
    await seesBriefly(labels(page), "blue is orange now?!");
    await seesBriefly(labels(page), "kai-new? what for?");
    await shows(page, "brand, extra, water ✓");
    await looksLike(page, "names", "blue");
    await seesBriefly(labels(page), "which part, what, when");
    await looksLike(page, "notes", "name-parts");
    await shows(page, "button-bg-hover");
    await shows(page, "darker under the mouse ✓");
    await looksLike(page, "website", "hover");
  });

  test("brings order into the sizes", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Spacing, corners and letters");
    await looksLike(page, "website", "messy");
    await seesBriefly(labels(page), "13 here, 17 there");
    await shows(page, "8, 16, 24: that’s all");
    await looksLike(page, "raw", "sizes");
    await seesBriefly(labels(page), "gap is space-4");
    await shows(page, "title: font and size");
    await looksLike(page, "names", "sizes");
    await shows(page, "now it all fits ✓");
    await looksLike(page, "website", "blue");
  });

  test("stops at a wrong value in the file", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What’s in the file");
    await seesBriefly(labels(page), "what it is, its value");
    await looksLike(page, "raw", "file");
    await seesBriefly(labels(page), "{ } means: look there");
    await shows(page, "my job: main colour");
    await shows(page, "same with me ✓");
    await looksLike(page, "notes", "file");
    await seesBriefly(labels(page), "is big a colour?");
    await seesBriefly(labels(page), "big isn’t a colour ✗");
    await shows(page, "now it fits ✓");
    await looksLike(page, "translator", "ready");
    await looksLike(page, "raw", "file");
  });

  test("translates one file for the website and the app", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: One file, two languages");
    await seesBriefly(labels(page), "one file in");
    await seesBriefly(labels(page), "brand, blue-600, done");
    await seesBriefly(labels(page), "16px, thank you ✓");
    await seesBriefly(labels(page), "16dp for me ✓");
    await shows(page, "brand is orange now");
    await shows(page, "once more, please");
    await looksLike(page, "website", "orange");
    await shows(page, "me too, next update ✓");
    await looksLike(page, "app", "orange");
  });

  test("renames a token without breaking the button", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: A name is a promise");
    await looksLike(page, "notes", "extra");
    await seesBriefly(labels(page), "extra is action now");
    await seesBriefly(labels(page), "extra? nobody’s there");
    await looksLike(page, "website", "lost");
    await seesBriefly(labels(page), "where’s my colour? ✗");
    await seesBriefly(labels(page), "extra → action");
    await looksLike(page, "names", "both-names");
    await shows(page, "I’m back ✓");
    await looksLike(page, "website", "button");
    await shows(page, "extra leaves in 3.0");
    await shows(page, "I ask for action now ✓");
    await looksLike(page, "notes", "action");
  });

  test("gives everything a note, and then takes most of them away", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A note for everything");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Thirty notes for one button");
    await seesBriefly(labels(page), "one for everything!");
    await looksLike(page, "notes", "many");
    await shows(page, "30 for one button");
    await seesBriefly(labels(page), "which one do I take?");
    await shows(page, "#2563eb, and done ✗");
    await timeline(page).getByRole("button", { name: "Step 2: Only where it’s different" }).click();
    await seesBriefly(labels(page), "who needs this one?");
    await seesBriefly(labels(page), "same as the list? out!");
    await shows(page, "just ask me");
    await shows(page, "1 note left ✓");
    await looksLike(page, "notes", "extra");
    await shows(page, "found it ✓");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: A note for each part");
  });

  test("goes round in circles until a check stops it", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Going round in circles");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Round and round");
    await seesBriefly(labels(page), "just two arrows");
    await shows(page, "brand? extra? brand?");
    await looksLike(page, "names", "circle");
    await seesBriefly(labels(page), "no colour at all ✗");
    await looksLike(page, "website", "bare");
    await shows(page, "and no message");
    await timeline(page).getByRole("button", { name: "Step 2: A check at the door" }).click();
    await looksLike(page, "names", "circle");
    await seesBriefly(labels(page), "I follow every arrow");
    await seesBriefly(labels(page), "brand? I was here! ✗");
    await shows(page, "I keep the old one ✓");
    await looksLike(page, "website", "resting");
    await shows(page, "brand → blue-600 ✓");
    await shows(page, "every arrow ends ✓");
    await looksLike(page, "translator", "ready");
  });

  test("explains Purpose names as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: A note for each part");
    await part(page, "names").click();
    await expect(explanation(page)).toContainText("The list on the wall.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("also called semantic or functional tokens");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 3:/ })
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
