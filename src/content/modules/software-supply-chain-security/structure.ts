import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Software Supply Chain Security, a cake and its ingredients: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/software-supply-chain-security.md (approved
 * 2026-12-08). The text lives in ./text (server only). Playback compresses time.
 *
 * The package author, the registry, the build server and Ana's browser stand in a line, with the
 * developer's laptop above and the attacker below. Bad code travels in red: how far does it get?
 * Badges stay under about 24 characters, because the laptop's wires pass close to two of them.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "author",
      kind: "client",
      label: "Package author",
      role: "Maintainer",
      position: [-6.75, 0, 6.75],
    },
    {
      id: "registry",
      kind: "database",
      label: "Package registry",
      role: "npm",
      position: [-2.5, 0, 2.5],
    },
    { id: "build", kind: "service", label: "Build server", role: "CI", position: [2.5, 0, -2.5] },
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [6.75, 0, -6.75],
    },
    {
      id: "laptop",
      kind: "client",
      label: "Developer’s laptop",
      role: "The shop’s team",
      position: [-5, 0, -5],
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "Outside",
      position: [5, 0, 5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "author-registry", from: "author", to: "registry" },
    { id: "registry-build", from: "registry", to: "build" },
    { id: "build-browser", from: "build", to: "browser" },
    { id: "registry-laptop", from: "registry", to: "laptop" },
    { id: "laptop-build", from: "laptop", to: "build" },
    { id: "attacker-registry", from: "attacker", to: "registry" },
    { id: "build-attacker", from: "build", to: "attacker", hidden: true },
    { id: "attacker-browser", from: "attacker", to: "browser", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

type Fetcher = "build" | "laptop";

/** The build server or the laptop asks the registry, and gets one package. Red if it's bad. */
const fetches = (who: Fetcher, request: string, answer: string, flow: FlowKind = "response") => [
  hop(`registry-${who}`, request, "request", true),
  work("registry", 0.2),
  hop(`registry-${who}`, answer, flow),
];

/** One package is asked for, and three arrive, close behind each other. */
const fetchesAll = (who: Fetcher, request: string): Beat[] => [
  hop(`registry-${who}`, request, "request", true),
  work("registry", 0.2),
  send(`registry-${who}`, "response", { message: "pkg-icing", duration: HOP, next: 0.3 }),
  send(`registry-${who}`, "response", { message: "pkg-cream", duration: HOP, next: 0.3 }),
  hop(`registry-${who}`, "pkg-sugar", "response"),
];

/** The build server builds the shop, and Ana's browser gets it. */
const delivers = (page = "page", flow: FlowKind = "response"): Beat[] => [
  work("build", 0.5, flow === "error" ? { tone: "error" } : {}),
  hop("build-browser", page, flow),
];

// ----- Chapter 1: What's in the cake? --------------------------------------------------------------

function manyCooks(): Beat[] {
  return [
    status("laptop", "info", badge("asks-1")),
    wait(0.8),
    ...fetchesAll("laptop", "ask-icing"),
    status("laptop", "info", badge("gets-3")),
    wait(1.2),
    hop("laptop-build", "recipe", "request"),
    ...fetchesAll("build", "ask-icing"),
    ...delivers(),
    status("browser", "info", badge("shop-ok")),
    wait(1.6),
  ];
}

function badIngredient(): Beat[] {
  return [
    status("author", "error", badge("account-stolen")),
    wait(1.2),
    hop("attacker-registry", "pkg-bad", "error"),
    status("registry", "warning", badge("new-143")),
    wait(1),
    ...fetches("build", "ask-range", "pkg-bad", "error"),
    status("build", "error", badge("takes-143")),
    wait(1),
    ...delivers("page-bad", "error"),
    status("browser", "error", badge("bad-inside")),
    wait(1.6),
  ];
}

function lookAlikeJar(): Beat[] {
  return [
    hop("attacker-registry", "pkg-lookalike", "error"),
    status("registry", "warning", badge("new-icng")),
    wait(0.8),
    status("laptop", "warning", badge("mistyped")),
    wait(1),
    ...fetches("laptop", "ask-lookalike", "pkg-lookalike", "error"),
    status("laptop", "error", badge("wrong-package")),
    wait(2),
    // Second try, with the name copied.
    work("laptop", 0.5),
    status("laptop", "info", badge("name-checked")),
    wait(0.8),
    ...fetches("laptop", "ask-icing", "pkg-icing"),
    wait(1.6),
  ];
}

// ----- Chapter 2: At the kitchen door ----------------------------------------------------------------

function sealedList(): Beat[] {
  return [
    status("laptop", "info", badge("list-seal")),
    wait(0.8),
    hop("laptop-build", "lockfile", "request"),
    wait(0.4),
    hop("attacker-registry", "pkg-bad", "error"),
    status("registry", "warning", badge("new-143")),
    wait(0.8),
    ...fetches("build", "ask-exact", "pkg-icing"),
    work("build", 0.4),
    status("build", "info", badge("seal-fits")),
    wait(0.8),
    ...delivers(),
    status("browser", "info", badge("shop-ok")),
    wait(1.4),
    // The same version, but a changed file.
    status("registry", null),
    status("build", null),
    ...fetches("build", "ask-exact", "pkg-changed", "error"),
    work("build", 0.4, { tone: "warning" }),
    status("build", "warning", badge("seal-broken")),
    wait(1.8),
  ];
}

function keysInTheKitchen(): Beat[] {
  return [
    ...fetches("build", "ask-bad", "pkg-bad", "error"),
    work("build", 0.5, { tone: "error" }),
    status("build", "error", badge("script-runs")),
    wait(1.2),
    hop("build-attacker", "secret", "error"),
    status("attacker", "error", badge("has-key")),
    wait(2),
    // No scripts, no secrets, and a new key.
    work("build", 0.6),
    status("build", "info", badge("scripts-off")),
    status("attacker", null),
    wait(1),
    ...fetches("build", "ask-bad", "pkg-bad", "error"),
    work("build", 0.4),
    wait(0.6),
    hop("build-attacker", "old-key", "request", true),
    hop("build-attacker", "key-refused", "response"),
    status("attacker", "info", badge("gets-nothing")),
    wait(1.6),
  ];
}

function notTooNew(): Beat[] {
  return [
    // Nobody knows yet that it's bad, so it isn't red.
    hop("author-registry", "pkg-bad", "request"),
    status("registry", "warning", badge("hour-old")),
    wait(0.8),
    status("laptop", "info", badge("waits")),
    wait(1.8),
    work("registry", 0.5, { tone: "error" }),
    status("registry", "info", badge("removed")),
    wait(1.8),
    // An old package has a hole.
    hop("registry-laptop", "advisory-cream", "request"),
    status("laptop", "warning", badge("hole-cream")),
    wait(1.4),
    ...fetches("laptop", "ask-cream", "pkg-cream-fixed"),
    status("laptop", null),
    hop("laptop-build", "lockfile-new", "request"),
    ...fetches("build", "ask-cream", "pkg-cream-fixed"),
    ...delivers(),
    status("browser", "info", badge("fixed")),
    wait(1.6),
  ];
}

// ----- Chapter 3: Out of the kitchen -----------------------------------------------------------------

function whoMadeThis(): Beat[] {
  return [
    work("author", 0.5),
    status("author", "info", badge("own-ci")),
    wait(0.8),
    hop("author-registry", "pkg-labelled", "request"),
    status("registry", "info", badge("label")),
    wait(1),
    ...fetches("build", "ask-labelled", "pkg-labelled"),
    work("build", 0.4),
    status("build", "info", badge("label-fits")),
    wait(1.6),
    // A stolen token doesn't help any more.
    hop("attacker-registry", "token-publish", "error"),
    work("registry", 0.4, { tone: "warning" }),
    status("registry", "info", badge("token-refused")),
    hop("attacker-registry", "publish-refused", "response", true),
    wait(1.6),
  ];
}

function listOnTheBox(): Beat[] {
  return [
    ...fetchesAll("build", "ask-icing"),
    work("build", 0.4),
    status("build", "info", badge("list-3")),
    wait(0.8),
    ...delivers(),
    wait(1.4),
    // Weeks later.
    status("registry", "warning", badge("hole-sugar")),
    wait(1),
    hop("registry-laptop", "advisory-sugar", "request"),
    work("laptop", 0.5),
    status("laptop", "info", badge("two-of-20")),
    wait(1.6),
    hop("laptop-build", "lockfile-new", "request"),
    ...fetches("build", "ask-sugar", "pkg-sugar-fixed"),
    ...delivers(),
    status("browser", "info", badge("fixed")),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function sealInThePage(): Beat[] {
  return [
    status("attacker", "warning", badge("new-owner")),
    wait(0.8),
    hop("build-browser", "page-script", "response"),
    hop("attacker-browser", "ask-script", "request", true),
    hop("attacker-browser", "script-changed", "error"),
    status("browser", "error", badge("changed-runs")),
    wait(2),
    // With the hash in the page.
    work("build", 0.5),
    status("build", "info", badge("adds-seal")),
    status("browser", null),
    wait(0.8),
    hop("build-browser", "page-seal", "response"),
    hop("attacker-browser", "ask-script", "request", true),
    hop("attacker-browser", "script-changed", "error"),
    work("browser", 0.4, { tone: "warning" }),
    status("browser", "info", badge("seal-blocked")),
    wait(1.6),
  ];
}

function yesterdaysTool(): Beat[] {
  return [
    status("build", "info", badge("tool-v4")),
    wait(1.2),
    hop("build-attacker", "tool-moved", "error", true),
    work("build", 0.5, { tone: "error" }),
    status("build", "error", badge("other-tool")),
    wait(1.2),
    hop("build-attacker", "secret", "error"),
    status("attacker", "error", badge("has-key")),
    wait(2),
    // Named by its fingerprint, and a new key.
    work("build", 0.6),
    status("build", "info", badge("tool-exact")),
    status("attacker", null),
    wait(1),
    hop("build-attacker", "tool-moved", "error", true),
    hop("build-attacker", "tool-refused", "response"),
    status("attacker", "info", badge("gets-nothing")),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const SHOP = ["registry", "laptop", "build", "browser"];

export const softwareSupplyChainSecurityModule: LearningModule = {
  id: "software-supply-chain-security",
  layout,
  chapters: [{ id: "whats-in-it" }, { id: "kitchen-door" }, { id: "out-of-kitchen" }],
  steps: [
    { id: "many-cooks", chapterId: "whats-in-it", scene: scene(SHOP, manyCooks()) },
    {
      id: "bad-ingredient",
      chapterId: "whats-in-it",
      scene: scene(["author", "attacker", "registry", "build", "browser"], badIngredient()),
    },
    {
      id: "look-alike-jar",
      chapterId: "whats-in-it",
      scene: scene(["attacker", "registry", "laptop"], lookAlikeJar()),
    },
    {
      id: "sealed-list",
      chapterId: "kitchen-door",
      scene: scene([...SHOP, "attacker"], sealedList()),
    },
    {
      id: "keys-in-kitchen",
      chapterId: "kitchen-door",
      scene: scene(["registry", "build", "attacker"], keysInTheKitchen()),
    },
    {
      id: "not-too-new",
      chapterId: "kitchen-door",
      scene: scene(["author", ...SHOP], notTooNew()),
    },
    {
      id: "who-made-this",
      chapterId: "out-of-kitchen",
      scene: scene(["author", "registry", "build", "attacker"], whoMadeThis()),
    },
    { id: "list-on-box", chapterId: "out-of-kitchen", scene: scene(SHOP, listOnTheBox()) },
  ],
  scenarios: [
    {
      id: "someone-elses-script",
      branchesFromStepId: "sealed-list",
      steps: [
        {
          id: "seal-in-page",
          scene: scene(["attacker", "build", "browser"], sealInThePage()),
        },
      ],
    },
    {
      id: "borrowed-tool",
      branchesFromStepId: "keys-in-kitchen",
      steps: [{ id: "yesterdays-tool", scene: scene(["build", "attacker"], yesterdaysTool()) }],
    },
  ],
};
