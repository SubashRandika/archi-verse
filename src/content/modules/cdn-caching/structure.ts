import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * CDN Caching, the library branches: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/cdn-caching.md (approved 2026-12-09). The text lives in ./text (server
 * only). Playback compresses time ("2 min later").
 *
 * Kai's browser and the Colombo edge at the top left, Mia's phone and the London edge below them;
 * the Origin shield in the middle, higher up; the Shop server on the right; the Deploy job next to
 * the shield. Steps 1–4 use the direct edge → server wires; from step 5 the edges go through the
 * shield. A purge is drawn going to the shield and spreading to the edges (the CDN's API isn't a
 * part). Every wire but the two client ones is drawn only while a step uses it.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Colombo", position: [-10, 0, 6] },
    {
      id: "colombo",
      kind: "cache",
      label: "Colombo edge",
      role: "Edge cache",
      position: [-6, 0, 2],
    },
    {
      id: "mia",
      kind: "mobile",
      label: "Mia’s phone",
      role: "London",
      labelPlacement: "below",
      position: [-5.5, 0, 10.5],
    },
    {
      id: "london",
      kind: "cache",
      label: "London edge",
      role: "Edge cache",
      // Below: the London → shield wire rises through the space above it.
      labelPlacement: "below",
      position: [-1.5, 0, 6.5],
    },
    {
      id: "shield",
      kind: "cache",
      label: "Origin shield",
      role: "Upper tier",
      position: [-2.5, 0, -4.5],
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Origin server",
      // Below: the shield's wire comes down onto it from above.
      labelPlacement: "below",
      position: [5, 0, -5],
    },
    {
      id: "deploy",
      kind: "service",
      label: "Deploy job",
      role: "Purges the CDN",
      position: [0.5, 0, -9.5],
    },
  ],
  connections: [
    { id: "kai-colombo", from: "kai", to: "colombo" },
    { id: "mia-london", from: "mia", to: "london" },
    // Steps 1–4: no shield yet, each edge asks the origin itself.
    { id: "colombo-server", from: "colombo", to: "server", hidden: true },
    { id: "london-server", from: "london", to: "server", hidden: true },
    // From step 5: the edges ask the shield, and only the shield asks the origin.
    { id: "colombo-shield", from: "colombo", to: "shield", hidden: true },
    { id: "london-shield", from: "london", to: "shield", hidden: true },
    { id: "shield-server", from: "shield", to: "server", hidden: true },
    // A purge, sent to the CDN's API (drawn as reaching the shield first).
    { id: "deploy-shield", from: "deploy", to: "shield", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A request that doesn't wait for the one before it to arrive (a rush of traffic). */
const rush = (connection: string, message: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, next: 0.18 });

type Edge = "colombo" | "london";
const USER: Record<Edge, string> = { colombo: "kai-colombo", london: "mia-london" };

/** A user's request reaching their edge. */
const ask = (edge: Edge, message: string): Beat[] => [hop(USER[edge], message)];

/** The edge's answer back to its user. */
const answer = (edge: Edge, message: string, flow: FlowKind = "response"): Beat[] => [
  hop(USER[edge], message, flow, true),
];

/** Steps 1–4: the edge fetches from the origin itself. */
const fetchFromOrigin = (edge: Edge, question: string, reply: string): Beat[] => [
  hop(`${edge}-server`, question),
  work("server", 0.3),
  hop(`${edge}-server`, reply, "response", true),
];

/** From step 5: the edge asks the shield, which may ask the origin. */
const viaShield = (edge: Edge, question: string, reply: string, originToo: boolean): Beat[] => [
  hop(`${edge}-shield`, question),
  work("shield", 0.3),
  ...(originToo
    ? [
        hop("shield-server", question),
        work("server", 0.3),
        hop("shield-server", reply, "response", true),
      ]
    : []),
  hop(`${edge}-shield`, reply, "response", true),
];

/** A purge sent to the CDN, reaching the shield and then both edges. */
const purge = (
  message: string,
  spread: string,
  shown?: string,
  tone: "info" | "warning" = "info",
): Beat[] => [
  hop("deploy-shield", message),
  work("shield", 0.3, { tone: tone === "warning" ? "warning" : "active" }),
  ...(shown ? [status("shield", tone, badge(shown))] : []),
  send("colombo-shield", "request", { message: spread, duration: HOP, back: true, next: 0 }),
  hop("london-shield", spread, "request", true),
  ...(shown ? [status("colombo", tone, badge(shown)), status("london", tone, badge(shown))] : []),
];

// ----- Chapter 1: Edges and misses ------------------------------------------------------------------

function aCopyNearYou(): Beat[] {
  return [
    ...ask("colombo", "get-42"),
    work("colombo", 0.3),
    status("colombo", "info", badge("miss-asks-origin")),
    hop("colombo-server", "get-42"),
    work("server", 0.3),
    status("server", "info", badge("s-maxage-cdns")),
    hop("colombo-server", "ok-42-origin", "response", true),
    status("colombo", "info", badge("stored-600")),
    ...answer("colombo", "ok-42-miss"),
    wait(1),
    status("kai", "info", badge("two-min-later")),
    ...ask("colombo", "get-42"),
    work("colombo", 0.3),
    status("colombo", "info", badge("hit-age-120")),
    ...answer("colombo", "ok-42-hit"),
    status("kai", "info", badge("served-from-colombo")),
    wait(1.6),
  ];
}

function everyEdgeOnItsOwn(): Beat[] {
  return [
    ...ask("london", "get-42"),
    work("london", 0.3),
    status("london", "info", badge("miss-own-shelf")),
    hop("london-server", "get-42"),
    work("server", 0.3),
    status("server", "info", badge("second-fetch")),
    hop("london-server", "ok-42-origin", "response", true),
    status("london", "info", badge("stored-600")),
    ...answer("london", "ok-42-miss"),
    wait(1),
    status("london", "info", badge("hit-later-londoners")),
    status("server", "info", badge("one-per-edge")),
    wait(1.8),
  ];
}

function theCacheKey(): Beat[] {
  return [
    status("colombo", "info", badge("key-host-path-query")),
    wait(1),
    ...ask("colombo", "get-q1"),
    work("colombo", 0.3),
    ...fetchFromOrigin("colombo", "get-q1", "ok-42-origin"),
    ...answer("colombo", "ok-42-miss"),
    wait(0.4),
    // The same two parameters, the other way round: a different key.
    ...ask("colombo", "get-q2"),
    work("colombo", 0.3, { tone: "warning" }),
    status("colombo", "warning", badge("params-swapped-miss")),
    ...fetchFromOrigin("colombo", "get-q2", "ok-42-origin"),
    ...answer("colombo", "ok-42-miss"),
    wait(0.8),
    // The shop has the CDN sort the query.
    ...ask("colombo", "get-q2"),
    work("colombo", 0.3),
    status("colombo", "info", badge("sorted-query-hit")),
    ...answer("colombo", "ok-42-hit"),
    wait(0.8),
    ...ask("colombo", "get-42-cookie"),
    work("colombo", 0.3),
    status("colombo", "info", badge("cookies-not-in-key")),
    ...answer("colombo", "ok-42-hit"),
    wait(1.6),
  ];
}

// ----- Chapter 2: Rules at the edge -----------------------------------------------------------------

function whatGetsCached(): Beat[] {
  return [
    ...ask("colombo", "get-html"),
    hop("colombo-server", "get-html"),
    work("server", 0.3),
    status("server", "info", badge("cdn-cache-control-3600")),
    hop("colombo-server", "ok-html-origin", "response", true),
    status("colombo", "info", badge("html-1h")),
    ...answer("colombo", "ok-html"),
    status("kai", "info", badge("browser-checks")),
    wait(1.2),
    // An answer that sets a cookie isn't kept.
    ...ask("colombo", "get-cart"),
    hop("colombo-server", "get-cart"),
    work("server", 0.3),
    status("server", "info", badge("set-cookie-cart")),
    hop("colombo-server", "ok-cart-origin", "response", true),
    work("colombo", 0.3),
    status("colombo", "info", badge("bypass-not-stored")),
    ...answer("colombo", "ok-cart"),
    wait(1.6),
  ];
}

function aShield(): Beat[] {
  return [
    ...ask("colombo", "get-43"),
    work("colombo", 0.3),
    status("colombo", "info", badge("miss-asks-shield")),
    hop("colombo-shield", "get-43"),
    work("shield", 0.3),
    status("shield", "info", badge("miss-one-fetch")),
    hop("shield-server", "get-43"),
    work("server", 0.3),
    hop("shield-server", "ok-43-origin", "response", true),
    status("shield", "info", badge("stored-for-all")),
    hop("colombo-shield", "ok-43-origin", "response", true),
    ...answer("colombo", "ok-43-miss"),
    wait(1),
    // Mia, in London: the shield already has it.
    ...ask("london", "get-43"),
    work("london", 0.3),
    status("london", "info", badge("miss-asks-shield")),
    hop("london-shield", "get-43"),
    work("shield", 0.3),
    status("shield", "info", badge("hit-origin-not-asked")),
    hop("london-shield", "ok-43-origin", "response", true),
    ...answer("london", "ok-43-shield-hit"),
    status("server", "info", badge("one-request-two-edges")),
    wait(1.8),
  ];
}

function purging(): Beat[] {
  return [
    work("server", 0.4),
    status("server", "info", badge("price-changed")),
    wait(0.8),
    work("deploy", 0.3),
    status("deploy", "info", badge("purge-tag-42")),
    ...purge("purge-tag-42", "drop-tag-42", "dropped-42"),
    wait(1),
    // Kai's next request gets the new price.
    ...ask("colombo", "get-42"),
    ...viaShield("colombo", "get-42", "ok-42-new", true),
    ...answer("colombo", "ok-42-new"),
    status("kai", "info", badge("new-price")),
    wait(1),
    status("deploy", "info", badge("no-purge-versioned")),
    wait(1.8),
  ];
}

// ----- Chapter 3: In practice -----------------------------------------------------------------------

function seeingWhatHappened(): Beat[] {
  return [
    ...ask("colombo", "get-app"),
    ...viaShield("colombo", "get-app", "ok-app", false),
    ...answer("colombo", "ok-app-hit-hit"),
    status("kai", "info", badge("x-cache-hit-hit")),
    wait(1.2),
    ...ask("colombo", "get-44"),
    ...viaShield("colombo", "get-44", "ok-44-origin", true),
    ...answer("colombo", "ok-44-miss"),
    status("kai", "info", badge("cf-miss")),
    wait(1.2),
    status("kai", "info", badge("cache-status-hit")),
    wait(1),
    work("server", 0.3),
    status("server", "info", badge("origin-6")),
    wait(1.8),
  ];
}

function aFrontEndOnACdn(): Beat[] {
  return [
    work("deploy", 0.3),
    status("deploy", "info", badge("deploy-purge-html")),
    ...purge("purge-tag-html", "drop-tag-html"),
    wait(0.6),
    ...ask("colombo", "get-app-new"),
    ...viaShield("colombo", "get-app-new", "ok-app-new", true),
    status("colombo", "info", badge("app-1-year")),
    ...answer("colombo", "ok-app-new"),
    ...ask("colombo", "get-html"),
    ...viaShield("colombo", "get-html", "ok-html-origin", true),
    status("colombo", "info", badge("html-purged-new")),
    ...answer("colombo", "ok-html"),
    wait(0.8),
    // In London: a personal page, and a photo in the phone's format.
    ...ask("london", "get-me"),
    ...viaShield("london", "get-me", "ok-me", true),
    status("london", "info", badge("me-bypass")),
    ...answer("london", "ok-me"),
    ...ask("london", "get-img"),
    ...viaShield("london", "get-img", "ok-img", false),
    status("london", "info", badge("kettle-format")),
    ...answer("london", "ok-img"),
    wait(1.8),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function aKeyForEveryEmail(): Beat[] {
  const clicks: [Edge, string][] = [
    ["colombo", "get-utm-a"],
    ["london", "get-utm-b"],
    ["colombo", "get-utm-c"],
    ["london", "get-utm-d"],
  ];
  const beats: Beat[] = [];
  clicks.forEach(([edge, message], i) => {
    beats.push(
      ...ask(edge, message),
      work(edge, 0.25, { tone: "warning" }),
      ...(i < 2
        ? [status(edge, "warning", badge(i === 0 ? "utm-8121-miss" : "utm-8122-miss"))]
        : []),
      hop(`${edge}-server`, message),
      work("server", 0.25, { tone: "warning" }),
      status("server", "warning", badge("origin-requests", i + 1)),
      hop(`${edge}-server`, "ok-home-origin", "response", true),
      ...answer(edge, "ok-home-miss"),
    );
  });
  return [...beats, status("colombo", "warning", badge("hit-ratio-0")), wait(1.8)];
}

function leaveUtmOut(): Beat[] {
  return [
    work("colombo", 0.3),
    status("colombo", "info", badge("key-ignores-utm")),
    wait(0.8),
    ...ask("colombo", "get-utm-c"),
    work("colombo", 0.3),
    ...answer("colombo", "ok-home-hit"),
    ...ask("london", "get-utm-d"),
    work("london", 0.3),
    status("london", "info", badge("hit-same-key")),
    ...answer("london", "ok-home-hit"),
    status("server", "info", badge("origin-quiet")),
    wait(1.8),
  ];
}

function everyShelfEmpty(): Beat[] {
  const rushHour: Beat[] = [];
  for (let n = 1; n <= 6; n += 1) {
    const edge: Edge = n % 2 === 1 ? "colombo" : "london";
    rushHour.push(
      rush(USER[edge], "get-home"),
      rush(`${edge}-shield`, "get-home"),
      rush("shield-server", "get-home"),
      status("server", n < 4 ? "warning" : "error", badge("origin-requests", n * 1000)),
    );
  }
  return [
    work("deploy", 0.3),
    status("deploy", "warning", badge("purge-everything")),
    ...purge("purge-all", "drop-all", "all-dropped", "warning"),
    wait(0.8),
    ...rushHour,
    wait(0.6),
    work("server", 0.6, { tone: "error" }),
    hop("shield-server", "unavailable-503", "error", true),
    hop("colombo-shield", "unavailable-503", "error", true),
    hop("kai-colombo", "unavailable-503", "error", true),
    status("kai", "error", badge("503")),
    wait(2),
  ];
}

function purgeByTagSoftly(): Beat[] {
  return [
    work("deploy", 0.3),
    status("deploy", "info", badge("soft-purge-html")),
    ...purge("soft-purge-html", "mark-stale-html"),
    wait(0.6),
    // The edge serves its old copy at once, and refreshes it through the shield.
    ...ask("colombo", "get-html"),
    work("colombo", 0.3),
    status("colombo", "info", badge("stale-served")),
    ...answer("colombo", "ok-html-stale"),
    hop("colombo-shield", "get-html"),
    work("shield", 0.3),
    hop("shield-server", "get-html"),
    work("server", 0.3),
    hop("shield-server", "ok-html-origin", "response", true),
    status("shield", "info", badge("one-refresh")),
    hop("colombo-shield", "ok-html-origin", "response", true),
    status("server", "info", badge("origin-calm")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all seven parts. Wires appear only while a step uses them. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const cdnCachingModule: LearningModule = {
  id: "cdn-caching",
  layout,
  chapters: [{ id: "edges" }, { id: "rules" }, { id: "practice" }],
  steps: [
    {
      id: "a-copy-near-you",
      chapterId: "edges",
      scene: scene(["kai", "colombo", "server"], aCopyNearYou()),
    },
    {
      id: "every-edge-on-its-own",
      chapterId: "edges",
      scene: scene(["kai", "colombo", "mia", "london", "server"], everyEdgeOnItsOwn()),
    },
    {
      id: "the-cache-key",
      chapterId: "edges",
      scene: scene(["kai", "colombo", "server"], theCacheKey()),
    },
    {
      id: "what-gets-cached",
      chapterId: "rules",
      scene: scene(["kai", "colombo", "server"], whatGetsCached()),
    },
    {
      id: "a-shield",
      chapterId: "rules",
      scene: scene(["kai", "colombo", "mia", "london", "shield", "server"], aShield()),
    },
    {
      id: "purging",
      chapterId: "rules",
      scene: scene(
        ALL.filter((id) => id !== "mia"),
        purging(),
      ),
    },
    {
      id: "seeing-what-happened",
      chapterId: "practice",
      scene: scene(["kai", "colombo", "shield", "server"], seeingWhatHappened()),
    },
    { id: "a-front-end-on-a-cdn", chapterId: "practice", scene: scene(ALL, aFrontEndOnACdn()) },
  ],
  scenarios: [
    {
      id: "every-link-is-new",
      branchesFromStepId: "the-cache-key",
      steps: [
        {
          id: "a-key-for-every-email",
          scene: scene(["kai", "colombo", "mia", "london", "server"], aKeyForEveryEmail()),
        },
        {
          id: "leave-utm-out",
          scene: scene(["kai", "colombo", "mia", "london", "server"], leaveUtmOut()),
        },
      ],
    },
    {
      id: "purge-everything",
      branchesFromStepId: "purging",
      steps: [
        { id: "every-shelf-empty", scene: scene(ALL, everyShelfEmpty()) },
        {
          id: "purge-by-tag-softly",
          scene: scene(
            ALL.filter((id) => id !== "mia"),
            purgeByTagSoftly(),
          ),
        },
      ],
    },
  ],
};
