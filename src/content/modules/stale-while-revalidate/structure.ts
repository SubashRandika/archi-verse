import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, timed, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Stale-While-Revalidate, answer now and refresh in the background: scene layout, steps and
 * scenarios. Source of truth for the content: docs/modules/stale-while-revalidate.md (approved
 * 2026-12-06). The text lives in ./text (server only). Badges show the (illustrative) real
 * values; playback compresses time ("70 s later").
 *
 * The same scene as HTTP Cache-Control, plus the Product card (the page's data hook). In
 * chapter 1 the browser cache talks to the Shop server directly; from chapter 2 through the
 * CDN. Every wire but laptop → browser cache is drawn only while a step uses it. A background
 * refresh is a packet that keeps travelling after the stale answer has been shown.
 */

const layout: SceneLayout = {
  components: [
    { id: "laptop", kind: "client", label: "Laptop", role: "Client", position: [-12, 0, 0] },
    {
      id: "card",
      kind: "widget",
      label: "Product card",
      role: "Data hook",
      position: [-12, 0, 5.5],
      labelPlacement: "below",
    },
    {
      id: "browser-cache",
      kind: "cache",
      label: "Browser cache",
      role: "Private cache",
      position: [-5, 0, 0],
    },
    { id: "cdn", kind: "cache", label: "CDN", role: "Shared cache", position: [0.5, 0, -5.5] },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Origin server",
      position: [6.5, 0, 0],
      labelPlacement: "below",
    },
    {
      id: "phone",
      kind: "mobile",
      label: "Phone",
      role: "Client",
      position: [-5.5, 0, 6],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "laptop-cache", from: "laptop", to: "browser-cache" },
    // Chapter 3: the page's data hook asks through the same browser cache.
    { id: "card-cache", from: "card", to: "browser-cache", hidden: true },
    // Chapter 1: no CDN yet, straight to the Shop server.
    { id: "cache-server", from: "browser-cache", to: "server", hidden: true },
    // From step 4: the CDN in front of the Shop server.
    { id: "cache-cdn", from: "browser-cache", to: "cdn", hidden: true },
    { id: "cdn-server", from: "cdn", to: "server", hidden: true },
    { id: "phone-cdn", from: "phone", to: "cdn", hidden: true },
  ],
};

/** Travel times, one way (compressed). The Shop server is slow: `T.slow` stands for 800 ms. */
const T = {
  tab: 0.35,
  card: 0.5,
  direct: 0.7,
  edge: 0.5,
  origin: 0.5,
  phone: 0.6,
  slow: 1.3,
} as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });

// ----- Chapter 1: In the browser ----------------------------------------------------------------

function waitAtExpiry(): Beat[] {
  return [
    status("browser-cache", "warning", badge("stale-70")),
    wait(0.5),
    ask("laptop-cache", "get-product", T.tab),
    work("browser-cache", 0.3, { tone: "warning" }),
    ask("cache-server", "revalidate-v7", T.direct),
    work("server", T.slow),
    answer("cache-server", "not-modified-v7", T.direct),
    work("browser-cache", 0.3),
    answer("laptop-cache", "product-v7", T.tab),
    work("laptop", 0.3),
    status("laptop", "warning", badge("waited-304")),
    wait(1.2),
  ];
}

function staleAtOnce(): Beat[] {
  return [
    status("browser-cache", "warning", badge("stale-70")),
    wait(0.5),
    ask("laptop-cache", "get-product", T.tab),
    work("browser-cache", 0.3),
    // The stale copy goes to the page, and the check goes to the server, at the same time.
    ...timed([
      {
        at: 0,
        beat: send("laptop-cache", "response", {
          message: "product-stale-v7",
          back: true,
          duration: T.tab,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("cache-server", "request", {
          message: "revalidate-v7",
          duration: T.direct,
          next: 0,
        }),
      },
      { at: T.tab, beat: status("laptop", "info", badge("shown-at-once")) },
    ]),
    wait(T.direct - T.tab),
    work("server", T.slow),
    answer("cache-server", "product-v8", T.direct),
    work("browser-cache", 0.4),
    status("browser-cache", "info", badge("refreshed-v8")),
    wait(1.2),
  ];
}

function pastTheWindow(): Beat[] {
  return [
    status("browser-cache", "warning", badge("past-window")),
    wait(0.5),
    ask("laptop-cache", "get-product", T.tab),
    work("browser-cache", 0.3, { tone: "warning" }),
    ask("cache-server", "revalidate-v8", T.direct),
    work("server", T.slow),
    answer("cache-server", "not-modified-v8", T.direct),
    work("browser-cache", 0.3),
    answer("laptop-cache", "product-v8", T.tab),
    work("laptop", 0.3),
    status("laptop", "warning", badge("waited")),
    wait(1.2),
  ];
}

// ----- Chapter 2: At the CDN --------------------------------------------------------------------

function manyShoppers(): Beat[] {
  return [
    status("browser-cache", "info", badge("first-visit")),
    status("cdn", "warning", badge("stale-70")),
    wait(0.4),
    ask("laptop-cache", "get-product", T.tab),
    work("browser-cache", 0.2),
    ask("cache-cdn", "get-product", T.edge),
    ask("phone-cdn", "get-product", T.phone),
    work("cdn", 0.3),
    // Both shoppers get the stale copy at once; one request refreshes it in the background.
    ...timed([
      {
        at: 0,
        beat: send("cache-cdn", "response", {
          message: "product-cdn-stale",
          back: true,
          duration: T.edge,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("phone-cdn", "response", {
          message: "product-cdn-stale",
          back: true,
          duration: T.phone,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("cdn-server", "request", {
          message: "revalidate-v7",
          duration: T.origin,
          next: 0,
        }),
      },
      {
        at: T.edge,
        beat: send("laptop-cache", "response", {
          message: "product-cdn-stale",
          back: true,
          duration: T.tab,
          next: 0,
        }),
      },
      { at: T.phone, beat: status("cdn", "info", badge("stale-two")) },
    ]),
    work("server", T.slow),
    answer("cdn-server", "product-v8", T.origin),
    work("cdn", 0.4),
    status("server", "info", badge("one-refresh")),
    wait(1.2),
  ];
}

function staleIfError(): Beat[] {
  return [
    ask("phone-cdn", "get-product", T.phone),
    work("cdn", 0.3, { tone: "warning" }),
    ask("cdn-server", "revalidate-v8", T.origin),
    work("server", 0.6, { tone: "error" }),
    send("cdn-server", "error", { message: "error-500", back: true, duration: T.origin }),
    status("server", "error", badge("server-500")),
    work("cdn", 0.4, { tone: "warning" }),
    status("cdn", "warning", badge("stale-if-error")),
    answer("phone-cdn", "product-stale-900", T.phone),
    work("phone", 0.3),
    status("phone", "info", badge("shown-not-error")),
    wait(1.2),
  ];
}

// ----- Chapter 3: In the app --------------------------------------------------------------------

function dataLibrary(): Beat[] {
  const route: readonly (readonly [string, number])[] = [
    ["card-cache", T.card],
    ["cache-cdn", T.edge],
    ["cdn-server", T.origin],
  ];
  return [
    work("card", 0.4),
    status("card", "info", badge("cached-shown")),
    wait(0.6),
    ...route.map(([connection, duration]) => ask(connection, "refetch-product", duration)),
    work("server", T.slow),
    ...[...route]
      .reverse()
      .map(([connection, duration]) => answer(connection, "product-v8-no-cache", duration)),
    work("card", 0.4),
    status("card", "info", badge("re-rendered")),
    wait(1.2),
  ];
}

function twoCaches(): Beat[] {
  return [
    work("card", 0.3),
    ask("card-cache", "refetch-product", T.card),
    work("browser-cache", 0.4),
    status("browser-cache", "info", badge("answered-http")),
    answer("card-cache", "product-fresh-http", T.card),
    work("card", 0.4, { tone: "warning" }),
    status("card", "warning", badge("same-old")),
    wait(1.5),
  ];
}

function choosingWindows(): Beat[] {
  return [
    // The description: stale is fine. Shown at once; refreshed in the background.
    ask("laptop-cache", "get-description", T.tab),
    work("browser-cache", 0.3),
    ...timed([
      {
        at: 0,
        beat: send("laptop-cache", "response", {
          message: "description-stale",
          back: true,
          duration: T.tab,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("cache-cdn", "request", {
          message: "revalidate-description",
          duration: T.edge,
          next: 0,
        }),
      },
      { at: T.tab, beat: status("browser-cache", "info", badge("description-ok")) },
    ]),
    wait(T.edge - T.tab),
    work("cdn", 0.3),
    answer("cache-cdn", "description-fresh", T.edge),
    wait(0.5),
    // The price: always checked first.
    ask("laptop-cache", "get-price", T.tab),
    work("browser-cache", 0.3),
    ask("cache-cdn", "revalidate-price", T.edge),
    ask("cdn-server", "revalidate-price", T.origin),
    work("server", 0.5),
    answer("cdn-server", "price-304", T.origin),
    answer("cache-cdn", "price-304", T.edge),
    answer("laptop-cache", "price-from-cache", T.tab),
    work("laptop", 0.3),
    status("laptop", "info", badge("price-checked")),
    wait(1.2),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function everyoneWaits(): Beat[] {
  return [
    status("cdn", "warning", badge("stale-70")),
    wait(0.4),
    ask("laptop-cache", "get-product", T.tab),
    work("browser-cache", 0.2),
    ask("cache-cdn", "get-product", T.edge),
    ask("phone-cdn", "get-product", T.phone),
    work("cdn", 0.4, { tone: "warning" }),
    status("cdn", "warning", badge("expired")),
    ask("cdn-server", "revalidate-v7", T.origin),
    work("server", T.slow),
    answer("cdn-server", "not-modified-s-maxage", T.origin),
    work("cdn", 0.3),
    ...timed([
      {
        at: 0,
        beat: send("cache-cdn", "response", {
          message: "product-s-maxage",
          back: true,
          duration: T.edge,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("phone-cdn", "response", {
          message: "product-s-maxage",
          back: true,
          duration: T.phone,
          next: 0,
        }),
      },
      {
        at: T.edge,
        beat: send("laptop-cache", "response", {
          message: "product-s-maxage",
          back: true,
          duration: T.tab,
          next: 0,
        }),
      },
      { at: T.phone, beat: status("phone", "warning", badge("waited")) },
      { at: T.edge + T.tab, beat: status("laptop", "warning", badge("waited")) },
    ]),
    wait(1.2),
  ];
}

function priceMismatch(): Beat[] {
  return [
    work("server", 0.4),
    status("server", "info", badge("price-raised")),
    wait(0.4),
    // Two hours later: the stale price at once, the new one stored for next time.
    ask("laptop-cache", "get-price", T.tab),
    work("browser-cache", 0.3),
    ...timed([
      {
        at: 0,
        beat: send("laptop-cache", "response", {
          message: "price-stale-39",
          back: true,
          duration: T.tab,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("cache-cdn", "request", {
          message: "revalidate-price-old",
          duration: T.edge,
          next: 0,
        }),
      },
      { at: T.tab, beat: status("laptop", "warning", badge("page-39")) },
    ]),
    wait(T.edge - T.tab),
    ask("cdn-server", "revalidate-price-old", T.origin),
    work("server", 0.4),
    answer("cdn-server", "price-45", T.origin),
    answer("cache-cdn", "price-45", T.edge),
    work("browser-cache", 0.3),
    wait(0.4),
    // Checkout isn't cached: the server charges its own current price.
    ask("laptop-cache", "checkout", T.tab),
    ask("cache-cdn", "checkout", T.edge),
    ask("cdn-server", "checkout", T.origin),
    work("server", 0.5, { tone: "error" }),
    status("server", "error", badge("charged-45")),
    send("cdn-server", "error", { message: "charged-45", back: true, duration: T.origin }),
    send("cache-cdn", "error", { message: "charged-45", back: true, duration: T.edge }),
    send("laptop-cache", "error", { message: "charged-45", back: true, duration: T.tab }),
    work("laptop", 0.5, { tone: "error" }),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["laptop", "card", "browser-cache", "cdn", "server", "phone"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const BROWSER = ["laptop", "browser-cache", "server"];
const SHOPPERS = ["laptop", "browser-cache", "cdn", "server", "phone"];
const THROUGH_CDN = ["laptop", "browser-cache", "cdn", "server"];

export const staleWhileRevalidateModule: LearningModule = {
  id: "stale-while-revalidate",
  layout,
  chapters: [{ id: "browser" }, { id: "cdn" }, { id: "app" }],
  steps: [
    { id: "wait-at-expiry", chapterId: "browser", scene: scene(BROWSER, waitAtExpiry()) },
    { id: "stale-at-once", chapterId: "browser", scene: scene(BROWSER, staleAtOnce()) },
    { id: "past-the-window", chapterId: "browser", scene: scene(BROWSER, pastTheWindow()) },
    { id: "many-shoppers", chapterId: "cdn", scene: scene(SHOPPERS, manyShoppers()) },
    {
      id: "stale-if-error",
      chapterId: "cdn",
      scene: scene(["phone", "cdn", "server"], staleIfError()),
    },
    {
      id: "data-library",
      chapterId: "app",
      scene: scene(["card", "browser-cache", "cdn", "server"], dataLibrary()),
    },
    { id: "two-caches", chapterId: "app", scene: scene(["card", "browser-cache"], twoCaches()) },
    { id: "choosing-windows", chapterId: "app", scene: scene(THROUGH_CDN, choosingWindows()) },
  ],
  scenarios: [
    {
      id: "s-maxage-off",
      branchesFromStepId: "many-shoppers",
      steps: [{ id: "everyone-waits", scene: scene(SHOPPERS, everyoneWaits()) }],
    },
    {
      id: "price-too-stale",
      branchesFromStepId: "choosing-windows",
      steps: [{ id: "price-mismatch", scene: scene(THROUGH_CDN, priceMismatch()) }],
    },
  ],
};
