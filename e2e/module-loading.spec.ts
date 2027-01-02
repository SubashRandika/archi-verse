import { expect, type Page, test } from "@playwright/test";
import { gotoReady } from "./support";

/**
 * Module structures load on demand, one chunk per module (ADR-0011). These tests watch the
 * chunks a page actually downloads.
 */

// A compiled module structure starts `id:"<module-id>",layout:` (as in scripts/check-bundles.mjs).
const MODULE_STRUCTURE = /id:"([a-z0-9-]+)",layout:/;
const CHUNKS = "**/_next/static/chunks/*.js";

// A compiled set of board drawings holds entries such as `"ticket-page":{size:` (ADR-0013).
const DRAWING_SET = /"?[\w-]+"?:\{size:/;

/** Records the id of every module structure the page downloads. */
function watchModuleChunks(page: Page): string[] {
  const loaded: string[] = [];
  page.on("response", async (response) => {
    if (!response.url().includes("/_next/static/chunks/")) return;
    const id = MODULE_STRUCTURE.exec(await response.text().catch(() => ""))?.[1];
    if (id) loaded.push(id);
  });
  return loaded;
}

const nav = (page: Page) => page.getByRole("navigation", { name: "Learning navigation" });

test.describe("module loading", () => {
  test("loads only the current module, once", async ({ page }) => {
    const loaded = watchModuleChunks(page);
    await gotoReady(page, "/learn/websockets");
    await expect(
      page.getByRole("button", { name: "Step 1: Asking again and again" }),
    ).toBeVisible();
    expect(loaded).toEqual(["websockets"]);

    await nav(page)
      .getByRole("link", { name: /^Pagination/ })
      .click();
    await expect(page).toHaveURL(/\/learn\/pagination$/);
    await expect(page.getByRole("button", { name: "Step 1: Everything at once" })).toBeVisible();

    await page.goBack();
    await expect(
      page.getByRole("button", { name: "Step 1: Asking again and again" }),
    ).toBeVisible();
    expect(loaded).toEqual(["websockets", "pagination"]);
  });

  test("a planned concept loads no module", async ({ page }) => {
    const loaded = watchModuleChunks(page);
    await gotoReady(page, "/learn/cap-theorem");
    expect(loaded).toEqual([]);
  });

  test("offers to try again when a module fails to load", async ({ page }) => {
    let offline = true;
    let failedLoads = 0;
    await page.route(CHUNKS, async (route) => {
      const response = await route.fetch();
      const body = await response.text();
      if (offline && MODULE_STRUCTURE.test(body)) {
        failedLoads++;
        await route.abort("internetdisconnected");
        return;
      }
      await route.fulfill({ response, body });
    });

    await page.goto("/learn/websockets");
    await expect(page.getByText("This page didn’t load")).toBeVisible();
    // A failed load is not retried in a loop behind the error page.
    const failedBefore = failedLoads;
    await page.waitForTimeout(1500);
    expect(failedLoads).toBe(failedBefore);

    offline = false;
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.locator("[data-shell]")).toHaveAttribute("data-ready", "true");
    await expect(
      page.getByRole("button", { name: "Step 1: Asking again and again" }),
    ).toBeVisible();
    // The 3D chunk may still be passing through the route; don't let it outlive the test.
    await page.unrouteAll({ behavior: "ignoreErrors" });
  });
});

test.describe("board drawings", () => {
  const picture = (page: Page) => page.locator("[data-board] [data-board-part] svg text").first();

  test("loads only the current lesson's drawings", async ({ page }) => {
    const loaded: string[] = [];
    page.on("response", async (response) => {
      if (!response.url().includes("/_next/static/chunks/")) return;
      const body = await response.text().catch(() => "");
      if (DRAWING_SET.test(body)) loaded.push(body);
    });
    await gotoReady(page, "/learn/css-in-js");
    await expect(picture(page)).toBeVisible();
    expect(loaded).toHaveLength(1);
    expect(loaded[0]).toContain('"ticket-page":{size:');

    await nav(page)
      .getByRole("link", { name: /^CSS Modules/ })
      .click();
    await expect(page.locator('[data-board-part="tool"] svg text').first()).toBeVisible();
    expect(loaded).toHaveLength(2);
    expect(loaded[1]).toContain("cloakroom:{size:");
  });

  test("offers to try again when the drawings fail to load", async ({ page }) => {
    let offline = true;
    await page.route(CHUNKS, async (route) => {
      const response = await route.fetch();
      const body = await response.text();
      if (offline && DRAWING_SET.test(body)) return route.abort("internetdisconnected");
      await route.fulfill({ response, body });
    });

    await page.goto("/learn/css-in-js");
    await expect(page.getByText("This page didn’t load")).toBeVisible();

    offline = false;
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(picture(page)).toBeVisible();
    await page.unrouteAll({ behavior: "ignoreErrors" });
  });
});
