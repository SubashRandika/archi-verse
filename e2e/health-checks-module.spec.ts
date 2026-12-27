import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Health Checks module end to end, in the built app. Every step and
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
  await gotoReady(page, "/learn/health-checks");
  await expect(page.getByRole("heading", { level: 1, name: "Health Checks" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Health Checks module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("What to ask");
    await expect(timeline(page)).toContainText("What to do with the answer");
    await expect(timeline(page)).toContainText("Checks you can trust");

    await openStep(page, "Step 6: Is everybody ill?");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "Is everybody ill?" }),
    ).toBeVisible();
  });

  test("is found by the names of its checks", async ({ page }) => {
    await openModule(page);
    for (const words of ["liveness", "health endpoint", "fail open"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Health Checks/ }).first()).toBeVisible();
    }
  });

  test("asks the shops, and leaves out the one that’s stuck", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Are you okay?");
    await seesBriefly(sceneLabels(page), "no answer ✗");
    await seesBriefly(sceneLabels(page), "are you okay?");
    await expect(sceneLabels(page)).toContainText("stuck…", PLAYS);
    await expect(sceneLabels(page)).toContainText("I’m okay ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a break for Shop 1", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("It has its own address,");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("Shop 1ට විවේකයක්", PLAYS);
  });

  test("asks a question that shows more than a nod", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: A nod isn’t enough");
    await seesBriefly(sceneLabels(page), "I’m okay ✓");
    await seesBriefly(sceneLabels(page), "error page ✗");
    await expect(sceneLabels(page)).toContainText("what’s a raincoat?", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t read prices ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("25 euros ✓", PLAYS);
  });

  test("tells awake from ready, and restarts only a stuck shop", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Awake, or ready?");
    await seesBriefly(sceneLabels(page), "are you awake?");
    await seesBriefly(sceneLabels(page), "awake, not ready yet");
    await seesBriefly(sceneLabels(page), "are you ready?");
    await seesBriefly(sceneLabels(page), "bought ✓");
    await seesBriefly(sceneLabels(page), "stuck ✗");
    await expect(sceneLabels(page)).toContainText("I’ll restart you!", PLAYS);
    await expect(sceneLabels(page)).toContainText("ready ✓", PLAYS);
  });

  test("learns that one miss isn’t a stop", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: One sneeze isn’t the flu");
    await seesBriefly(sceneLabels(page), "one miss: out! ✗");
    await seesBriefly(sceneLabels(page), "all of them? Phew!");
    await seesBriefly(sceneLabels(page), "I only sneezed!");
    await seesBriefly(sceneLabels(page), "one miss… I’ll wait");
    await seesBriefly(sceneLabels(page), "here I am ✓");
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("three misses: out", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
  });

  test("doesn’t blame the shops for the database", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: The bus is late");
    await seesBriefly(sceneLabels(page), "no Orders DB ✗");
    await seesBriefly(sceneLabels(page), "I’ll restart you!");
    await seesBriefly(sceneLabels(page), "shop closed ✗");
    await expect(sceneLabels(page)).toContainText("stopped ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("I’m okay ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("25 euros, buy later ✓", PLAYS);
  });

  test("stays open when every check fails at once", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Is everybody ill?");
    await seesBriefly(sceneLabels(page), "what’s a raincot?");
    await seesBriefly(sceneLabels(page), "nobody left: closed ✗");
    await seesBriefly(sceneLabels(page), "shop closed ✗");
    await seesBriefly(sceneLabels(page), "all ill? I doubt that");
    await expect(sceneLabels(page)).toContainText("I don’t know that ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("Mia, please look!", PLAYS);
  });

  test("answers the check first in a rush", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: Too busy to answer");
    await seesBriefly(sceneLabels(page), "40 before you…");
    await seesBriefly(sceneLabels(page), "no answer: out ✗");
    await seesBriefly(sceneLabels(page), "80 in line ✗");
    await seesBriefly(sceneLabels(page), "still waiting… ✗");
    await expect(sceneLabels(page)).toContainText("I’m okay, just busy ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("20 in line, no more ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
  });

  test("counts the errors of real customers", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Look at real customers");
    await seesBriefly(sceneLabels(page), "both okay ✓");
    await seesBriefly(sceneLabels(page), "error page ✗");
    await expect(sceneLabels(page)).toContainText("3 errors at Shop 1!", PLAYS);
    await expect(sceneLabels(page)).toContainText("having a break…", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
  });

  test("sends everybody to the shop with the quickest errors", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The fastest shop");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Errors are quick");
    await seesBriefly(sceneLabels(page), "who has the least?");
    await expect(sceneLabels(page)).toContainText("one moment, please", PLAYS);
    await expect(sceneLabels(page)).toContainText("error! Next! Error! ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("Shop 1 is so quick!", PLAYS);
    await expect(sceneLabels(page)).toContainText("error page ✗", PLAYS);
    await timeline(page)
      .getByRole("button", { name: "Step 2: Quick isn’t the same as well" })
      .click();
    await seesBriefly(sceneLabels(page), "error… slowly…");
    await expect(sceneLabels(page)).toContainText("what’s a raincoat?", PLAYS);
    await expect(sceneLabels(page)).toContainText("can’t read prices ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 2: A nod isn’t enough");
  });

  test("finishes the work before it stops", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The polite goodbye");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Just switched off");
    await seesBriefly(sceneLabels(page), "Kai’s order…");
    await expect(sceneLabels(page)).toContainText("switched off ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("no answer ✗", PLAYS);
    await expect(sceneLabels(page)).toContainText("Shop 1? Hello?", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: First close the door" }).click();
    await seesBriefly(sceneLabels(page), "no new ones, please");
    await seesBriefly(sceneLabels(page), "all done, bye!");
    await expect(sceneLabels(page)).toContainText("then to Shop 2", PLAYS);
    await expect(sceneLabels(page)).toContainText("bought ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("new, and ready ✓", PLAYS);
  });

  test("explains the Caretaker as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: Awake, or ready?");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Caretaker" })
      .click();
    await expect(explanation(page)).toContainText("wakes up whoever has fallen asleep");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("that’s the kubelet’s job");
  });

  test("has no serious accessibility violations in Sinhala", async ({ page }) => {
    await openModule(page);
    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await timeline(page)
      .getByRole("button", { name: /^පියවර 5:/ })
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
