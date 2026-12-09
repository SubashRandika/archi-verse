import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Reverse Proxy Caching, the restaurant counter: scene layout, steps and scenarios. Source of
 * truth for the content: docs/modules/reverse-proxy-caching.md (approved 2026-12-09). The text
 * lives in ./text (server only). Playback compresses time.
 *
 * The two browsers on the left; the Reverse proxy in the middle with its Proxy cache below it;
 * App server 1 and App server 2 to the right; the Products DB on the far right. Every wire is
 * always drawn. On a hit, a packet goes proxy → cache and back, and the app servers stay dark.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Client", position: [-10, 0, 6] },
    {
      id: "mia",
      kind: "client",
      label: "Mia’s browser",
      role: "Client",
      labelPlacement: "below",
      position: [-6, 0, 10],
    },
    { id: "proxy", kind: "gateway", label: "Reverse proxy", role: "nginx", position: [-3, 0, 3] },
    {
      id: "pcache",
      kind: "cache",
      label: "Proxy cache",
      role: "On disk",
      labelPlacement: "below",
      position: [0.5, 0, 6.5],
    },
    { id: "app1", kind: "service", label: "App server 1", role: "Shop app", position: [0, 0, -4] },
    {
      id: "app2",
      kind: "service",
      label: "App server 2",
      role: "Shop app",
      labelPlacement: "below",
      position: [4, 0, 0],
    },
    {
      id: "db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      position: [6.5, 0, -6.5],
    },
  ],
  connections: [
    { id: "kai-proxy", from: "kai", to: "proxy" },
    { id: "mia-proxy", from: "mia", to: "proxy" },
    { id: "proxy-cache", from: "proxy", to: "pcache" },
    { id: "proxy-app1", from: "proxy", to: "app1" },
    { id: "proxy-app2", from: "proxy", to: "app2" },
    { id: "app1-db", from: "app1", to: "db" },
    { id: "app2-db", from: "app2", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A request that doesn't wait for the one before it to arrive (a rush of traffic). */
const rush = (connection: string, message: string, back = false, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, back, next: 0.12 });

type User = "kai" | "mia";
type App = "app1" | "app2";

/** A browser's request reaching the proxy. */
const ask = (user: User, message: string): Beat[] => [hop(`${user}-proxy`, message)];

/** The proxy's answer back to a browser. */
const reply = (user: User, message: string, flow: FlowKind = "response"): Beat[] => [
  hop(`${user}-proxy`, message, flow, true),
];

/** The proxy looks in its cache; `answer` comes back (a hit, or "not found"). */
const lookUp = (key: string, answer: string, flow: FlowKind = "response"): Beat[] => [
  hop("proxy-cache", key),
  work("pcache", 0.25),
  hop("proxy-cache", answer, flow, true),
];

/** An app server builds the answer, reading the products database if `readsDb`. */
const build = (app: App, question: string, answer: string, readsDb = true, ms = 0.5): Beat[] => [
  hop(`proxy-${app}`, question),
  work(app, ms),
  ...(readsDb
    ? [
        hop(`${app}-db`, "read-product"),
        work("db", 0.2),
        hop(`${app}-db`, "product-row", "response", true),
      ]
    : []),
  hop(`proxy-${app}`, answer, "response", true),
];

/** The proxy stores a copy in its cache. */
const store = (message: string): Beat[] => [hop("proxy-cache", message), work("pcache", 0.25)];

// ----- Chapter 1: In front of your servers ---------------------------------------------------------

function aCounter(): Beat[] {
  return [
    ...ask("kai", "get-page"),
    work("proxy", 0.3),
    status("proxy", "info", badge("one-address")),
    hop("proxy-app1", "get-page"),
    work("app1", 0.6),
    status("app1", "info", badge("builds-300")),
    hop("app1-db", "read-product"),
    work("db", 0.2),
    hop("app1-db", "product-row", "response", true),
    hop("proxy-app1", "ok-page", "response", true),
    ...reply("kai", "ok-page"),
    wait(0.6),
    // Mia asks for the same page: the other app server builds it again.
    ...ask("mia", "get-page"),
    work("proxy", 0.3),
    status("proxy", "info", badge("takes-turns")),
    ...build("app2", "get-page", "ok-page", true, 0.6),
    status("app2", "info", badge("and-again")),
    ...reply("mia", "ok-page"),
    status("pcache", "info", badge("empty")),
    wait(1.8),
  ];
}

function missStoredHit(): Beat[] {
  return [
    ...ask("kai", "get-42"),
    work("proxy", 0.3),
    status("proxy", "info", badge("key")),
    hop("proxy-cache", "lookup-42"),
    work("pcache", 0.25),
    status("pcache", "info", badge("miss-not-stored")),
    hop("proxy-cache", "not-found", "response", true),
    ...build("app1", "get-42", "ok-42-app"),
    ...store("store-42"),
    status("pcache", "info", badge("stored-60")),
    ...reply("kai", "ok-42-miss"),
    status("kai", "info", badge("xcs-miss")),
    wait(1),
    // Mia: answered from the cache.
    ...ask("mia", "get-42"),
    ...lookUp("lookup-42", "ok-42-hit"),
    ...reply("mia", "ok-42-hit"),
    status("mia", "info", badge("xcs-hit")),
    status("app2", "info", badge("not-asked")),
    wait(1.8),
  ];
}

function oneCacheForAll(): Beat[] {
  return [
    ...ask("mia", "get-page"),
    ...lookUp("lookup-page", "not-found"),
    ...build("app2", "get-page", "ok-page-cacheable"),
    status("app2", "info", badge("built-once-app2")),
    ...store("store-page"),
    ...reply("mia", "ok-page-miss"),
    wait(0.8),
    // Kai: the copy App server 2 made.
    ...ask("kai", "get-page"),
    ...lookUp("lookup-page", "ok-page-hit"),
    ...reply("kai", "ok-page-hit"),
    status("kai", "info", badge("hit-app1-not-asked")),
    wait(1),
    // A deploy restarts the app servers; the cache keeps serving.
    work("app1", 0.6, { tone: "warning" }),
    work("app2", 0.6, { tone: "warning" }),
    status("app1", "warning", badge("restarting")),
    status("app2", "warning", badge("restarting")),
    ...ask("mia", "get-page"),
    ...lookUp("lookup-page", "ok-page-hit"),
    status("pcache", "info", badge("hit-during-deploy")),
    ...reply("mia", "ok-page-hit"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Rules in your config --------------------------------------------------------------

function wontKeep(): Beat[] {
  return [
    ...ask("kai", "get-cart"),
    ...build("app1", "get-cart", "ok-cart", false, 0.3),
    work("pcache", 0.2),
    status("pcache", "info", badge("set-cookie-not-kept")),
    ...reply("kai", "ok-cart"),
    ...ask("kai", "get-account"),
    ...build("app2", "get-account", "ok-account", false, 0.3),
    status("pcache", "info", badge("private-not-kept")),
    ...reply("kai", "ok-account"),
    ...ask("mia", "post-order"),
    ...build("app1", "post-order", "ok-order", true, 0.3),
    status("pcache", "info", badge("post-never")),
    ...reply("mia", "ok-order"),
    wait(0.6),
    // A page with no caching headers, given a lifetime by the config.
    work("proxy", 0.3),
    status("proxy", "info", badge("valid-10m")),
    ...ask("mia", "get-page"),
    ...build("app2", "get-page", "ok-page"),
    ...store("store-page"),
    status("pcache", "info", badge("kept-10-min")),
    ...reply("mia", "ok-page-miss"),
    wait(1.8),
  ];
}

function loggedIn(): Beat[] {
  return [
    ...ask("kai", "get-page-session"),
    work("proxy", 0.3),
    status("proxy", "info", badge("session-bypass")),
    ...build("app1", "get-page-session", "ok-page-kai"),
    status("app1", "info", badge("builds-kai-page")),
    ...reply("kai", "ok-page-kai"),
    wait(0.6),
    ...ask("mia", "get-page"),
    ...lookUp("lookup-page", "ok-page-hit"),
    ...reply("mia", "ok-page-hit"),
    status("mia", "info", badge("guest-hit")),
    wait(1),
    // Hole-punching: one page for everyone, the name fetched on its own.
    ...ask("kai", "get-shell"),
    ...lookUp("lookup-shell", "ok-shell-hit"),
    ...reply("kai", "ok-shell-hit"),
    ...ask("kai", "get-me"),
    ...build("app1", "get-me", "ok-me", false, 0.3),
    ...reply("kai", "ok-me"),
    status("kai", "info", badge("shell-name-live")),
    wait(1.8),
  ];
}

function microcaching(): Beat[] {
  const second: Beat[] = [];
  [250, 500, 750, 999].forEach((count, i) => {
    second.push(
      rush("kai-proxy", "get-page"),
      rush("mia-proxy", "get-page"),
      rush("proxy-cache", "lookup-page"),
      status("pcache", "info", badge("hits-second", count)),
      rush("kai-proxy", "ok-page-hit", true, "response"),
      rush("mia-proxy", "ok-page-hit", true, "response"),
    );
    if (i === 3) second.push(wait(0.3));
  });
  return [
    work("proxy", 0.3),
    status("proxy", "info", badge("cached-1s")),
    wait(0.6),
    ...second,
    // Once a second, one request rebuilds the page.
    ...build("app1", "get-page", "ok-page-1s"),
    ...store("store-page"),
    status("app1", "info", badge("one-build-per-sec")),
    status("kai", "info", badge("at-most-1s-old")),
    wait(1.8),
  ];
}

// ----- Chapter 3: Running it ----------------------------------------------------------------------

function sizeMemoryDisk(): Beat[] {
  return [
    work("pcache", 0.4),
    status("pcache", "info", badge("ram-keys-disk-pages")),
    wait(1.4),
    hop("proxy-cache", "store-page"),
    work("pcache", 0.4),
    status("pcache", "info", badge("full-least-used")),
    wait(1.4),
    work("pcache", 0.4),
    status("pcache", "info", badge("unused-removed")),
    wait(1.4),
    work("proxy", 0.3),
    status("proxy", "info", badge("purge-varnish-plus")),
    wait(1.8),
  ];
}

function theLayers(): Beat[] {
  return [
    status("kai", "info", badge("browser-cache-60")),
    wait(1),
    status("kai", "info", badge("via-cdn-miss")),
    ...ask("kai", "get-42-via-cdn"),
    work("proxy", 0.3),
    ...lookUp("lookup-42", "ok-42-hit"),
    status("proxy", "info", badge("cdn-miss-proxy-hit")),
    ...reply("kai", "ok-42-hit"),
    status("app1", "info", badge("only-proxy-misses")),
    wait(1.8),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function oneOddRequest(): Beat[] {
  return [
    status("kai", "warning", badge("odd-request")),
    ...ask("kai", "get-page-odd"),
    work("proxy", 0.3, { tone: "warning" }),
    status("proxy", "warning", badge("odd-xfh")),
    ...lookUp("lookup-page", "not-found"),
    ...build("app1", "get-page-odd", "ok-page-bad"),
    status("app1", "warning", badge("links-other")),
    hop("proxy-cache", "store-bad", "error"),
    work("pcache", 0.3, { tone: "warning" }),
    status("pcache", "warning", badge("stored-normal-key")),
    ...reply("kai", "ok-page-bad"),
    wait(0.8),
    // Every visitor now gets that page.
    ...ask("mia", "get-page"),
    hop("proxy-cache", "lookup-page"),
    work("pcache", 0.25, { tone: "error" }),
    hop("proxy-cache", "ok-page-bad-hit", "error", true),
    ...reply("mia", "ok-page-bad-hit", "error"),
    status("mia", "error", badge("same-bad-page")),
    wait(2),
  ];
}

function proxyDecidesHost(): Beat[] {
  return [
    work("proxy", 0.3),
    status("proxy", "info", badge("sets-xfh")),
    wait(0.6),
    ...ask("kai", "get-page-odd"),
    ...lookUp("lookup-page", "not-found"),
    ...build("app1", "get-page-fixed", "ok-page-good"),
    ...store("store-page"),
    status("pcache", "info", badge("odd-no-effect")),
    ...reply("kai", "ok-page-good"),
    wait(0.6),
    ...ask("mia", "get-page"),
    ...lookUp("lookup-page", "ok-page-good"),
    ...reply("mia", "ok-page-good"),
    status("mia", "info", badge("correct-links")),
    wait(1.8),
  ];
}

function fiftyAtOnce(): Beat[] {
  const burst: Beat[] = [];
  for (let n = 1; n <= 5; n += 1) {
    burst.push(
      rush(n % 2 === 1 ? "kai-proxy" : "mia-proxy", "get-page"),
      rush("proxy-cache", "lookup-page"),
      status("pcache", "warning", badge("expired", n * 10)),
      rush(n % 2 === 1 ? "proxy-app1" : "proxy-app2", "get-page"),
    );
  }
  return [
    ...burst,
    work("app1", 0.9, { tone: "warning" }),
    work("app2", 0.9, { tone: "warning" }),
    status("app1", "warning", badge("builds-25")),
    status("app2", "warning", badge("builds-25")),
    hop("proxy-app1", "ok-page-slow", "response", true),
    ...reply("kai", "ok-page-slow"),
    status("kai", "warning", badge("slow-waited")),
    wait(2),
  ];
}

function oneRefresh(): Beat[] {
  const burst: Beat[] = [];
  for (let n = 1; n <= 4; n += 1) {
    burst.push(
      rush(n % 2 === 1 ? "kai-proxy" : "mia-proxy", "get-page"),
      rush("proxy-cache", "lookup-page"),
    );
  }
  return [
    work("proxy", 0.3),
    status("proxy", "info", badge("lock-stale")),
    wait(0.6),
    ...burst,
    status("pcache", "info", badge("stale-updating")),
    rush("kai-proxy", "ok-page-stale", true, "response"),
    rush("mia-proxy", "ok-page-stale", true, "response"),
    // One request refreshes the page in the background.
    ...build("app1", "get-page", "ok-page-1s"),
    status("app1", "info", badge("one-build")),
    ...store("store-page"),
    status("kai", "info", badge("old-then-new")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all seven parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const reverseProxyCachingModule: LearningModule = {
  id: "reverse-proxy-caching",
  layout,
  chapters: [{ id: "in-front" }, { id: "rules" }, { id: "running" }],
  steps: [
    { id: "a-counter", chapterId: "in-front", scene: scene(ALL, aCounter()) },
    { id: "miss-stored-hit", chapterId: "in-front", scene: scene(ALL, missStoredHit()) },
    {
      id: "one-cache-for-all",
      chapterId: "in-front",
      scene: scene(["kai", "mia", "proxy", "pcache", "app1", "app2"], oneCacheForAll()),
    },
    { id: "wont-keep", chapterId: "rules", scene: scene(ALL, wontKeep()) },
    { id: "logged-in", chapterId: "rules", scene: scene(ALL, loggedIn()) },
    { id: "microcaching", chapterId: "rules", scene: scene(ALL, microcaching()) },
    {
      id: "size-memory-disk",
      chapterId: "running",
      scene: scene(["proxy", "pcache"], sizeMemoryDisk()),
    },
    {
      id: "the-layers",
      chapterId: "running",
      scene: scene(["kai", "proxy", "pcache", "app1"], theLayers()),
    },
  ],
  scenarios: [
    {
      id: "unkeyed-header",
      branchesFromStepId: "miss-stored-hit",
      steps: [
        { id: "one-odd-request", scene: scene(ALL, oneOddRequest()) },
        { id: "proxy-decides-host", scene: scene(ALL, proxyDecidesHost()) },
      ],
    },
    {
      id: "rush-hour",
      branchesFromStepId: "microcaching",
      steps: [
        { id: "fifty-at-once", scene: scene(ALL, fiftyAtOnce()) },
        { id: "one-refresh", scene: scene(ALL, oneRefresh()) },
      ],
    },
  ],
};
