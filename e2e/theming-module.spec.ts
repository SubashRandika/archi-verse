import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Theming module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/theming");
  await expect(page.getByRole("heading", { level: 1, name: "Theming" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("Theming module", () => {
  // Many badges here are replaced after about 2 s, so 2× would make them easy to miss.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Same names, second list");
    await expect(timeline(page)).toContainText("Who decides?");
    await expect(timeline(page)).toContainText("More than day and night");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["dark mode", "light mode", "dark theme", "color-scheme", "white label"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Theming/ }).first()).toBeVisible();
    }
  });

  test("turns all the colours around, and the penguin into a ghost", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Too bright at night");
    await looksLike(page, "night", "empty");
    await shows(page, "it’s night here");
    await seesBriefly(labels(page), "ouch, so bright!");
    await seesBriefly(labels(page), "flip all the colours!");
    await seesBriefly(labels(page), "a ghost penguin?!");
    await looksLike(page, "website", "inverted");
    await shows(page, "mustard water?!");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It doesn’t know what a colour is for.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "අබ පාට වතුර?!");
  });

  test("asks a second list for the same names", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Two lists, same names");
    await looksLike(page, "night", "empty");
    await seesBriefly(labels(page), "only names in here");
    await seesBriefly(labels(page), "page? white!");
    await seesBriefly(labels(page), "same names, for night");
    await seesBriefly(labels(page), 'data-theme="dark"');
    await shows(page, "page? dark green!");
    await shows(page, "soft on the eyes ✓");
    await looksLike(page, "website", "first");
    await expect(lens(page)).toHaveCount(0);
  });

  test("gives the night colours of its own", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Night isn’t day turned around");
    await seesBriefly(labels(page), "can’t read Tickets");
    await seesBriefly(labels(page), "where’s the penguin?");
    await seesBriefly(labels(page), "no shadow at night");
    await seesBriefly(labels(page), "lighter blue, please");
    await looksLike(page, "night", "night");
    await shows(page, "and a lighter card");
    await shows(page, "there you are ✓");
    await looksLike(page, "website", "bright-parts");
  });

  test("lets Nila overrule the device, and give it back", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: The device, or you?");
    await shows(page, "night now!");
    await looksLike(page, "device", "night");
    await seesBriefly(labels(page), "the night list, then");
    await seesBriefly(labels(page), "three choices");
    await seesBriefly(labels(page), "bright, please!");
    await looksLike(page, "choice", "light");
    await seesBriefly(labels(page), "Nila’s choice wins");
    await seesBriefly(labels(page), "bright, as you wish ✓");
    await looksLike(page, "website", "day");
    await shows(page, "or: like my device");
    await shows(page, "night again ✓");
    await looksLike(page, "website", "bright-parts");
  });

  test("opens white at first, and then dark right away", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The white flash");
    await looksLike(page, "script", "late");
    await seesBriefly(labels(page), "paint first, then choose");
    await seesBriefly(labels(page), "white?! I said dark!");
    await seesBriefly(labels(page), "oh, dark!");
    await seesBriefly(labels(page), "dark, but too late");
    await shows(page, "now I choose first");
    await looksLike(page, "script", "first");
    await shows(page, "dark right away ✓");
    await looksLike(page, "website", "bright-parts");
  });

  test("tells the browser to paint its own parts dark", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: What the browser paints itself");
    await seesBriefly(labels(page), "a white search field?");
    await seesBriefly(labels(page), "a white bar, too!");
    await seesBriefly(labels(page), "nobody told me");
    await shows(page, "color-scheme: dark");
    await shows(page, "I’m dark now, too ✓");
    await looksLike(page, "website", "night");
  });

  test("loses the text in the dark corner, and finds it again", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: A dark corner on a bright page");
    await seesBriefly(labels(page), "one corner, like night");
    await looksLike(page, "website", "corner-wrong");
    await seesBriefly(labels(page), "where’s my Splash!?");
    await expect(lens(page)).toHaveCount(1);
    await seesBriefly(labels(page), "card-text? ask text");
    await shows(page, "text is dark ink here");
    await shows(page, "card-text? ask me!");
    await looksLike(page, "night", "alias");
    await shows(page, "Splash! ✓");
    await looksLike(page, "website", "corner");
    await expect(lens(page)).toHaveCount(0);
  });

  test("dresses a second zoo for the day and the night", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: A second zoo");
    await seesBriefly(labels(page), "I’m new here!");
    await seesBriefly(labels(page), "lions: orange");
    await seesBriefly(labels(page), "orange on white? hard!");
    await looksLike(page, "lions", "weak");
    await shows(page, "a darker one, by day");
    await seesBriefly(labels(page), "now I can read it ✓");
    await shows(page, "both zoos, at night");
    await shows(page, "at night, too ✓");
    await looksLike(page, "lions", "night");
    await shows(page, "2 zoos × 2 lists = 4");
  });

  test("finds the forgotten colour with a check of both lists", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The forgotten colour");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Words nobody can see");
    await seesBriefly(labels(page), "all readable ✓");
    await shows(page, "it’s night here");
    await seesBriefly(labels(page), "when are you open?");
    await looksLike(page, "website", "forgotten");
    await seesBriefly(labels(page), "a number, not a name");
    await expect(lens(page)).toHaveCount(1);
    await shows(page, "dark on dark ✗");
    await timeline(page).getByRole("button", { name: "Step 2: Find them all" }).click();
    await seesBriefly(labels(page), "can I read every text?");
    await shows(page, "by day: yes ✓");
    await seesBriefly(labels(page), "by night: one is lost ✗");
    await seesBriefly(labels(page), "a name, not a number");
    await shows(page, "open 9 to 5 ✓");
    await looksLike(page, "website", "night");
    await shows(page, "both lists checked ✓");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: Two lists, same names");
  });

  test("follows the evening once the script listens", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Evening comes");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Asked only once");
    await seesBriefly(labels(page), "it’s day here");
    await seesBriefly(labels(page), "day? the day list!");
    await looksLike(page, "website", "day");
    await shows(page, "it’s evening now");
    await shows(page, "why am I still bright?");
    await shows(page, "I asked this afternoon");
    await timeline(page).getByRole("button", { name: "Step 2: Tell me when it changes" }).click();
    await seesBriefly(labels(page), "tell me if it changes");
    await shows(page, "it’s evening now");
    await shows(page, "thanks! the night list");
    await shows(page, "dark, all by itself ✓");
    await looksLike(page, "website", "night");
  });

  test("explains the Start script as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The white flash");
    await part(page, "script").click();
    await expect(explanation(page)).toContainText("It asks first: “Bright or dark?”");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("set the mark before the first paint");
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
