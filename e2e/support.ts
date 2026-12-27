import { test as base, expect, type Locator, type Page } from "@playwright/test";

/**
 * How long a page may take to hydrate. Loading the page isn't the behaviour under test, and on
 * a busy machine (software WebGL in two workers) hydration can take well over Playwright's
 * default 5 s for assertions.
 */
const HYDRATION_TIMEOUT = 15_000;

/**
 * Opens a page and waits until React has hydrated it. The static HTML is interactive-looking
 * before hydration, and a click that lands before it is lost. The shell sets
 * `data-ready="true"` on the client.
 */
export async function gotoReady(page: Page, url: string) {
  await page.goto(url);
  await expect(page.locator("[data-shell]")).toHaveAttribute("data-ready", "true", {
    timeout: HYDRATION_TIMEOUT,
  });
}

/**
 * Waits until `labels` (a module spec's scene labels) contains `text`, checking every 50 ms.
 * Use it for a badge that is on screen for less than about 3 s before the step replaces it:
 * `toContainText` backs off to one check per second and can miss it. Badges that stay until
 * the step ends use `toContainText` as usual.
 */
export async function seesBriefly(labels: Locator, text: string, timeout = 30_000) {
  await expect
    .poll(async () => (await labels.textContent()) ?? "", { intervals: [50], timeout })
    .toContain(text);
}

/** Starts a scenario from its branch on the lesson map (or its button in the narrow form). */
export async function openScenario(page: Page, title: string) {
  await page.getByRole("button", { name: new RegExp(`^Scenario, ${title}`) }).click();
}

/** Playback speed for module specs: steps play in real time, so 2× halves the waiting. */
export const MODULE_SPEED = 2;

/**
 * Module specs watch whole steps play (4–16 s each at 1×) and often walk several steps in one
 * test, so they get a longer timeout than the 30 s default.
 */
const MODULE_TEST_TIMEOUT = 60_000;

const PREFERENCES_KEY = "archiverse:preferences";

/**
 * `test` for module specs (e2e/*-module.spec.ts): steps play at `MODULE_SPEED` and each test
 * may take `MODULE_TEST_TIMEOUT`. The speed is only a starting preference: it's set when the
 * browser has no saved preferences yet, so a test that changes a preference keeps its change
 * across reloads. A spec that checks a badge shown only briefly in the middle of a step keeps
 * 1× with `test.use({ moduleSpeed: 1 })`: at 2× the badge can come and go between two polls.
 * Specs that check playback speed or default preferences use the plain `test`.
 * See docs/CONVENTIONS.md → End-to-end tests.
 */
export const moduleTest = base.extend<{ moduleSpeed: number; moduleSettings: void }>({
  moduleSpeed: [MODULE_SPEED, { option: true }],
  moduleSettings: [
    async ({ page, moduleSpeed }, use, testInfo) => {
      testInfo.setTimeout(MODULE_TEST_TIMEOUT);
      await page.addInitScript(
        ({ key, speed }) => {
          try {
            if (localStorage.getItem(key) === null) {
              localStorage.setItem(
                key,
                JSON.stringify({ state: { playbackSpeed: speed }, version: 1 }),
              );
            }
          } catch {
            // No storage (e.g. a blocked origin): the page plays at its default speed.
          }
        },
        { key: PREFERENCES_KEY, speed: moduleSpeed },
      );
      await use();
    },
    { auto: true },
  ],
});
