import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The CSS Modules module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/css-modules");
  await expect(page.getByRole("heading", { level: 1, name: "CSS Modules" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("CSS Modules module", () => {
  // Many badges here are replaced after about 2 s, so 2× would make them easy to miss.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Names that can’t clash");
    await expect(timeline(page)).toContainText("Everyday use");
    await expect(timeline(page)).toContainText("In a big project");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["module.css", "composes", "scoped CSS", "class names", ":global"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^CSS Modules/ }).first()).toBeVisible();
    }
  });

  test("lets the last title win on both pages", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Two titles, one name");
    await seesBriefly(labels(page), "my title is blue ✓");
    await shows(page, "title? orange, please");
    await shows(page, "title twice? last wins");
    await looksLike(page, "finished", "clash");
    await shows(page, "pretty! ✓");
    await looksLike(page, "lions", "orange");
    await shows(page, "where’s my blue?");
    await looksLike(page, "penguins", "orange");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Both titles were orange, on every page");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "මගේ නිල් එක කෝ?");
  });

  test("gives the same name two numbers", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Everything gets a number");
    await seesBriefly(labels(page), "now I’m a cloakroom");
    await seesBriefly(labels(page), "that’s number 17");
    await shows(page, "and that’s number 42");
    await looksLike(page, "tool", "numbers");
    await shows(page, "17 and 42 don’t fight ✓");
    await looksLike(page, "finished", "numbers");
    await shows(page, "and which one’s mine?");
    await looksLike(page, "penguins", "plain");
  });

  test("hands each page its ticket, and shows it through the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: The ticket");
    await seesBriefly(labels(page), "what’s my title called?");
    await seesBriefly(labels(page), "here’s your ticket: 17");
    await seesBriefly(labels(page), "so that’s title_17");
    await expect(lens(page)).toHaveCount(1);
    await shows(page, "blue again ✓");
    await expect(lens(page)).toHaveCount(0);
    await looksLike(page, "penguins", "blue");
    await shows(page, "42, there you go");
    await shows(page, "and mine’s orange ✓");
    await looksLike(page, "lions", "orange");
  });

  test("puts two numbers on one ticket", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Two numbers on one ticket");
    await shows(page, "one button for all");
    await shows(page, "that one, but in orange");
    await shows(page, "sale? that’s 18 and 90");
    await seesBriefly(labels(page), "one button, two names");
    await shows(page, "round and orange ✓");
    await looksLike(page, "penguins", "sale");
    await shows(page, "round and blue ✓");
    await looksLike(page, "lions", "button");
  });

  test("lets a rule for a tag out, and keeps a name at home", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: What gets no number");
    await seesBriefly(labels(page), "p: make it green");
    await seesBriefly(labels(page), "p? that’s not a name");
    await seesBriefly(labels(page), "then p stays p");
    await shows(page, "nice and green ✓");
    await seesBriefly(labels(page), "why’s my text green?");
    await looksLike(page, "lions", "teal-text");
    await shows(page, "text? number 19!");
    await shows(page, "and text_19 stays home");
    await shows(page, "mine’s black again ✓");
    await looksLike(page, "lions", "orange");
    await looksLike(page, "penguins", "teal-text");
  });

  test("offers a setting for the colour", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Please change it from outside");
    await seesBriefly(labels(page), "an orange one, please?");
    await shows(page, "you may choose my colour");
    await shows(page, "orange, then!");
    await shows(page, "is a colour set? take it");
    await shows(page, "orange, as I like it ✓");
    await looksLike(page, "lions", "party");
    await shows(page, "mine’s still the same ✓");
  });

  test("splits the files, and throws the banner away", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: What the browser gets");
    await seesBriefly(labels(page), "done before you visit");
    await seesBriefly(labels(page), "a file for each page");
    await looksLike(page, "finished", "pages");
    await shows(page, "I only load what’s mine");
    await shows(page, "me, too ✓");
    await seesBriefly(labels(page), "who needs banner_20?");
    await shows(page, "maybe someone does");
    await shows(page, "nobody! out it goes");
    await shows(page, "one less to load ✓");
    await looksLike(page, "finished", "clean");
  });

  test("moves the title over, and then drops the old name", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Moving in, file by file");
    await seesBriefly(labels(page), "I’m the old file");
    await shows(page, "the title moves in here");
    await seesBriefly(labels(page), "orange, but so wide?!");
    await looksLike(page, "lions", "half");
    await seesBriefly(labels(page), "I’m wearing both names");
    await seesBriefly(labels(page), "then the old one goes");
    await shows(page, "now it’s all mine ✓");
    await looksLike(page, "lions", "orange");
    await shows(page, "menu, you’re next");
    await looksLike(page, "shared-css", "old-fewer");
  });

  test("says nothing about a wrong name, until there’s a list", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "A ticket for nothing");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Two letters swapped");
    await seesBriefly(labels(page), "titel, please!");
    await shows(page, "not here. oh well");
    await seesBriefly(labels(page), "my ticket’s empty");
    await shows(page, "no name, no colour ✗");
    await looksLike(page, "penguins", "plain");
    await timeline(page).getByRole("button", { name: "Step 2: A list of all names" }).click();
    await seesBriefly(labels(page), "here’s a list of names");
    await seesBriefly(labels(page), "titel isn’t on the list!");
    await seesBriefly(labels(page), "oh! it’s title");
    await shows(page, "17, there you go");
    await shows(page, "blue ✓");
    await looksLike(page, "penguins", "blue");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: The ticket");
  });

  test("loses the line with a copied number, and keeps it with a sign", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Somebody copied the number");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Seventeen isn’t seventeen");
    await seesBriefly(labels(page), "title_17 gets a line");
    await seesBriefly(labels(page), "a line for the party ✓");
    await shows(page, "I’d like green better");
    await shows(page, "it’s new? then it’s 23");
    await shows(page, "where’s my line?");
    await looksLike(page, "penguins", "teal");
    await shows(page, "17? nobody there ✗");
    await timeline(page).getByRole("button", { name: "Step 2: A name that stays" }).click();
    await seesBriefly(labels(page), "I’ll wear a sign: title");
    await shows(page, "then I’ll go by the sign");
    await shows(page, "blue after all");
    await shows(page, "new again? then it’s 31");
    await shows(page, "the line’s still there ✓");
    await looksLike(page, "penguins", "lined");
  });

  test("explains the Build tool as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Everything gets a number");
    await part(page, "tool").click();
    await expect(explanation(page)).toContainText(
      "It hangs a number on every name, and gives you a ticket.",
    );

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText(
      "The import in your code becomes an object with the short names and the real ones",
    );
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
