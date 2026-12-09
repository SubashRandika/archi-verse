import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * ETag, the version stickers: scene layout, steps and scenarios. Source of truth for the content:
 * docs/modules/etag.md (approved 2026-12-09). The text lives in ./text (server only). Playback
 * compresses time ("10 min later").
 *
 * Kai's browser and its cache on the left, Mia's browser below them; the CDN in the middle; the
 * Shop server and Shop server 2 to the right of it; the Products DB on the far right. Kai's
 * requests always pass through his browser cache and the CDN. Shop server 2's wire is drawn only
 * in the scenario "Two servers, two labels". Badges stay under 24 characters.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Client", position: [-10, 0, 7] },
    {
      id: "browser-cache",
      kind: "cache",
      label: "Browser cache",
      role: "Private cache",
      position: [-5.25, 0, 3.75],
    },
    {
      id: "mia",
      kind: "client",
      label: "Mia’s browser",
      role: "Client",
      labelPlacement: "below",
      position: [-2, 0, 9],
    },
    { id: "cdn", kind: "cache", label: "CDN", role: "Shared cache", position: [0, 0, 0] },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Origin server",
      position: [2.25, 0, -5.75],
    },
    {
      id: "server-2",
      kind: "service",
      label: "Shop server 2",
      role: "Origin server",
      labelPlacement: "below",
      position: [6.25, 0, -1.75],
    },
    { id: "db", kind: "database", label: "Products DB", role: "Database", position: [8, 0, -8] },
  ],
  connections: [
    { id: "kai-cache", from: "kai", to: "browser-cache" },
    { id: "cache-cdn", from: "browser-cache", to: "cdn" },
    { id: "mia-cdn", from: "mia", to: "cdn" },
    { id: "cdn-server", from: "cdn", to: "server" },
    { id: "server-db", from: "server", to: "db" },
    // Scenario "Two servers, two labels" only: the CDN takes turns between two servers.
    { id: "cdn-server-2", from: "cdn", to: "server-2", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** Kai's request all the way to a Shop server, through his browser cache and the CDN. */
const kaiToServer = (message: string, origin = "cdn-server"): Beat[] => [
  hop("kai-cache", message, "request"),
  hop("cache-cdn", message, "request"),
  hop(origin, message, "request"),
];

/** A Shop server's answer all the way back to Kai. */
const serverToKai = (message: string, flow: FlowKind = "response", origin = "cdn-server") => [
  hop(origin, message, flow, true),
  hop("cache-cdn", message, flow, true),
  hop("kai-cache", message, flow, true),
];

/** Mia's request to the Shop server, through the CDN. */
const miaToServer = (message: string): Beat[] => [
  hop("mia-cdn", message, "request"),
  hop("cdn-server", message, "request"),
];

/** The Shop server's answer back to Mia. */
const serverToMia = (message: string, flow: FlowKind = "response"): Beat[] => [
  hop("cdn-server", message, flow, true),
  hop("mia-cdn", message, flow, true),
];

/** The Shop server asks the Products DB something; `shown` is the DB's new badge. */
const askDb = (question: string, answer: string, shown?: string): Beat[] => [
  hop("server-db", question, "request"),
  work("db", 0.3),
  ...(shown ? [status("db", "info", badge(shown))] : []),
  hop("server-db", answer, "response", true),
];

// ----- Chapter 1: A label for each version ------------------------------------------------------------

function stickerOnEveryVersion(): Beat[] {
  return [
    ...kaiToServer("get-42"),
    ...askDb("read-row", "row-v7", "kettle-v7"),
    work("server", 0.3),
    status("server", "info", badge("etag-v7-strong")),
    ...serverToKai("ok-v7"),
    status("browser-cache", "info", badge("kept-v7")),
    wait(1.2),
    status("server", "info", badge("weak-same-meaning")),
    wait(1.8),
  ];
}

function stillTheSame(): Beat[] {
  return [
    status("browser-cache", "warning", badge("stale-10-min")),
    wait(1),
    hop("kai-cache", "get-42", "request"),
    status("browser-cache", "info", badge("inm-v7")),
    hop("cache-cdn", "inm-v7", "request"),
    hop("cdn-server", "inm-v7", "request"),
    work("server", 0.4),
    status("server", "info", badge("v7-matches-304")),
    hop("cdn-server", "not-modified-v7", "response", true),
    hop("cache-cdn", "not-modified-v7", "response", true),
    status("browser-cache", "info", badge("304-fresh")),
    hop("kai-cache", "ok-v7", "response", true),
    wait(1.2),
    // The price changes; the next check gets the new copy.
    work("db", 0.4),
    status("db", "info", badge("price-changed-v8")),
    status("server", null),
    wait(0.8),
    hop("kai-cache", "get-42", "request"),
    hop("cache-cdn", "inm-v7", "request"),
    hop("cdn-server", "inm-v7", "request"),
    ...askDb("read-version", "version-8"),
    status("server", "info", badge("v7-not-v8-200")),
    hop("cdn-server", "ok-v8", "response", true),
    hop("cache-cdn", "ok-v8", "response", true),
    status("browser-cache", "info", badge("new-copy-v8")),
    hop("kai-cache", "ok-v8", "response", true),
    wait(1.6),
  ];
}

function makingTheLabel(): Beat[] {
  return [
    ...kaiToServer("get-42"),
    ...askDb("read-version", "version-8", "version-column"),
    work("server", 0.3),
    status("server", "info", badge("from-db-v8")),
    wait(1.2),
    work("server", 0.4),
    status("server", "info", badge("or-hash")),
    wait(1.2),
    status("server", "info", badge("or-file-time")),
    wait(1),
    ...serverToKai("ok-v8"),
    wait(1.4),
  ];
}

// ----- Chapter 2: Labels on the way --------------------------------------------------------------

function compressedCopies(): Beat[] {
  return [
    status("kai", "info", badge("accepts-br")),
    wait(0.6),
    ...kaiToServer("get-br"),
    work("server", 0.4),
    status("server", "info", badge("br-body")),
    ...serverToKai("ok-br"),
    status("browser-cache", "info", badge("vary-encoding")),
    wait(1.2),
    status("server", "info", badge("plain-body")),
    wait(1.2),
    work("server", 0.3),
    status("server", "info", badge("nginx-weak")),
    wait(1.8),
  ];
}

function cdnChecksToo(): Beat[] {
  return [
    status("server", "info", badge("cdn-may-keep")),
    wait(1),
    status("mia", "info", badge("asks-for-42")),
    hop("mia-cdn", "get-42", "request"),
    work("cdn", 0.3, { tone: "warning" }),
    status("cdn", "warning", badge("cdn-stale-asks")),
    hop("cdn-server", "inm-v8", "request"),
    work("server", 0.3),
    status("server", "info", badge("v8-matches-304")),
    hop("cdn-server", "not-modified-v8", "response", true),
    status("cdn", "info", badge("fresh-mia-200")),
    hop("mia-cdn", "ok-v8", "response", true),
    status("mia", "info", badge("200-from-cdn")),
    wait(1.2),
    // Kai's browser cache checks its own copy; the CDN answers.
    hop("kai-cache", "get-42", "request"),
    status("browser-cache", "info", badge("inm-v8")),
    hop("cache-cdn", "inm-v8", "request"),
    work("cdn", 0.4),
    status("cdn", "info", badge("cdn-304-itself")),
    hop("cache-cdn", "not-modified-v8", "response", true),
    hop("kai-cache", "ok-v8", "response", true),
    wait(1.6),
  ];
}

function whatTheFrontEndSees(): Beat[] {
  return [
    // fetch() and a stale copy: a 304 on the wire, a 200 in the code.
    hop("kai-cache", "fetch-plain", "request"),
    hop("cache-cdn", "inm-v8", "request"),
    work("cdn", 0.3),
    hop("cache-cdn", "not-modified-v8", "response", true),
    status("browser-cache", "info", badge("304-on-wire")),
    hop("kai-cache", "seen-200", "response", true),
    status("kai", "info", badge("fetch-saw-200")),
    wait(1.4),
    // The code sends If-None-Match itself.
    hop("kai-cache", "fetch-own-inm", "request"),
    hop("cache-cdn", "inm-v8", "request"),
    work("cdn", 0.3),
    hop("cache-cdn", "not-modified-v8", "response", true),
    hop("kai-cache", "seen-304", "response", true),
    status("kai", "info", badge("own-inm-304")),
    wait(1.4),
    // From another origin: the label is hidden until the server exposes it.
    ...kaiToServer("x-origin-get"),
    ...serverToKai("x-origin-hidden"),
    status("kai", "warning", badge("etag-null")),
    wait(1),
    work("server", 0.3),
    status("server", "info", badge("expose-etag")),
    ...kaiToServer("x-origin-get"),
    ...serverToKai("x-origin-exposed"),
    status("kai", "info", badge("etag-readable")),
    wait(1.6),
  ];
}

// ----- Chapter 3: Writing safely --------------------------------------------------------------------

function twoEditors(): Beat[] {
  return [
    status("kai", "info", badge("editing-v8")),
    status("mia", "info", badge("editing-v8")),
    wait(1),
    // Kai saves first.
    status("kai", "info", badge("put-if-match-v8")),
    ...kaiToServer("put-kai"),
    work("server", 0.3),
    status("server", "info", badge("v8-matches-saved")),
    ...askDb("update-v9", "updated-v9", "price-3500-v9"),
    ...serverToKai("ok-v9"),
    wait(0.8),
    // Mia saves with the same, old label.
    status("mia", "info", badge("put-if-match-v8")),
    ...miaToServer("put-mia"),
    work("server", 0.4, { tone: "warning" }),
    status("server", "warning", badge("v8-not-v9-412")),
    ...serverToMia("failed-412", "error"),
    status("mia", "warning", badge("412-changed")),
    wait(1.8),
  ];
}

function rulesForWriters(): Beat[] {
  return [
    // A write without a label is refused.
    status("kai", "warning", badge("put-no-if-match")),
    ...kaiToServer("put-no-check"),
    work("server", 0.4, { tone: "warning" }),
    status("server", "warning", badge("no-if-match-428")),
    ...serverToKai("required-428", "error"),
    wait(1),
    // Mia reloads, reapplies her change and saves with the new label.
    status("server", null),
    ...miaToServer("get-42"),
    ...askDb("read-row", "row-v9"),
    ...serverToMia("ok-v9"),
    status("mia", "info", badge("reloads-v9")),
    wait(1),
    status("mia", "info", badge("put-if-match-v9")),
    ...miaToServer("put-mia-v9"),
    work("server", 0.3),
    status("server", "info", badge("v9-matches-saved")),
    ...askDb("update-v10", "updated-v10", "steel-kettle-v10"),
    ...serverToMia("ok-v10"),
    status("mia", "info", badge("saved-v10")),
    wait(1.8),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

/** Server 1 and Server 2 by their wires from the CDN. */
const ORIGIN = { server: "cdn-server", "server-2": "cdn-server-2" } as const;

function differentLabels(): Beat[] {
  // Each check carries the label from the other server, so it never matches.
  const checks: Beat[] = [];
  for (let n = 1; n <= 3; n += 1) {
    const to = n % 2 === 1 ? "server-2" : "server";
    const sent = n % 2 === 1 ? "inm-a1" : "inm-c7";
    const back = n % 2 === 1 ? "ok-img-c7" : "ok-img-a1";
    checks.push(
      ...kaiToServer(sent, ORIGIN[to]),
      work(to, 0.3, { tone: "warning" }),
      status(to, "warning", badge("no-match-200")),
      ...serverToKai(back, "response", ORIGIN[to]),
      status("browser-cache", "warning", badge("full-download", n)),
      wait(0.3),
      status(to, null),
    );
  }
  return [
    status("server", "info", badge("time-size-a1")),
    status("server-2", "info", badge("time-size-c7")),
    wait(1),
    // The first download comes from Shop server 1.
    ...kaiToServer("get-img"),
    ...serverToKai("ok-img-a1"),
    status("browser-cache", "info", badge("inm-a1")),
    wait(0.8),
    ...checks,
    status("server", "info", badge("time-size-a1")),
    status("server-2", "info", badge("time-size-c7")),
    wait(1.6),
  ];
}

function labelByContent(): Beat[] {
  return [
    work("server", 0.3),
    work("server-2", 0.3),
    status("server", "info", badge("hash-3f9a")),
    status("server-2", "info", badge("hash-3f9a")),
    wait(1),
    ...kaiToServer("inm-hash", ORIGIN["server-2"]),
    work("server-2", 0.3),
    status("server-2", "info", badge("3f9a-matches-304")),
    hop("cdn-server-2", "not-modified-img", "response", true),
    hop("cache-cdn", "not-modified-img", "response", true),
    status("browser-cache", "info", badge("304-nothing")),
    hop("kai-cache", "img-from-cache", "response", true),
    wait(1.8),
  ];
}

function nobodyChecks(): Beat[] {
  return [
    status("kai", "info", badge("put-3500-no-check")),
    ...kaiToServer("put-kai-no-check"),
    ...askDb("update-blind-kai", "updated", "price-3500-saved"),
    ...serverToKai("ok-saved"),
    wait(0.8),
    // Mia's form sends the whole product, old price included.
    status("mia", "warning", badge("put-old-no-check")),
    ...miaToServer("put-mia-no-check"),
    hop("server-db", "update-blind-mia", "error"),
    work("db", 0.4, { tone: "error" }),
    status("db", "error", badge("price-3700-again")),
    hop("server-db", "updated", "response", true),
    ...serverToMia("ok-saved"),
    status("kai", "error", badge("kai-change-lost")),
    wait(2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const KAI_PATH = ["kai", "browser-cache", "cdn", "server"];
const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all seven parts. Shop server 2's wire appears only while used. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const etagModule: LearningModule = {
  id: "etag",
  layout,
  chapters: [{ id: "label" }, { id: "on-the-way" }, { id: "writing" }],
  steps: [
    {
      id: "sticker-on-every-version",
      chapterId: "label",
      scene: scene([...KAI_PATH, "db"], stickerOnEveryVersion()),
    },
    { id: "still-the-same", chapterId: "label", scene: scene([...KAI_PATH, "db"], stillTheSame()) },
    {
      id: "making-the-label",
      chapterId: "label",
      scene: scene([...KAI_PATH, "db"], makingTheLabel()),
    },
    {
      id: "compressed-copies",
      chapterId: "on-the-way",
      scene: scene(KAI_PATH, compressedCopies()),
    },
    {
      id: "cdn-checks-too",
      chapterId: "on-the-way",
      scene: scene([...KAI_PATH, "mia"], cdnChecksToo()),
    },
    {
      id: "what-the-front-end-sees",
      chapterId: "on-the-way",
      scene: scene(KAI_PATH, whatTheFrontEndSees()),
    },
    {
      id: "two-editors",
      chapterId: "writing",
      scene: scene(
        ALL.filter((id) => id !== "server-2"),
        twoEditors(),
      ),
    },
    {
      id: "rules-for-writers",
      chapterId: "writing",
      scene: scene(
        ALL.filter((id) => id !== "server-2"),
        rulesForWriters(),
      ),
    },
  ],
  scenarios: [
    {
      id: "two-servers",
      branchesFromStepId: "making-the-label",
      steps: [
        { id: "different-labels", scene: scene([...KAI_PATH, "server-2"], differentLabels()) },
        { id: "label-by-content", scene: scene([...KAI_PATH, "server-2"], labelByContent()) },
      ],
    },
    {
      id: "last-write-wins",
      branchesFromStepId: "two-editors",
      steps: [
        {
          id: "nobody-checks",
          scene: scene(
            ALL.filter((id) => id !== "server-2"),
            nobodyChecks(),
          ),
        },
      ],
    },
  ],
};
