import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * HTTP Cache-Control, how long a copy may be used: scene layout, steps and scenarios. Source of
 * truth for the content: docs/modules/http-cache-control.md (approved 2026-12-04). The text
 * lives in ./text (server only). Badges show the (illustrative) real values; playback compresses
 * time ("10 min later").
 *
 * The laptop's requests always pass through its browser cache. In chapter 1 the browser cache
 * talks to the Shop server directly; from step 4 the shop has a CDN in front of its server.
 * Every wire but laptop → browser cache is drawn only while a step uses it.
 */

const layout: SceneLayout = {
  components: [
    { id: "laptop", kind: "client", label: "Laptop", role: "Client", position: [-12, 0, 0] },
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
      // Below: the CDN's wire comes down onto the Shop server from the back.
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
    // Chapter 1: no CDN yet, straight to the Shop server.
    { id: "cache-server", from: "browser-cache", to: "server", hidden: true },
    // From step 4: the shop puts a CDN in front of its server.
    { id: "cache-cdn", from: "browser-cache", to: "cdn", hidden: true },
    { id: "cdn-server", from: "cdn", to: "server", hidden: true },
    { id: "phone-cdn", from: "phone", to: "cdn", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { tab: 0.35, direct: 0.7, edge: 0.5, origin: 0.5, phone: 0.6 } as const;

/** One leg of a trip: the wire and how long a packet takes along it. */
type Leg = readonly [connection: string, duration: number];

/** Chapter 1: laptop → browser cache → Shop server. */
const DIRECT: readonly Leg[] = [
  ["laptop-cache", T.tab],
  ["cache-server", T.direct],
];
/** From step 4: laptop → browser cache → CDN → Shop server. */
const VIA_CDN: readonly Leg[] = [
  ["laptop-cache", T.tab],
  ["cache-cdn", T.edge],
  ["cdn-server", T.origin],
];

/** A request travelling every leg of a route, outwards. */
function out(route: readonly Leg[], message: string | readonly string[]): Beat[] {
  return route.map(([connection, duration], index) =>
    send(connection, "request", {
      message: typeof message === "string" ? message : message[index],
      duration,
    }),
  );
}

/** An answer travelling every leg of a route, back to the laptop. */
function back(
  route: readonly Leg[],
  message: string | readonly string[],
  flow: FlowKind = "response",
): Beat[] {
  return [...route].reverse().map(([connection, duration], index) =>
    send(connection, flow, {
      message: typeof message === "string" ? message : message[index],
      back: true,
      duration,
    }),
  );
}

/** The laptop asks its browser cache, which answers from its own copy. */
function fromBrowserCache(ask: string, answer: string): Beat[] {
  return [
    send("laptop-cache", "request", { message: ask, duration: T.tab }),
    work("browser-cache", 0.4),
    send("laptop-cache", "response", { message: answer, back: true, duration: T.tab }),
    work("laptop", 0.3),
  ];
}

// ----- Chapter 1: Fresh or stale ----------------------------------------------------------------

function noCaching(): Beat[] {
  const visit = (): Beat[] => [
    ...out(DIRECT, "get-product"),
    work("server", 0.4),
    ...back(DIRECT, "product-no-store"),
    work("laptop", 0.3),
  ];
  return [
    ...visit(),
    status("browser-cache", "info", badge("not-stored")),
    wait(0.6),
    ...visit(),
    status("server", "info", badge("downloaded-again")),
    wait(1.2),
  ];
}

function maxAge(): Beat[] {
  return [
    ...out(DIRECT, "get-product"),
    work("server", 0.4),
    send("cache-server", "response", {
      message: "product-max-age",
      back: true,
      duration: T.direct,
    }),
    work("browser-cache", 0.4),
    status("browser-cache", "info", badge("stored-fresh")),
    send("laptop-cache", "response", {
      message: "product-max-age",
      back: true,
      duration: T.tab,
    }),
    work("laptop", 0.3),
    wait(0.8),
    ...fromBrowserCache("get-product", "product-from-cache"),
    status("laptop", "info", badge("from-cache")),
    wait(1.2),
  ];
}

function staleThenChecked(): Beat[] {
  return [
    status("browser-cache", "warning", badge("stale")),
    wait(0.6),
    send("laptop-cache", "request", { message: "get-product", duration: T.tab }),
    work("browser-cache", 0.4, { tone: "warning" }),
    send("cache-server", "request", { message: "revalidate-v7", duration: T.direct }),
    work("server", 0.3),
    send("cache-server", "response", {
      message: "not-modified-v7",
      back: true,
      duration: T.direct,
    }),
    work("browser-cache", 0.4),
    status("browser-cache", "info", badge("fresh-again")),
    send("laptop-cache", "response", {
      message: "product-from-cache",
      back: true,
      duration: T.tab,
    }),
    work("laptop", 0.3),
    wait(1.2),
  ];
}

// ----- Chapter 2: Who may keep a copy -----------------------------------------------------------

function sharedCache(): Beat[] {
  return [
    ...out(VIA_CDN, "get-product"),
    work("server", 0.4),
    send("cdn-server", "response", { message: "product-shared", back: true, duration: T.origin }),
    work("cdn", 0.4),
    status("cdn", "info", badge("cdn-stored")),
    send("cache-cdn", "response", { message: "product-shared", back: true, duration: T.edge }),
    work("browser-cache", 0.3),
    status("browser-cache", "info", badge("browser-60")),
    send("laptop-cache", "response", {
      message: "product-shared",
      back: true,
      duration: T.tab,
    }),
    work("laptop", 0.3),
    wait(0.6),
    // Another shopper, same product: the CDN answers from its copy.
    send("phone-cdn", "request", { message: "get-product", duration: T.phone }),
    work("cdn", 0.4),
    send("phone-cdn", "response", { message: "product-age-42", back: true, duration: T.phone }),
    work("phone", 0.3),
    status("phone", "info", badge("from-cdn")),
    status("server", "info", badge("one-request")),
    wait(1.2),
  ];
}

function onlyThisBrowser(): Beat[] {
  return [
    ...out(VIA_CDN, "get-me"),
    work("server", 0.4),
    send("cdn-server", "response", { message: "me-private", back: true, duration: T.origin }),
    work("cdn", 0.4),
    status("cdn", "info", badge("private-skipped")),
    send("cache-cdn", "response", { message: "me-private", back: true, duration: T.edge }),
    work("browser-cache", 0.4),
    status("browser-cache", "info", badge("private-kept")),
    send("laptop-cache", "response", { message: "me-private", back: true, duration: T.tab }),
    work("laptop", 0.3),
    wait(1.2),
  ];
}

function noCacheVsNoStore(): Beat[] {
  return [
    // no-cache: keep it, but ask every time.
    send("laptop-cache", "request", { message: "get-stock", duration: T.tab }),
    work("browser-cache", 0.3),
    send("cache-cdn", "request", { message: "revalidate-stock", duration: T.edge }),
    send("cdn-server", "request", { message: "revalidate-stock", duration: T.origin }),
    work("server", 0.3),
    ...back(VIA_CDN.slice(1), "stock-not-modified"),
    work("browser-cache", 0.3),
    status("browser-cache", "info", badge("no-cache-checked")),
    send("laptop-cache", "response", { message: "stock-from-cache", back: true, duration: T.tab }),
    work("laptop", 0.3),
    wait(0.8),
    // no-store: never keep it.
    ...out(VIA_CDN, "get-payment-methods"),
    work("server", 0.4),
    ...back(VIA_CDN, "payment-methods-no-store"),
    work("laptop", 0.3),
    status("browser-cache", "info", badge("not-stored")),
    wait(1.2),
  ];
}

// ----- Chapter 3: In practice -------------------------------------------------------------------

function hashedFiles(): Beat[] {
  return [
    work("server", 0.6),
    status("server", "info", badge("deployed")),
    wait(0.4),
    // index.html: no-cache, so it's checked, and the new one comes back.
    send("laptop-cache", "request", { message: "get-index", duration: T.tab }),
    work("browser-cache", 0.3),
    send("cache-cdn", "request", { message: "revalidate-index", duration: T.edge }),
    send("cdn-server", "request", { message: "revalidate-index", duration: T.origin }),
    work("server", 0.3),
    ...back(VIA_CDN, "index-new"),
    work("laptop", 0.3),
    status("laptop", "info", badge("index-checked")),
    wait(0.4),
    // The new bundle: downloaded once, kept for a year.
    ...out(VIA_CDN, "get-app-new"),
    work("server", 0.3),
    ...back(VIA_CDN, "app-immutable"),
    status("browser-cache", "info", badge("kept-a-year")),
    work("laptop", 0.3),
    wait(1.2),
  ];
}

function frontEnd(): Beat[] {
  return [
    ...fromBrowserCache("fetch-product", "product-from-cache"),
    status("laptop", "info", badge("disk-cache")),
    wait(0.6),
    send("laptop-cache", "request", { message: "fetch-no-cache", duration: T.tab }),
    work("browser-cache", 0.3),
    send("cache-cdn", "request", { message: "revalidate-v7", duration: T.edge }),
    send("cdn-server", "request", { message: "revalidate-v7", duration: T.origin }),
    work("server", 0.3),
    send("cdn-server", "response", {
      message: "not-modified-v7",
      back: true,
      duration: T.origin,
    }),
    send("cache-cdn", "response", { message: "not-modified-v7", back: true, duration: T.edge }),
    work("browser-cache", 0.3),
    status("browser-cache", "info", badge("fetch-no-cache")),
    send("laptop-cache", "response", {
      message: "product-from-cache",
      back: true,
      duration: T.tab,
    }),
    work("laptop", 0.3),
    wait(1.2),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function oldPageNewServer(): Beat[] {
  return [
    // Overnight: a deploy deleted the old files, and the CDN was purged.
    work("server", 0.5),
    status("server", "warning", badge("old-files-deleted")),
    work("cdn", 0.4),
    status("cdn", "warning", badge("purged")),
    wait(0.4),
    // Yesterday's HTML is still fresh in the browser cache.
    ...fromBrowserCache("get-index", "index-old-cached"),
    status("browser-cache", "warning", badge("old-html")),
    wait(0.5),
    // Checkout: a lazily loaded file that was never loaded on this laptop.
    ...out(VIA_CDN, "get-checkout-chunk"),
    work("server", 0.4, { tone: "error" }),
    ...back(VIA_CDN, "chunk-404", "error"),
    work("laptop", 0.5, { tone: "error" }),
    status("laptop", "error", badge("chunk-404")),
    wait(1.2),
  ];
}

function wrongAccount(): Beat[] {
  return [
    ...out(VIA_CDN, "get-me-a"),
    work("server", 0.4),
    send("cdn-server", "response", { message: "me-shared", back: true, duration: T.origin }),
    work("cdn", 0.4, { tone: "warning" }),
    status("cdn", "warning", badge("stored-for-all")),
    send("cache-cdn", "response", { message: "me-shared", back: true, duration: T.edge }),
    send("laptop-cache", "response", { message: "me-shared", back: true, duration: T.tab }),
    work("laptop", 0.3),
    wait(0.6),
    // Another shopper, another cookie, the same URL.
    send("phone-cdn", "request", { message: "get-me-b", duration: T.phone }),
    work("cdn", 0.4, { tone: "warning" }),
    send("phone-cdn", "error", { message: "me-a-age-12", back: true, duration: T.phone }),
    work("phone", 0.5, { tone: "error" }),
    status("phone", "error", badge("wrong-account")),
    status("cdn", "error", badge("stored-for-all")),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["laptop", "browser-cache", "cdn", "server", "phone"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const BROWSER = ["laptop", "browser-cache", "server"];
const THROUGH_CDN = ["laptop", "browser-cache", "cdn", "server"];

export const httpCacheControlModule: LearningModule = {
  id: "http-cache-control",
  layout,
  chapters: [{ id: "fresh-or-stale" }, { id: "who-may-keep" }, { id: "practice" }],
  steps: [
    { id: "no-caching", chapterId: "fresh-or-stale", scene: scene(BROWSER, noCaching()) },
    { id: "max-age", chapterId: "fresh-or-stale", scene: scene(BROWSER, maxAge()) },
    {
      id: "stale-then-checked",
      chapterId: "fresh-or-stale",
      scene: scene(BROWSER, staleThenChecked()),
    },
    { id: "shared-cache", chapterId: "who-may-keep", scene: scene(ALL, sharedCache()) },
    { id: "private", chapterId: "who-may-keep", scene: scene(THROUGH_CDN, onlyThisBrowser()) },
    {
      id: "no-cache-vs-no-store",
      chapterId: "who-may-keep",
      scene: scene(THROUGH_CDN, noCacheVsNoStore()),
    },
    { id: "hashed-files", chapterId: "practice", scene: scene(THROUGH_CDN, hashedFiles()) },
    { id: "front-end", chapterId: "practice", scene: scene(THROUGH_CDN, frontEnd()) },
  ],
  scenarios: [
    {
      id: "html-cached-a-day",
      branchesFromStepId: "hashed-files",
      steps: [{ id: "old-page-new-server", scene: scene(THROUGH_CDN, oldPageNewServer()) }],
    },
    {
      id: "personal-data-shared",
      branchesFromStepId: "private",
      steps: [{ id: "wrong-account", scene: scene(ALL, wrongAccount()) }],
    },
  ],
};
