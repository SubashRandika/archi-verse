import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The CSS Variables module end to end, in the built app. Every step and scenario step is also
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
  await gotoReady(page, "/learn/css-variables");
  await expect(page.getByRole("heading", { level: 1, name: "CSS Variables" })).toBeVisible();
  await expect(page.locator("[data-board]")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

const shows = (page: Page, badge: string) => expect(labels(page)).toContainText(badge, PLAYS);
const looksLike = (page: Page, id: string, look: string) =>
  expect(part(page, id)).toHaveAttribute("data-look", look, PLAYS);

test.describe("CSS Variables module", () => {
  // Many badges here are replaced after about 2 s, so 2× would make them easy to miss.
  test.use({ moduleSpeed: 1 });

  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Who do you ask?");
    await expect(timeline(page)).toContainText("Boards that change");
    await expect(timeline(page)).toContainText("Using them well");
    await expect(page.locator("[data-scene-stage] canvas")).toHaveCount(0);
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of [
      "custom properties",
      "css custom properties",
      "var()",
      "@property",
      "setProperty",
    ]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^CSS Variables/ }).first()).toBeVisible();
    }
  });

  test("colours every sign from one board, and changes them with one line", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: One board for everybody");
    await seesBriefly(labels(page), "which colour am I?");
    await seesBriefly(labels(page), "--sign is blue");
    await seesBriefly(labels(page), "blue, all of us ✓");
    await shows(page, "today, it’s orange");
    await shows(page, "one line, all orange ✓");
    await shows(page, "I didn’t change at all");
    await looksLike(page, "zoo", "orange");
    await looksLike(page, "rule", "reads");
    await looksLike(page, "page", "orange");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("Another word for it is custom property.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await shows(page, "එක පේළියෙන් orange ✓");
  });

  test("asks the nearest board, and shows the boxes through the lens", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: The nearest board counts");
    await seesBriefly(labels(page), "orange in here, please");
    await seesBriefly(labels(page), "our own house first ✓");
    await seesBriefly(labels(page), "a box inside a box");
    await expect(lens(page)).toHaveCount(1);
    await shows(page, "out here, ask me");
    await expect(lens(page)).toHaveCount(0);
    await shows(page, "still blue out here ✓");
    await shows(page, "I only count in here");
    await looksLike(page, "zoo", "blue");
    await looksLike(page, "house", "orange");
    await looksLike(page, "page", "house");
  });

  test("takes the fallback until the name is right", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Nobody wrote it down");
    await seesBriefly(labels(page), "--sign? never heard");
    await shows(page, "if not, take grey");
    await seesBriefly(labels(page), "grey will do ✓");
    await seesBriefly(labels(page), "Sign isn’t sign");
    await seesBriefly(labels(page), "then I’ll stay grey");
    await shows(page, "a small s, got it");
    await shows(page, "there it is: blue ✓");
    await looksLike(page, "zoo", "blue");
    await looksLike(page, "rule", "fallback");
    await looksLike(page, "page", "blue");
  });

  test("keeps the old gap until the sum is written in the house", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Already filled in");
    await seesBriefly(labels(page), "our steps are 10");
    await seesBriefly(labels(page), "gap? ask further out");
    await shows(page, "I’ve put in my 4");
    await seesBriefly(labels(page), "still 8?!");
    await shows(page, "then the sum goes here");
    await shows(page, "20, nice and roomy ✓");
    await looksLike(page, "zoo", "sum");
    await looksLike(page, "house", "sum");
    await looksLike(page, "page", "gap-house");
  });

  test("makes the letters grow, and reads the board", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: A slider writes on the board");
    await seesBriefly(labels(page), "too small for me");
    await seesBriefly(labels(page), "24px, all right");
    await seesBriefly(labels(page), "that’s bigger");
    await shows(page, "nothing new for me ✓");
    await seesBriefly(labels(page), "and now 32px");
    await shows(page, "now I can read it ✓");
    await shows(page, "what does it say now?");
    await shows(page, "32px, as plain text");
    await looksLike(page, "zoo", "large");
    await looksLike(page, "slider", "large");
    await looksLike(page, "page", "large");
    await looksLike(page, "rule", "size");
  });

  test("jumps without a type, and grows smoothly with one", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: A board with rules");
    await seesBriefly(labels(page), "from 16 to 32, please");
    await seesBriefly(labels(page), "hop! that was sudden");
    await seesBriefly(labels(page), "--size is a length");
    await shows(page, "a length? good to know");
    await shows(page, "once more, please");
    await shows(page, "nice and smooth ✓");
    await shows(page, "I know what’s in between");
    await looksLike(page, "rules", "size");
    await looksLike(page, "slider", "large");
    await looksLike(page, "page", "large");
  });

  test("can’t answer a media query, or stick a unit on", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: What a board can’t do");
    await seesBriefly(labels(page), "--from is 768px");
    await seesBriefly(labels(page), "nothing happens here");
    await seesBriefly(labels(page), "nobody asked me");
    await shows(page, "--size is 20");
    await seesBriefly(labels(page), "20 px isn’t 20px");
    await shows(page, "then 20 times 1px");
    await shows(page, "now that’s a size ✓");
    await looksLike(page, "zoo", "number");
    await looksLike(page, "rule", "times");
    await looksLike(page, "page", "size-20");
  });

  test("gives each board the values that fit it", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Does it fit?");
    await shows(page, "I’m for what changes");
    await shows(page, "or differs in one place");
    await shows(page, "even while it’s open");
    await shows(page, "I catch the nonsense");
    await shows(page, "fixed things stay fixed");
    await shows(page, "one page, many looks ✓");
    await looksLike(page, "house", "orange");
    await looksLike(page, "rules", "sign");
    await looksLike(page, "slider", "large");
    await looksLike(page, "rule", "fixed");
    await looksLike(page, "page", "house-large");
  });

  test("loses its colour to nonsense, and keeps it with a type", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "Nonsense on the board");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Twenty pixels of blue");
    await shows(page, "--sign is 20px. oops!");
    await shows(page, "that’s no colour! ✗");
    await shows(page, "an answer? then no grey");
    await shows(page, "nobody asks for my blue");
    await looksLike(page, "house", "nonsense");
    await looksLike(page, "page", "bare-house");
    await timeline(page).getByRole("button", { name: "Step 2: Checked before it counts" }).click();
    await shows(page, "--sign must be a colour");
    await shows(page, "20px? doesn’t count");
    await shows(page, "then take my blue");
    await shows(page, "blue, and not bare ✓");
    await looksLike(page, "rules", "sign");
    await looksLike(page, "house", "crossed");
    await looksLike(page, "page", "blue");
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: Nobody wrote it down");
  });

  test("makes everybody look up, or only one", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The whole zoo looks up");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Everybody looks up");
    await seesBriefly(labels(page), "it’s just for one sign");
    await shows(page, "then I tell everybody");
    await shows(page, "10,000 of us look up!");
    await shows(page, "so I’m stuttering");
    await looksLike(page, "zoo", "large");
    await looksLike(page, "page", "crowd");
    await timeline(page).getByRole("button", { name: "Step 2: Write it close by" }).click();
    await seesBriefly(labels(page), "I’ll write it close by");
    await shows(page, "just for us in here");
    await shows(page, "only one looks up ✓");
    await shows(page, "nice and quiet up here");
    await shows(page, "no more stutter ✓");
    await looksLike(page, "house", "large");
    await looksLike(page, "page", "one");
  });

  test("explains the board rules as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: A board with rules");
    await part(page, "rules").click();
    await expect(explanation(page)).toContainText(
      "A note that says what may be written on a board.",
    );

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It gives a variable a type and a first value");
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
