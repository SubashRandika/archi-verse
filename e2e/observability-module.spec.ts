import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { gotoReady, moduleTest as test, openScenario, seesBriefly } from "./support";

/**
 * The Observability module end to end, in the built app. Every step and scenario step is also
 * opened by modules.spec.ts; this covers what is specific to this module.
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
  await gotoReady(page, "/learn/observability");
  await expect(page.getByRole("heading", { level: 1, name: "Observability" })).toBeVisible();
  await expect(page.locator("[data-scene-stage] canvas")).toBeVisible();
}

async function openStep(page: Page, name: string) {
  await timeline(page).getByRole("button", { name, exact: true }).click();
}

test.describe("Observability module", () => {
  test("walks the eight steps of the main path in three chapters", async ({ page }) => {
    await openModule(page);
    await expect(timeline(page).getByRole("button")).toHaveCount(8);
    await expect(timeline(page)).toContainText("Seeing inside");
    await expect(timeline(page)).toContainText("Leaving good clues");
    await expect(timeline(page)).toContainText("Finding the answer");

    await openStep(page, "Step 5: What doesn’t belong in there");
    await expect(
      explanation(page).getByRole("heading", { level: 2, name: "What doesn’t belong in there" }),
    ).toBeVisible();
  });

  test("is found by what people call it", async ({ page }) => {
    await openModule(page);
    for (const words of ["telemetry", "metrics and traces", "trace ID", "sampling", "alerts"]) {
      await page.getByPlaceholder("Search concepts").fill(words);
      await expect(page.getByRole("link", { name: /^Observability/ }).first()).toBeVisible();
    }
  });

  test("shows all green while Kai is waiting", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 1: Everything’s green, but Kai waits");
    await seesBriefly(sceneLabels(page), "all green ✓");
    await seesBriefly(sceneLabels(page), "still waiting…");
    await seesBriefly(sceneLabels(page), "average: 45 ms");
    await expect(sceneLabels(page)).toContainText("fine ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("but why?", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("You need both.");

    await page.getByRole("button", { name: "සිංහල", exact: true }).click();
    await expect(sceneLabels(page)).toContainText("මෙන්න ticket එක ✓", PLAYS);
  });

  test("learns that, where and why from three kinds of clue", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 2: Three kinds of clue");
    await seesBriefly(sceneLabels(page), "815 ms in here");
    await seesBriefly(sceneLabels(page), "loading an old plan…");
    await seesBriefly(sceneLabels(page), "metric: it’s slow");
    await seesBriefly(sceneLabels(page), "trace: Ticket service");
    await expect(sceneLabels(page)).toContainText("log: old seating plan", PLAYS);
    await expect(sceneLabels(page)).toContainText("slow orders: one more", PLAYS);
    await expect(sceneLabels(page)).toContainText("new plan ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);
  });

  test("finds one order’s notes by its number", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 3: One number for the whole trip");
    await seesBriefly(sceneLabels(page), "677 lines. Which ones?");
    await expect(sceneLabels(page)).toContainText("you’re number 4bf9", PLAYS);
    await expect(sceneLabels(page)).toContainText("4bf9: passed on ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("4bf9: here, too ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("4bf9: only 6 lines ✓", PLAYS);
  });

  test("writes down the details, so that Mia can ask", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 4: Write down what matters");
    await seesBriefly(sceneLabels(page), "something was slow");
    await seesBriefly(sceneLabels(page), "what? For whom?");
    await expect(sceneLabels(page)).toContainText("app 2.3, cinema 14", PLAYS);
    await expect(sceneLabels(page)).toContainText("card, with a voucher", PLAYS);
    await expect(sceneLabels(page)).toContainText("took 812 ms", PLAYS);
    await expect(sceneLabels(page)).toContainText("now I can ask! ✓", PLAYS);
  });

  test("keeps the card number out of the clues", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 5: What doesn’t belong in there");
    await seesBriefly(sceneLabels(page), "card number noted ✗");
    await seesBriefly(sceneLabels(page), "already copied 3 times ✗");
    await seesBriefly(sceneLabels(page), "everybody can read it ✗");
    await expect(sceneLabels(page)).toContainText("only app and cinema ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("password removed ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("nothing private ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("paid ✓", PLAYS);
  });

  test("collects the clues without making Kai wait", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Somebody collects it all");
    await seesBriefly(sceneLabels(page), "slow today: 500 ms");
    await seesBriefly(sceneLabels(page), "waiting for a receipt");
    await seesBriefly(sceneLabels(page), "still waiting…");
    await expect(sceneLabels(page)).toContainText("sent in the background ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("50 at a time ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("a few got lost", PLAYS);
  });

  test("wakes Mia up only when customers notice", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 7: From the alarm to the cause");
    await seesBriefly(sceneLabels(page), "92% busy");
    await seesBriefly(sceneLabels(page), "can wait till morning");
    await seesBriefly(sceneLabels(page), "order failed ✗");
    await seesBriefly(sceneLabels(page), "alarm: orders fail ✗");
    await seesBriefly(sceneLabels(page), "it stops here ✗");
    await expect(sceneLabels(page)).toContainText("5 ms ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("log: the disk is full", PLAYS);
    await expect(sceneLabels(page)).toContainText("room again ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);
  });

  test("finds the vouchers by comparing good and bad", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 8: Compare good and bad");
    await seesBriefly(sceneLabels(page), "48 slow, 1,952 good");
    await seesBriefly(sceneLabels(page), "the app? No");
    await seesBriefly(sceneLabels(page), "the cinema? No");
    await seesBriefly(sceneLabels(page), "reads the whole list ✗");
    await expect(sceneLabels(page)).toContainText("voucher? All of them! ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("looks it up at once ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);
  });

  test("joins the two halves of a broken trail", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "The trail breaks off");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Somebody doesn’t pass it on");
    await expect(sceneLabels(page)).toContainText("4bf9… and then?", PLAYS);
    await expect(sceneLabels(page)).toContainText("new number: c07e", PLAYS);
    await expect(sceneLabels(page)).toContainText("two halves of a trail ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Pass the number on" }).click();
    await seesBriefly(sceneLabels(page), "4bf9: here, too ✓");
    await expect(sceneLabels(page)).toContainText("4bf9: passed on ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("one trail, 3 parts ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("812 ms of 830", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);
    await explanation(page)
      .getByRole("region", { name: "End of this scenario" })
      .getByRole("button", { name: "Back to the main path" })
      .click();
    await expect(currentStep(page)).toHaveAccessibleName("Step 3: One number for the whole trip");
  });

  test("keeps the slow trail by choosing at the end", async ({ page }) => {
    await openModule(page);
    await openScenario(page, "One in a hundred");
    await expect(currentStep(page)).toHaveAccessibleName("Step 1: Chosen at the start");
    await seesBriefly(sceneLabels(page), "keep 1 in 100");
    await expect(sceneLabels(page)).toContainText("so many trails…", PLAYS);
    await expect(sceneLabels(page)).toContainText("4bf9: not this one", PLAYS);
    await expect(sceneLabels(page)).toContainText("slow trails: none ✗", PLAYS);
    await timeline(page).getByRole("button", { name: "Step 2: Chosen at the end" }).click();
    await seesBriefly(sceneLabels(page), "let’s wait and see…");
    await seesBriefly(sceneLabels(page), "slow? Keep it! ✓");
    await expect(sceneLabels(page)).toContainText("good ones: 1 in 100", PLAYS);
    await expect(sceneLabels(page)).toContainText("4bf9: here it is ✓", PLAYS);
    await expect(sceneLabels(page)).toContainText("here’s your ticket ✓", PLAYS);
  });

  test("explains the Collector as a part, at both levels", async ({ page }) => {
    await openModule(page);
    await openStep(page, "Step 6: Somebody collects it all");
    await explanation(page)
      .getByRole("region", { name: "Parts in this step" })
      .getByRole("button", { name: "Collector" })
      .click();
    await expect(explanation(page)).toContainText("The letterbox for clues");

    await explanation(page).getByRole("button", { name: "Advanced", exact: true }).click();
    await expect(explanation(page)).toContainText("chooses what to keep");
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
