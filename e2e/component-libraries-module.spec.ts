import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Component Libraries module end to end, in the built app. Every step and scenario step is
 * also opened by modules.spec.ts, and design-system-architecture-module.spec.ts covers what is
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
  await gotoReady(page, "/learn/component-libraries");
  await expect(page.getByRole("heading", { level: 1, name: "Component Libraries" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("Component Libraries module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("More than it looks");
    await expect(timeline(page)).toContainText("Where do parts come from?");
    await expect(timeline(page)).toContainText("Ready for real apps");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["shadcn/ui", "Base UI", "Radix", "MUI", "component API"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Component Libraries/ }).first()).toBeVisible();
    }
  });

  test("shows that a home-made picker leaves people out", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: It looks so easy");
    await looksLike(page, "website", "own");
    await looksLike(page, "look", "empty");
    await seesBriefly(labels(page), "done in 10 minutes!");
    await seesBriefly(labels(page), "works for me ✓");
    await looksLike(page, "visitors", "keys");
    await seesBriefly(labels(page), "it skips me!");
    await looksLike(page, "visitors", "ears");
    await shows(page, "is that a button?");
    await shows(page, "not so easy");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It only looked like a picker.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "එච්චර ලේසි නැහැ");
  });

  test("finds three things in one part with the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: What’s inside one part");
    await looksLike(page, "behaviour", "empty");
    await seesBriefly(labels(page), "looks like one thing");
    await shows(page, "three things in it!");
    await shows(page, "colours and corners");
    await shows(page, "opens, picks, closes");
    await shows(page, "says what it is");
    await looksLike(page, "words", "name");
    await expect(lens(page)).toBeVisible();
  });

  test("works with a mouse, with keys and with a screen reader", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Everybody can use it");
    await seesBriefly(labels(page), "click!");
    await looksLike(page, "behaviour", "first");
    await seesBriefly(labels(page), "arrow keys, please");
    await looksLike(page, "behaviour", "third");
    await seesBriefly(labels(page), "Penguin, 3 of 3");
    await seesBriefly(labels(page), "now I know, too ✓");
    await shows(page, "Enter!");
    await shows(page, "picked and closed ✓");
    await looksLike(page, "behaviour", "closed");
    await looksLike(page, "look", "picked");
    await looksLike(page, "website", "picked");
  });

  test("shows three kinds of library", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: With clothes, without, or a pattern");
    await seesBriefly(labels(page), "with clothes on");
    await seesBriefly(labels(page), "looks like everybody’s");
    await looksLike(page, "shelf", "bare");
    await seesBriefly(labels(page), "without clothes");
    await shows(page, "you make the look");
    await shows(page, "a pattern to copy");
    await looksLike(page, "shelf", "pattern");
    await shows(page, "it’s your code now");
  });

  test("puts the zoo’s look on a part and wraps it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Your own clothes on it");
    await looksLike(page, "look", "plain");
    await seesBriefly(labels(page), "no colours yet");
    await shows(page, "blue, from our tokens ✓");
    await looksLike(page, "look", "blue");
    await shows(page, "I didn’t change ✓");
    await seesBriefly(labels(page), "our AnimalPicker");
    await shows(page, "12 pages, 1 door ✓");
    await looksLike(page, "website", "blue");
  });

  test("lets the page and the picker talk", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What you can tell it from outside");
    await seesBriefly(labels(page), "here are 3 animals");
    await seesBriefly(labels(page), "start with the lion");
    await seesBriefly(labels(page), "lion it is ✓");
    await shows(page, "they picked the penguin");
    await shows(page, "then here are penguins ✓");
    await looksLike(page, "website", "picked");
  });

  test("finds with keys what a machine misses", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Test it before it goes out");
    await looksLike(page, "website", "own");
    await seesBriefly(labels(page), "a machine looks at it");
    await looksLike(page, "tests", "machine");
    await seesBriefly(labels(page), "0 problems found");
    await looksLike(page, "tests", "failing");
    await seesBriefly(labels(page), "but Tab skips it!");
    await shows(page, "keys, words, look ✓");
    await looksLike(page, "tests", "done");
    await shows(page, "ready for everybody ✓");
    await looksLike(page, "website", "blue");
  });

  test("packs a parcel with one front door", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: What’s in the parcel");
    await looksLike(page, "shelf", "parcel");
    await seesBriefly(labels(page), "code, types, styles");
    await seesBriefly(labels(page), "the rest stays here");
    await seesBriefly(labels(page), "just the picker, please");
    await shows(page, "one front door ✓");
    await shows(page, "the inside is locked");
    await shows(page, "I can still change ✓");
  });

  test("pulls at the inside, and then asks for a piece by its name", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Pulling at the inside");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A quick trick");
    await seesBriefly(labels(page), "orange for the party!");
    await looksLike(page, "website", "orange");
    await seesBriefly(labels(page), "the first thing in it ✓");
    await shows(page, "small repair: 1.0.1");
    await shows(page, "a picture comes first");
    await looksLike(page, "website", "mixed");
    await shows(page, "it’s blue again ✗");
    await timeline(page).getByRole("button", { name: "Step 2: Ask at the door" }).click();
    await shows(page, "a name for each piece");
    await looksLike(page, "website", "named");
    await seesBriefly(labels(page), "the field in orange ✓");
    await shows(page, "new inside: 1.0.2");
    await shows(page, "still orange ✓");
    await expect(part(page, "website")).toHaveAttribute("data-look", "named");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName(
      "Step 6: What you can tell it from outside",
    );
  });

  test("swaps an old library behind one door", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Nobody looks after it any more");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Dust on the box");
    await looksLike(page, "shelf", "dusty");
    await shows(page, "last repair: 3 years ago");
    await shows(page, "I don’t know that one");
    await shows(page, "it’s on 12 pages ✗");
    await timeline(page).getByRole("button", { name: "Step 2: One door to change" }).click();
    await looksLike(page, "tests", "empty");
    await seesBriefly(labels(page), "we ask for AnimalPicker");
    await looksLike(page, "shelf", "bare");
    await seesBriefly(labels(page), "a new one, please");
    await shows(page, "new body, same jobs ✓");
    await shows(page, "same tests, all fine ✓");
    await looksLike(page, "tests", "done");
    await shows(page, "12 pages, 1 change ✓");
  });

  test("explains The behaviour as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Everybody can use it");
    await part(page, "behaviour").click();
    await expect(explanation(page)).toContainText("The puppet’s body");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("the best reason for a library");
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
