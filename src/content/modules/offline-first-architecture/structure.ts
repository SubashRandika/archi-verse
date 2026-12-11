import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Offline-First Architecture, the notebook and the post: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/offline-first-architecture.md (approved
 * 2026-12-11). The text lives in ./text (server only). Playback compresses time.
 *
 * Kai's app, the local database, the outbox and Sync are all on Kai's phone; the Shop server is
 * on the right, with Mia's app under it. Two wires appear only when a step uses them: Kai's app
 * straight to the Shop server (step 1), and Sync to the database (step 6). They cross, so no
 * step uses both.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "app",
      kind: "mobile",
      label: "Kai’s app",
      role: "On Kai’s phone",
      position: [-7.5, 0, 10.5],
    },
    {
      id: "db",
      kind: "database",
      label: "Local database",
      role: "On Kai’s phone",
      position: [-9.0, 0, -2.0],
    },
    {
      id: "outbox",
      kind: "document",
      label: "Outbox",
      role: "On Kai’s phone",
      position: [1.5, 0, 8.5],
      labelPlacement: "below",
    },
    {
      id: "sync",
      kind: "gateway",
      label: "Sync",
      role: "On Kai’s phone",
      position: [7.0, 0, 2.0],
      labelPlacement: "below",
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "The shop’s stock",
      position: [6.5, 0, -9.5],
    },
    {
      id: "mia",
      kind: "mobile",
      label: "Mia’s app",
      role: "On Mia’s phone",
      position: [11.5, 0, -3.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "app-db", from: "app", to: "db" },
    { id: "app-server", from: "app", to: "server", hidden: true },
    { id: "app-outbox", from: "app", to: "outbox" },
    { id: "outbox-sync", from: "outbox", to: "sync" },
    { id: "sync-server", from: "sync", to: "server" },
    { id: "sync-db", from: "sync", to: "db", hidden: true },
    { id: "server-mia", from: "server", to: "mia" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** The same beats with faster packets, for the scenarios: they have more trips to show. */
const quick = (beats: Beat[]): Beat[] =>
  beats.map((beat) =>
    beat.type === "packet" && beat.duration ? { ...beat, duration: beat.duration * 0.65 } : beat,
  );

/** There's no signal: Sync can't reach the Shop server. */
const noSignal = (): Beat => link("sync-server", "broken");

/** One transaction: the new number goes in the database, and its letter in the outbox. */
const writeBoth = (count: string, letter: string): Beat[] => [
  send("app-db", "request", { message: count, duration: HOP, next: 0 }),
  hop("app-outbox", letter),
];

/** Sync takes a letter, and posts it to the Shop server. */
const post = (letter: string, request: string): Beat[] => [
  hop("outbox-sync", letter),
  hop("sync-server", request),
  work("server", 0.3),
];

/** The Shop server has got it, so the letter leaves the outbox. */
const gotIt = (answer: string): Beat[] => [
  hop("sync-server", answer, "response", true),
  hop("outbox-sync", "remove", "response", true),
];

/** Kai's change, all the way to the Shop server. */
const fromKai = (message: string): Beat[] => [
  hop("app-outbox", message),
  hop("outbox-sync", message),
  hop("sync-server", message),
  work("server", 0.3),
];

// ----- Chapter 1: Write it down here first --------------------------------------------------------

function noSignalNoWork(): Beat[] {
  return [
    work("app", 0.4),
    status("app", "info", badge("three-mugs")),
    wait(1),
    link("app-server", "broken"),
    work("server", 0.4, { tone: "error" }),
    status("server", "error", badge("unreachable")),
    wait(0.5),
    send("app-server", "request", { message: "save-now", duration: 0.8, lost: true }),
    status("app", "warning", badge("saving")),
    work("app", 1.2, { tone: "warning" }),
    work("app", 1.2, { tone: "warning" }),
    work("app", 0.4, { tone: "error" }),
    status("app", "error", badge("count-lost")),
    wait(1.8),
  ];
}

function notebook(): Beat[] {
  return [
    work("app", 0.4),
    status("app", "info", badge("three-mugs")),
    wait(1),
    hop("app-db", "put-mugs"),
    work("db", 0.2),
    status("db", "info", badge("mugs-13")),
    hop("app-db", "saved", "response", true),
    status("app", "info", badge("saved-7")),
    wait(1),
    status("server", "info", badge("not-asked")),
    wait(1.8),
  ];
}

function theOutbox(): Beat[] {
  return [
    work("app", 0.4),
    ...writeBoth("put-mugs", "letter-mugs"),
    status("db", "info", badge("mugs-13")),
    status("outbox", "info", badge("one-letter")),
    wait(1.6),
    work("app", 0.4),
    ...writeBoth("put-plates", "letter-plates"),
    work("db", 0.2),
    status("outbox", "info", badge("letters", 2)),
    wait(0.8),
    status("app", "info", badge("not-sent")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Get it there safely -------------------------------------------------------------

function postGoes(): Beat[] {
  return [
    status("outbox", "info", badge("letters", 2)),
    wait(0.6),
    work("sync", 0.4),
    status("sync", "info", badge("oldest-first")),
    wait(0.6),
    ...post("letter-mugs", "post-mugs"),
    status("server", "info", badge("got-mugs")),
    wait(0.4),
    ...gotIt("ok-mugs"),
    status("outbox", "info", badge("one-letter")),
    wait(0.8),
    ...post("letter-plates", "post-plates"),
    ...gotIt("ok-plates"),
    status("outbox", "info", badge("empty")),
    wait(0.4),
    status("app", "info", badge("all-sent")),
    wait(1.8),
  ];
}

function postedTwice(): Beat[] {
  return [
    status("outbox", "info", badge("one-letter")),
    wait(0.4),
    ...post("letter-mugs", "post-mugs"),
    status("server", "info", badge("got-mugs")),
    wait(1),
    // The answer gets lost.
    send("sync-server", "response", { message: "ok-mugs", duration: 0.7, back: true, lost: true }),
    work("sync", 0.8, { tone: "warning" }),
    status("sync", "warning", badge("send-again")),
    wait(1),
    hop("sync-server", "post-mugs"),
    work("server", 0.3),
    status("server", "info", badge("seen-it")),
    wait(0.8),
    ...gotIt("ok-again"),
    status("sync", null),
    status("outbox", "info", badge("empty")),
    wait(1.8),
  ];
}

function whatMissed(): Beat[] {
  return [
    work("mia", 0.4),
    status("mia", "info", badge("plates-removed")),
    hop("server-mia", "delete-plates", "request", true),
    work("server", 0.3),
    wait(0.6),
    status("db", "warning", badge("plates-here")),
    wait(1.4),
    work("sync", 0.3),
    status("sync", "info", badge("since-41")),
    wait(0.4),
    hop("sync-server", "get-changes"),
    work("server", 0.3),
    status("server", "info", badge("two-changes")),
    wait(0.6),
    hop("sync-server", "ok-changes", "response", true),
    hop("sync-db", "put-changes"),
    work("db", 0.3),
    status("db", "info", badge("up-to-date")),
    wait(1.8),
  ];
}

// ----- Chapter 3: In a real app -------------------------------------------------------------------

function twoPeople(): Beat[] {
  return [
    work("app", 0.3),
    status("app", "info", badge("kai-total")),
    wait(0.4),
    work("mia", 0.3),
    status("mia", "info", badge("mia-total")),
    wait(0.8),
    ...fromKai("total-12"),
    hop("server-mia", "total-15", "request", true),
    work("server", 0.4, { tone: "error" }),
    status("server", "error", badge("should-17")),
    wait(2),
    // Again, but with what each of them found.
    status("server", null),
    status("app", "info", badge("plus-2")),
    status("mia", "info", badge("plus-5")),
    wait(0.8),
    ...fromKai("add-2"),
    hop("server-mia", "add-5", "request", true),
    work("server", 0.3),
    status("server", "info", badge("seventeen")),
    wait(1.8),
  ];
}

function whatOffline(): Beat[] {
  return [
    noSignal(),
    wait(0.4),
    hop("app-db", "read-stock"),
    work("db", 0.2),
    hop("app-db", "stock-list", "response", true),
    status("db", "info", badge("list-works")),
    wait(0.8),
    work("app", 0.3),
    ...writeBoth("put-mugs", "letter-mugs"),
    status("outbox", "info", badge("sent-later")),
    wait(1),
    work("app", 0.4, { tone: "warning" }),
    status("server", "warning", badge("needs-signal")),
    wait(0.8),
    status("app", "warning", badge("pay-upstairs")),
    wait(1.8),
  ];
}

// ----- Scenario: the letter that blocks the post --------------------------------------------------

/** The Shop server refuses the letter for the missing shelf. */
const refuse = (): Beat[] => [
  hop("sync-server", "post-shelf"),
  work("server", 0.3, { tone: "error" }),
  hop("sync-server", "refused", "error", true),
];

function badLetter(): Beat[] {
  return quick([
    status("outbox", "info", badge("letters", 4)),
    wait(0.8),
    ...post("letter-mugs", "post-mugs"),
    ...gotIt("ok-mugs"),
    status("outbox", "info", badge("letters", 3)),
    wait(0.6),
    hop("outbox-sync", "letter-shelf"),
    ...refuse(),
    status("server", "error", badge("no-shelf")),
    wait(0.8),
    status("sync", "warning", badge("again")),
    work("sync", 0.5, { tone: "warning" }),
    ...refuse(),
    work("sync", 0.5, { tone: "warning" }),
    ...refuse(),
    work("outbox", 0.4, { tone: "error" }),
    status("outbox", "error", badge("stuck")),
    wait(2),
  ]);
}

function putAside(): Beat[] {
  return quick([
    status("outbox", "info", badge("letters", 4)),
    wait(0.6),
    ...post("letter-mugs", "post-mugs"),
    ...gotIt("ok-mugs"),
    hop("outbox-sync", "letter-shelf"),
    ...refuse(),
    status("sync", "info", badge("put-aside")),
    wait(0.8),
    hop("outbox-sync", "aside", "error", true),
    status("outbox", "warning", badge("needs-help")),
    wait(0.4),
    ...post("letter-plates", "post-plates"),
    ...gotIt("ok-plates"),
    ...post("letter-forks", "post-forks"),
    ...gotIt("ok-forks"),
    status("server", "info", badge("got-letters", 3)),
    wait(0.8),
    work("app", 0.3, { tone: "warning" }),
    status("app", "warning", badge("check-one")),
    wait(1.8),
  ]);
}

// ----- Scenario: the morning that vanished --------------------------------------------------------

function allGone(): Beat[] {
  return quick([
    noSignal(),
    ...writeBoth("put-mugs", "letter-mugs"),
    ...writeBoth("put-plates", "letter-plates"),
    ...writeBoth("put-mugs", "letter-mugs"),
    ...writeBoth("put-plates", "letter-plates"),
    status("outbox", "info", badge("letters", 40)),
    wait(2),
    // Kai clears the browser's data.
    work("app", 0.5, { tone: "error" }),
    work("db", 0.4, { tone: "error" }),
    status("db", "error", badge("all-gone")),
    work("outbox", 0.4, { tone: "error" }),
    status("outbox", "error", badge("all-gone")),
    wait(1),
    status("server", "warning", badge("heard-nothing")),
    wait(1.8),
  ]);
}

function inTheTray(): Beat[] {
  return quick([
    status("outbox", "info", badge("letters", 40)),
    wait(0.8),
    ...post("letter-mugs", "post-mugs"),
    ...gotIt("ok-mugs"),
    ...post("letter-plates", "post-plates"),
    ...gotIt("ok-plates"),
    status("server", "info", badge("got-letters", 38)),
    status("outbox", "info", badge("letters", 2)),
    wait(1),
    hop("app-db", "persist"),
    status("db", "info", badge("keep-this")),
    wait(1),
    // Kai tries to sign out.
    work("app", 0.4, { tone: "warning" }),
    status("app", "warning", badge("two-not-sent")),
    wait(1.8),
  ]);
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
/** Everything on Kai's phone, and the Shop server. */
const KAI = ["app", "db", "outbox", "sync", "server"];

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const offlineFirstArchitectureModule: LearningModule = {
  id: "offline-first-architecture",
  layout,
  chapters: [{ id: "write-here" }, { id: "get-there" }, { id: "real-app" }],
  steps: [
    {
      id: "no-signal",
      chapterId: "write-here",
      scene: scene(["app", "server"], noSignalNoWork()),
    },
    { id: "notebook", chapterId: "write-here", scene: scene(["app", "db", "server"], notebook()) },
    {
      id: "the-outbox",
      chapterId: "write-here",
      scene: scene(["app", "db", "outbox"], theOutbox()),
    },
    { id: "post-goes", chapterId: "get-there", scene: scene(KAI, postGoes()) },
    {
      id: "posted-twice",
      chapterId: "get-there",
      scene: scene(["outbox", "sync", "server"], postedTwice()),
    },
    {
      id: "what-missed",
      chapterId: "get-there",
      scene: scene(["db", "sync", "server", "mia"], whatMissed()),
    },
    {
      id: "two-people",
      chapterId: "real-app",
      scene: scene(["app", "outbox", "sync", "server", "mia"], twoPeople()),
    },
    { id: "what-offline", chapterId: "real-app", scene: scene(KAI, whatOffline()) },
  ],
  scenarios: [
    {
      id: "blocks-post",
      branchesFromStepId: "post-goes",
      steps: [
        { id: "bad-letter", scene: scene(["app", "outbox", "sync", "server"], badLetter()) },
        { id: "put-aside", scene: scene(["app", "outbox", "sync", "server"], putAside()) },
      ],
    },
    {
      id: "vanished",
      branchesFromStepId: "what-offline",
      steps: [
        { id: "all-gone", scene: scene(KAI, allGone()) },
        { id: "in-the-tray", scene: scene(KAI, inTheTray()) },
      ],
    },
  ],
};
