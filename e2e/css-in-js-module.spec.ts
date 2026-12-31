import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The CSS-in-JS module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/css-in-js");
  await expect(page.getByRole("heading", { level: 1, name: "CSS-in-JS" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("CSS-in-JS module", () => {
  // Many badges here are replaced after about 2 s, so 2× would make them easy to miss.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Styles that know the data");
    await expect(timeline(page)).toContainText("What it costs");
    await expect(timeline(page)).toContainText("In a big project");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of [
      "styled-components",
      "Emotion",
      "vanilla-extract",
      "zero-runtime",
      "StyleX",
    ]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^CSS-in-JS/ }).first()).toBeVisible();
    }
  });

  test("sews a blue rule for the button", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: The button and its clothes");
    await seesBriefly(labels(page), "a button, please");
    await seesBriefly(labels(page), "and it should be blue");
    await shows(page, "I’ll sew that for you");
    await shows(page, "one rule: k7 is blue");
    await shows(page, "blue and round ✓");
    await shows(page, "all in one place ✓");
    await looksLike(page, "code", "blue");
    await looksLike(page, "tailor", "blue");
    await looksLike(page, "styles", "blue");
    await looksLike(page, "page", "blue");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("So names can’t clash.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "ඔක්කොම එක තැනක ✓");
  });

  test("turns the button orange when few tickets are left", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Three tickets left");
    await seesBriefly(labels(page), "50 left, no hurry");
    await shows(page, "under 5? then orange");
    await shows(page, "only 3 left!");
    await shows(page, "orange? one more dress");
    await shows(page, "now there are two rules");
    await shows(page, "orange, hurry up! ✓");
    await looksLike(page, "code", "few");
    await looksLike(page, "data", "left-3");
    await looksLike(page, "tailor", "both");
    await looksLike(page, "styles", "both");
    await looksLike(page, "page", "orange");
  });

  test("makes nothing twice, and shows the name through the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Same order, same clothes");
    await seesBriefly(labels(page), "50 new tickets");
    await seesBriefly(labels(page), "blue? I’ve got that");
    await seesBriefly(labels(page), "blue again ✓");
    await shows(page, "and now 40");
    await shows(page, "still blue? k7, as ever");
    await shows(page, "my button is k7");
    await expect(lens(page)).toHaveCount(1);
    await shows(page, "still just two rules ✓");
    await expect(lens(page)).toHaveCount(0);
    await looksLike(page, "data", "left-40");
    await looksLike(page, "page", "blue-40");
  });

  test("keeps the visitor waiting until the first rule is sewn", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Sewing while the guest waits");
    await seesBriefly(labels(page), "hello? anybody here?");
    await shows(page, "I’m still on my way");
    await seesBriefly(labels(page), "and I bring 11 KB");
    await shows(page, "now I can start sewing");
    await shows(page, "here’s the first rule");
    await shows(page, "there you are! ✓");
    await looksLike(page, "tailor", "blue");
    await looksLike(page, "styles", "blue");
    await looksLike(page, "page", "blue");
  });

  test("sends the styles along with the page", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: Dressed for the first visit");
    await shows(page, "I’ll sew it beforehand");
    await shows(page, "I came with the page");
    await shows(page, "dressed from the start ✓");
    await shows(page, "sorry, I’m late");
    await shows(page, "k7? it’s already here ✓");
    await looksLike(page, "server", "bag");
    await looksLike(page, "styles", "blue");
    await looksLike(page, "page", "blue");
    await looksLike(page, "tailor", "blue");
  });

  test("fills the page with rules, until there’s a belt", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: A new dress for every number");
    await seesBriefly(labels(page), "a bar for what’s left");
    await seesBriefly(labels(page), "and now 40");
    await seesBriefly(labels(page), "new width? new dress");
    await seesBriefly(labels(page), "30, by the way");
    await seesBriefly(labels(page), "and another one?!");
    await seesBriefly(labels(page), "a rule for each number?!");
    await shows(page, "one dress, with a belt");
    await shows(page, "a belt? much better");
    await shows(page, "one rule is enough ✓");
    await shows(page, "40 again");
    await shows(page, "only the belt moves ✓");
    await looksLike(page, "data", "left-40");
    await looksLike(page, "tailor", "belt");
    await looksLike(page, "styles", "belt");
    await looksLike(page, "page", "bar-40");
    await looksLike(page, "code", "belt");
  });

  test("sews known looks the night before, but no unknown width", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Sewn the night before");
    await seesBriefly(labels(page), "only these two looks");
    await seesBriefly(labels(page), "I sew the night before");
    await shows(page, "a normal CSS file");
    await shows(page, "no sewing today ✓");
    await seesBriefly(labels(page), "and the bar?");
    await seesBriefly(labels(page), "how wide? I can’t know");
    await shows(page, "then with a belt!");
    await shows(page, "a belt? I can do that ✓");
    await looksLike(page, "code", "belt");
    await looksLike(page, "night", "belt");
    await looksLike(page, "styles", "belt");
    await looksLike(page, "page", "bar-50");
  });

  test("moves the button over, and leaves the bar", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Which one fits?");
    await seesBriefly(labels(page), "two tailors: which one?");
    await seesBriefly(labels(page), "surprises? ask me");
    await shows(page, "known looks? ask me");
    await shows(page, "I don’t know any theme");
    await shows(page, "then the button moves");
    await shows(page, "old and new together");
    await shows(page, "looks the same ✓");
    await shows(page, "the bar stays with me");
    await looksLike(page, "night", "both");
    await looksLike(page, "tailor", "only-belt");
    await looksLike(page, "styles", "mixed");
  });

  test("shows the page undressed, and then packs the bag", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Undressed for a moment");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: The forgotten clothes");
    await shows(page, "here’s the page, quick!");
    await seesBriefly(labels(page), "brr, I’m not dressed!");
    await shows(page, "coming, coming!");
    await shows(page, "quick, the blue one!");
    await shows(page, "everybody saw that! ✗");
    await looksLike(page, "server", "html");
    await looksLike(page, "page", "blue");
    await looksLike(page, "tailor", "blue");
    await looksLike(page, "styles", "blue");
    await timeline(page).getByRole("button", { name: "Step 2: Everything in one bag" }).click();
    await seesBriefly(labels(page), "I forgot the styles");
    await shows(page, "styles: into the bag!");
    await shows(page, "I came with the page");
    await shows(page, "dressed from the start ✓");
    await shows(page, "then I can take my time");
    await looksLike(page, "server", "bag");
    await looksLike(page, "styles", "blue");
    await looksLike(page, "page", "blue");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 5: Dressed for the first visit");
  });

  test("loses the typed name, and keeps it when the field is made once", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Where did my name go?");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: A new field every time");
    await shows(page, "I make the field in here");
    await seesBriefly(labels(page), "T… o… m…");
    await shows(page, "another new field?!");
    await shows(page, "where’s my name? ✗");
    await looksLike(page, "page", "field");
    await looksLike(page, "tailor", "fields");
    await looksLike(page, "styles", "fields");
    await timeline(page).getByRole("button", { name: "Step 2: Make it only once" }).click();
    await shows(page, "field first, then page");
    await shows(page, "one field will do");
    await seesBriefly(labels(page), "T… o… m…");
    await shows(page, "Tom is still there ✓");
    await looksLike(page, "code", "outside");
    await looksLike(page, "tailor", "field");
    await looksLike(page, "styles", "field");
    await looksLike(page, "page", "typed");
  });

  test("explains the Style library as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Three tickets left");
    await part(page, "tailor").click();
    await expect(explanation(page)).toContainText(
      "The tailor who comes to your house and sews while you wait.",
    );

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText(
      "If it has seen the same text before, it takes the name it already has.",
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
