import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Tailwind CSS module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/tailwind-css");
  await expect(page.getByRole("heading", { level: 1, name: "Tailwind CSS" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("Tailwind CSS module", () => {
  // Many badges here are replaced after about 2 s, so 2× would make them easy to miss.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Ready-made stickers");
    await expect(timeline(page)).toContainText("Stickers that wait");
    await expect(timeline(page)).toContainText("Living with it");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of [
      "utility classes",
      "utility-first",
      "tailwind-merge",
      "Preflight",
      "arbitrary values",
    ]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Tailwind CSS/ }).first()).toBeVisible();
    }
  });

  test("dresses the button, and shows its names through the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Blue, round, roomy");
    await seesBriefly(labels(page), "I look so grey");
    await seesBriefly(labels(page), "blue, round and roomy");
    await shows(page, "I’ve got all three");
    await shows(page, "three very small rules");
    await seesBriefly(labels(page), "blue, round and roomy ✓");
    await shows(page, "just three names");
    await expect(lens(page)).toHaveCount(1);
    await shows(page, "no name to invent ✓");
    await expect(lens(page)).toHaveCount(0);
    await looksLike(page, "code", "three");
    await looksLike(page, "printer", "three");
    await looksLike(page, "sheet", "three");
    await looksLike(page, "page", "blue");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Classes like that are called utility classes");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "අලුත් නමක් ඕන නෑ ✓");
  });

  test("prints one more rule for one more look", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Only what’s used gets printed");
    await seesBriefly(labels(page), "ten buttons now");
    await seesBriefly(labels(page), "they’re printed already");
    await seesBriefly(labels(page), "still just three ✓");
    await shows(page, "and one in orange");
    await seesBriefly(labels(page), "orange? one more, then");
    await shows(page, "now there are four");
    await shows(page, "everything’s there ✓");
    await shows(page, "the rest stays in here ✓");
    await looksLike(page, "code", "and-orange");
    await looksLike(page, "printer", "four");
    await looksLike(page, "sheet", "four");
    await looksLike(page, "page", "list-orange");
  });

  test("prints the zoo’s colour once the theme knows it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Sizes from a list");
    await seesBriefly(labels(page), "I know colours and steps");
    await seesBriefly(labels(page), "px-4 means four steps");
    await shows(page, "and the zoo’s orange?");
    await seesBriefly(labels(page), "brand? not on the list");
    await seesBriefly(labels(page), "brand is this orange");
    await shows(page, "now I can print it");
    await shows(page, "our very own colour ✓");
    await shows(page, "change it once, in here");
    await looksLike(page, "code", "brand");
    await looksLike(page, "theme", "brand");
    await looksLike(page, "printer", "three");
    await looksLike(page, "sheet", "brand");
    await looksLike(page, "page", "brand");
  });

  test("waits for the mouse, and for the dark", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Only under the mouse");
    await seesBriefly(labels(page), "blue under the mouse");
    await shows(page, "a sticker that waits");
    await seesBriefly(labels(page), "only if a mouse is there");
    await seesBriefly(labels(page), "nobody here yet");
    await seesBriefly(labels(page), "a mouse! now I’m blue ✓");
    await shows(page, "and black at night");
    await shows(page, "only when it’s dark");
    await shows(page, "good night ✓");
    await looksLike(page, "code", "dark");
    await looksLike(page, "printer", "five");
    await looksLike(page, "sheet", "dark");
    await looksLike(page, "page", "night");
  });

  test("changes the big screen, and leaves the phone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Small screen, big screen");
    await seesBriefly(labels(page), "as wide as I am ✓");
    await seesBriefly(labels(page), "far too wide for me!");
    await shows(page, "from 768 pixels: small");
    await shows(page, "md: from there on");
    await shows(page, "this one asks for space");
    await shows(page, "much better ✓");
    await shows(page, "I stay as I am ✓");
    await looksLike(page, "code", "from");
    await looksLike(page, "printer", "five");
    await looksLike(page, "sheet", "from");
    await looksLike(page, "page", "brand");
    await looksLike(page, "phone", "full");
  });

  test("keeps the list in one part, and changes ten buttons at once", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: The same list ten times");
    await seesBriefly(labels(page), "the same list, ten times");
    await seesBriefly(labels(page), "I’ll keep it for you");
    await shows(page, "now I just say Button");
    await shows(page, "orange from now on");
    await shows(page, "brand? no problem");
    await shows(page, "all ten at once ✓");
    await looksLike(page, "code", "uses");
    await looksLike(page, "part", "brand");
    await looksLike(page, "printer", "three");
    await looksLike(page, "sheet", "brand");
    await looksLike(page, "page", "list-brand");
  });

  test("stays orange whatever the order, until one is left out", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Two stickers on one spot");
    await seesBriefly(labels(page), "blue goes on last");
    await seesBriefly(labels(page), "I’m still orange?!");
    await seesBriefly(labels(page), "and the other way round?");
    await seesBriefly(labels(page), "orange again!");
    await seesBriefly(labels(page), "orange comes last in me");
    await shows(page, "blue goes on last");
    await shows(page, "only the last one stays");
    await shows(page, "no more orange in here");
    await shows(page, "now I’m blue ✓");
    await looksLike(page, "code", "blue-last");
    await looksLike(page, "part", "tidy");
    await looksLike(page, "printer", "three");
    await looksLike(page, "sheet", "three");
    await looksLike(page, "page", "blue");
  });

  test("loses against an old rule, until that one is gone", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Does it fit you?");
    await shows(page, "long, but all in here");
    await shows(page, "one list for everybody");
    await shows(page, "parts keep it tidy");
    await shows(page, "you have to learn names");
    await seesBriefly(labels(page), "old and new together");
    await seesBriefly(labels(page), "but the old rule wins!");
    await shows(page, "the old rule is gone ✓");
    await shows(page, "blue at last ✓");
    await looksLike(page, "sheet", "three");
    await looksLike(page, "page", "blue");
  });

  test("prints nothing for a name in pieces, and does for whole names", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The sticker nobody printed");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Put together from pieces");
    await shows(page, "I build the name myself");
    await seesBriefly(labels(page), "not a whole name");
    await shows(page, "nothing new for me");
    await shows(page, "where’s my blue? ✗");
    await shows(page, "nobody asked for blue");
    await looksLike(page, "code", "pieces");
    await looksLike(page, "printer", "none");
    await looksLike(page, "sheet", "bare");
    await looksLike(page, "page", "grey");
    await timeline(page).getByRole("button", { name: "Step 2: Write whole names" }).click();
    await shows(page, "two whole names");
    await shows(page, "those I can read");
    await shows(page, "blue and orange");
    await shows(page, "there’s my blue ✓");
    await looksLike(page, "code", "whole");
    await looksLike(page, "printer", "four");
    await looksLike(page, "sheet", "four");
    await looksLike(page, "page", "blue");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: Only what’s used gets printed");
  });

  test("cuts a colour once, and names it when it comes back", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "No sticker fits");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Cut your own");
    await seesBriefly(labels(page), "purple, for the party");
    await shows(page, "I don’t have that one");
    await shows(page, "then I cut my own");
    await shows(page, "cut to order!");
    await shows(page, "purple, just this once ✓");
    await looksLike(page, "code", "cut");
    await looksLike(page, "printer", "cut");
    await looksLike(page, "sheet", "cut");
    await looksLike(page, "page", "party");
    await timeline(page).getByRole("button", { name: "Step 2: Three purples" }).click();
    await seesBriefly(labels(page), "three kinds of purple?!");
    await shows(page, "typed again each time");
    await shows(page, "I call it party");
    await shows(page, "one will do");
    await shows(page, "one purple for all ✓");
    await looksLike(page, "code", "party");
    await looksLike(page, "theme", "party");
    await looksLike(page, "printer", "three");
    await looksLike(page, "sheet", "party");
    await looksLike(page, "page", "list-party");
  });

  test("explains Tailwind CSS as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Only what’s used gets printed");
    await part(page, "printer").click();
    await expect(explanation(page)).toContainText("The printer with the huge sticker book.");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText(
      "Names that it doesn’t know are simply left out, without a message.",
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
