import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The CSS Architecture module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/css-architecture");
  await expect(page.getByRole("heading", { level: 1, name: "CSS Architecture" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("CSS Architecture module", () => {
  // Many badges here are replaced after about 2 s, so 2× would make them easy to miss.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Who wins?");
    await expect(timeline(page)).toContainText("Rules that don’t fight");
    await expect(timeline(page)).toContainText("In a big project");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["BEM", "ITCSS", "cascade layers", "@layer", "specificity", "!important"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^CSS Architecture/ }).first()).toBeVisible();
    }
  });

  test("changes one word, and paints two pages", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: A small change, a big surprise");
    // Blue, as it always is unless a step changes it.
    await looksLike(page, "lions", "resting");
    await seesBriefly(labels(page), "orange, then!");
    await shows(page, "all buttons? all of them");
    await looksLike(page, "penguins", "orange");
    await shows(page, "pretty! ✓");
    await shows(page, "why me, too?!");
    await looksLike(page, "lions", "orange");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("With 10 rules, there are 45 pairs");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "ඇයි මාවත්?!");
  });

  test("lets the more exact rule win, and then the last one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The more exact note wins");
    await seesBriefly(labels(page), "two notes fit");
    await seesBriefly(labels(page), "the more exact one wins");
    await seesBriefly(labels(page), "orange ✓");
    await shows(page, "still blue ✓");
    await shows(page, "no, teal!");
    await shows(page, "equal? the last one!");
    await shows(page, "teal? well, all right");
    await looksLike(page, "penguins", "teal");
    await looksLike(page, "lions", "resting");
  });

  test("gets louder and louder, and solves nothing", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Shouting");
    await seesBriefly(labels(page), "just make it orange");
    await seesBriefly(labels(page), "that’s not exact enough");
    await shows(page, "ORANGE!!!");
    await seesBriefly(labels(page), "shouting wins");
    await looksLike(page, "penguins", "orange");
    await shows(page, "TEAL!!!");
    await shows(page, "both shout? exact wins");
    await shows(page, "it’s so loud in here");
    await looksLike(page, "penguins", "teal");
    await looksLike(page, "browser", "both-loud");
  });

  test("shows the names of the pieces through the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Names that belong together");
    await seesBriefly(labels(page), "every piece has a name");
    await expect(lens(page)).toHaveCount(1);
    await shows(page, "all equally exact");
    await expect(lens(page)).toHaveCount(0);
    await shows(page, "sale: orange ✓");
    await looksLike(page, "penguins", "orange");
    await shows(page, "no sale: blue ✓");
    await looksLike(page, "lions", "blue");
  });

  test("asks for the box first, and only then how exact", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Boxes with an order");
    await seesBriefly(labels(page), "base is more exact");
    await seesBriefly(labels(page), "where’s my orange?");
    await shows(page, "box 1, at the bottom");
    await shows(page, "box 3");
    await shows(page, "box 4, on top");
    await looksLike(page, "helpers", "boxed");
    await seesBriefly(labels(page), "first: which box?");
    await shows(page, "only then: how exact?");
    await shows(page, "orange again ✓");
    await looksLike(page, "penguins", "orange");
  });

  test("finds a box for every kind of rule", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What goes in which box?");
    await shows(page, "text, links, headings");
    await shows(page, "what others made");
    await shows(page, "buttons, cards, menus");
    await shows(page, "one little job each");
    await shows(page, "nobody has to shout");
    await shows(page, "wide, only here ✓");
    await looksLike(page, "penguins", "wide");
  });

  test("keeps the rules of two teams apart with a fence", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Rules that stay at home");
    await looksLike(page, "parts", "clash");
    await seesBriefly(labels(page), "header? the last one!");
    await seesBriefly(labels(page), "orange, as I like it");
    await seesBriefly(labels(page), "that’s not my header!");
    await looksLike(page, "penguins", "clash");
    await shows(page, "a fence around each");
    await looksLike(page, "parts", "fenced");
    await shows(page, "whose header? I see!");
    await shows(page, "blue again ✓");
    await looksLike(page, "penguins", "fenced");
    await shows(page, "still orange ✓");
  });

  test("puts the old page in a box of its own, and hushes it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Tidying up an old page");
    await seesBriefly(labels(page), "I’m from 2015");
    await seesBriefly(labels(page), "old notes? box 0!");
    await seesBriefly(labels(page), "same as ever ✓");
    await shows(page, "a new button for you");
    await seesBriefly(labels(page), "an old note shouts!");
    await seesBriefly(labels(page), "hush! no shouting");
    await shows(page, "box 3 beats box 0");
    await shows(page, "my first new button ✓");
    await looksLike(page, "lions", "renewed");
    await shows(page, "72 fewer already ✓");
    await looksLike(page, "base", "old-fewer");
  });

  test("gives the library a box, so that the zoo wins again", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The library wins");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The grey button");
    await seesBriefly(labels(page), "here’s your calendar!");
    await shows(page, "its button? orange");
    await shows(page, "no box? that wins!");
    await looksLike(page, "penguins", "calendar");
    await shows(page, "why is it grey?");
    await shows(page, "not in a box ✗");
    await timeline(page).getByRole("button", { name: "Step 2: A box for the library" }).click();
    await shows(page, "me? into box 2");
    await looksLike(page, "library", "boxed");
    await shows(page, "box 3 beats box 2");
    await shows(page, "now it fits in ✓");
    await looksLike(page, "penguins", "calendar-orange");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Boxes with an order");
  });

  test("fixes the order before the files arrive", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "In another order");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Who came first?");
    await seesBriefly(labels(page), "I’m here first");
    await seesBriefly(labels(page), "and I’m second");
    await seesBriefly(labels(page), "later means stronger");
    await shows(page, "orange ✓");
    await shows(page, "this time, I’m first");
    await shows(page, "then I’m second");
    await shows(page, "so parts are on top");
    await looksLike(page, "browser", "reversed");
    await shows(page, "but I should be orange");
    await looksLike(page, "lions", "blue");
    await timeline(page).getByRole("button", { name: "Step 2: The order comes first" }).click();
    await seesBriefly(labels(page), "tell me the order first");
    await seesBriefly(labels(page), "helpers are 4. noted!");
    await shows(page, "I’m first again");
    await shows(page, "helpers? still 4 ✓");
    await looksLike(page, "browser", "in-order");
    await looksLike(page, "lions", "orange");
  });

  test("explains the Browser as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The more exact note wins");
    await part(page, "browser").click();
    await expect(explanation(page)).toContainText(
      "They read all the notes, and decide which one counts.",
    );

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It compares !important first, then the layer");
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
