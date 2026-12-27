import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Logging, "The hamster notebook": scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/logging.md (approved 2026-12-27).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * Rentals travel along the left, from Kai's page to the Lock service. Notes travel through the
 * Log collector to the Log store, and Mia reads them at the desk.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-4.75, 0, 7.75],
      labelPlacement: "below",
    },
    {
      id: "shop",
      kind: "service",
      label: "Bike shop",
      role: "Backend service",
      position: [-4.5, 0, 1.5],
    },
    {
      id: "lock",
      kind: "service",
      label: "Lock service",
      role: "Backend service",
      position: [-4.0, 0, -5.5],
    },
    {
      id: "collector",
      kind: "hop",
      label: "Log collector",
      role: "Telemetry",
      position: [2.0, 0, 1.5],
      labelPlacement: "below",
    },
    {
      id: "store",
      kind: "database",
      label: "Log store",
      role: "Database",
      position: [2.5, 0, -5.5],
    },
    {
      id: "desk",
      kind: "widget",
      label: "Mia’s desk",
      role: "Dashboard",
      position: [9.0, 0, -2.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-shop", from: "page", to: "shop" },
    { id: "shop-lock", from: "shop", to: "lock" },
    { id: "shop-collector", from: "shop", to: "collector" },
    { id: "lock-collector", from: "lock", to: "collector" },
    { id: "collector-store", from: "collector", to: "store" },
    { id: "store-desk", from: "store", to: "desk" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP });
const answer = (connection: string, message: string, flow: FlowKind = "response") =>
  send(connection, flow, { message, duration: HOP, back: true });

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));
const clear = (...ids: string[]) => ids.map((id) => status(id, null));

type Writer = "shop" | "lock";
/** A service says something, and the Log collector takes it to the Log store. */
const note = (from: Writer, message: string): Beat[] => [
  hop(`${from}-collector`, message, "response"),
  hop("collector-store", message, "response"),
];
/** Lots of notes at once, along the same way. */
const flood = (message: string, count = 5): Beat[] =>
  ["shop-collector", "collector-store"].flatMap((connection) =>
    burst({ connection, flow: "response", count, every: 0.16, travel: 0.5, message }),
  );

/** Mia looks something up in the Log store. */
const search = (message = "search") => answer("store-desk", message, "request");
const show = (message: string) => hop("store-desk", message, "response");

const bringBack = () => hop("page-shop", "return");
const closeLock = () => hop("shop-lock", "close");
const lockSilent = () => answer("shop-lock", "no-answer", "error");

// ----- Chapter 1: Notes worth reading -------------------------------------------------------------

function whatHappened(): Beat[] {
  return [
    says("page", "bringing-back"),
    wait(1),
    bringBack(),
    closeLock(),
    work("lock", 0.8, { tone: "warning" }),
    ...note("lock", "jammed"),
    // The next morning.
    wait(0.8),
    answer("page-shop", "bill", "error"),
    fails("page", "still-have"),
    wait(1.6),
    work("desk", 0.6),
    warns("shop", "no-idea"),
    wait(2.2),
    search(),
    work("store", 0.8),
    says("store", "lock-jammed"),
    wait(1),
    show("jammed"),
    says("desk", "is-back"),
    wait(1.8),
    ...clear("shop"),
    answer("page-shop", "ended"),
    says("page", "rental-ended"),
    wait(1.8),
  ];
}

function allInIt(): Beat[] {
  return [
    bringBack(),
    closeLock(),
    lockSilent(),
    warns("shop", "didnt-work"),
    ...note("shop", "vague"),
    wait(0.8),
    show("vague"),
    warns("desk", "what-whose"),
    wait(2.2),
    // The next return: everything that matters has a name.
    ...clear("desk"),
    bringBack(),
    says("shop", "rental-bike"),
    ...note("shop", "named"),
    wait(0.6),
    closeLock(),
    says("lock", "rental-lock"),
    ...note("lock", "named-lock"),
    wait(0.6),
    search("search-42"),
    says("store", "four-notes"),
    wait(1),
    show("four-notes"),
    says("desk", "now-i-get-it"),
    wait(1.8),
  ];
}

function howLoud(): Beat[] {
  return [
    bringBack(),
    warns("shop", "debug-12"),
    ...flood("little-notes", 6),
    warns("store", "14010-notes"),
    wait(0.8),
    search("search-error"),
    show("little-notes"),
    warns("desk", "wheres-error"),
    wait(2.2),
    // From now on, only info and louder.
    says("shop", "info-louder"),
    ...clear("desk"),
    wait(0.8),
    ...flood("info-note", 2),
    says("store", "2010-notes"),
    wait(1.2),
    bringBack(),
    closeLock(),
    fails("lock", "error-silent"),
    ...note("lock", "error-lock"),
    show("error-lock"),
    says("desk", "there-it-is"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Good habits ---------------------------------------------------------------------

function oneLine(): Beat[] {
  return [
    bringBack(),
    warns("shop", "20-little"),
    ...flood("little-notes", 6),
    warns("store", "50-mixed"),
    wait(0.8),
    search("search-42"),
    show("little-notes"),
    warns("desk", "972-lines"),
    wait(2.2),
    says("shop", "one-at-end"),
    ...clear("desk"),
    wait(0.8),
    bringBack(),
    closeLock(),
    answer("shop-lock", "closed"),
    ...note("shop", "wide"),
    says("store", "50-notes"),
    wait(1),
    show("wide"),
    says("desk", "all-in-one"),
    wait(1.8),
  ];
}

function onlyOnce(): Beat[] {
  return [
    bringBack(),
    closeLock(),
    fails("lock", "lock-silent"),
    ...note("lock", "error-lock"),
    lockSilent(),
    fails("shop", "return-failed"),
    ...note("shop", "error-shop"),
    ...note("shop", "error-shop"),
    warns("store", "3-errors"),
    wait(0.8),
    show("three-errors"),
    warns("desk", "3-broken"),
    wait(2.4),
    ...clear("shop", "store", "desk"),
    says("lock", "pass-it-on"),
    wait(0.8),
    bringBack(),
    closeLock(),
    lockSilent(),
    says("shop", "once-cause"),
    wait(0.6),
    ...note("shop", "with-cause"),
    says("store", "1-error"),
    wait(1),
    show("with-cause"),
    says("desk", "needs-oil"),
    wait(1.8),
  ];
}

function outOfTheProgram(): Beat[] {
  return [
    bringBack(),
    warns("shop", "notes-with-me"),
    work("shop", 2, { tone: "warning" }),
    fails("shop", "machine-replaced"),
    wait(1.8),
    hop("page-shop", "question"),
    search(),
    fails("desk", "no-notes"),
    wait(2.4),
    // From now on, the shop only says what it's doing.
    says("shop", "just-say-it"),
    ...clear("desk"),
    wait(1),
    bringBack(),
    hop("shop-collector", "wide", "response"),
    says("collector", "listening"),
    wait(1),
    hop("collector-store", "wide", "response"),
    says("store", "kept-safe"),
    wait(1),
    work("shop", 1, { tone: "warning" }),
    search(),
    show("wide"),
    says("desk", "still-here"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Too many notes ------------------------------------------------------------------

function tooBusyWriting(): Beat[] {
  return [
    warns("lock", "again-again"),
    ...burst({ connection: "shop-lock", count: 4, every: 0.2, travel: 0.5, message: "close" }),
    warns("shop", "1000-lines"),
    bringBack(),
    ...flood("same-line", 7),
    warns("page", "slow-today"),
    work("shop", 1.2, { tone: "warning" }),
    warns("store", "only-lock-7"),
    wait(2),
    says("shop", "same-999"),
    wait(0.8),
    ...note("shop", "counted"),
    ...clear("store"),
    bringBack(),
    answer("page-shop", "ended"),
    says("page", "quick-again"),
    wait(0.8),
    ...note("shop", "flat-tyre"),
    show("flat-tyre"),
    says("desk", "flat-tyre"),
    wait(1.8),
  ];
}

function throwAway(): Beat[] {
  return [
    warns("store", "three-years"),
    wait(1),
    search("search-42"),
    warns("desk", "searching"),
    work("store", 2.4, { tone: "warning" }),
    show("found"),
    ...clear("desk"),
    wait(0.4),
    says("store", "14-days"),
    wait(2),
    says("page", "which-bike"),
    wait(0.6),
    hop("page-shop", "question"),
    search("search-42"),
    show("found"),
    says("desk", "found-at-once"),
    wait(1.8),
  ];
}

// ----- Scenario: only on Kai's phone --------------------------------------------------------------

function nobodyHears(): Beat[] {
  return [
    warns("page", "nothing-happens"),
    work("page", 2, { tone: "warning" }),
    fails("page", "error-no-map"),
    wait(1.4),
    says("shop", "nobody-asked"),
    wait(1.4),
    search("search-error"),
    says("store", "0-errors"),
    wait(1),
    show("nothing"),
    says("desk", "all-quiet"),
    wait(1.8),
  ];
}

function sentHome(): Beat[] {
  return [
    work("page", 0.8, { tone: "error" }),
    says("page", "sent-home"),
    hop("page-shop", "report"),
    says("shop", "from-app-23"),
    wait(1),
    ...note("shop", "report-note"),
    says("store", "12-times"),
    wait(1),
    show("reports"),
    says("desk", "only-app-23"),
    wait(2),
    answer("page-shop", "new-map"),
    says("page", "map-back"),
    wait(1.8),
  ];
}

// ----- Scenario: the notebook is full -------------------------------------------------------------

function diskFull(): Beat[] {
  return [
    warns("shop", "file-40gb"),
    ...note("shop", "wide"),
    work("shop", 1.4, { tone: "warning" }),
    fails("shop", "disk-full"),
    wait(1.2),
    hop("page-shop", "rent"),
    answer("page-shop", "failed", "error"),
    fails("page", "cant-rent"),
    wait(1.2),
    search(),
    show("last-note"),
    fails("desk", "last-0312"),
    wait(1.8),
  ];
}

function freshPage(): Beat[] {
  return [
    says("shop", "new-10mb"),
    wait(1),
    ...note("shop", "wide"),
    says("collector", "already-collected"),
    wait(1.4),
    says("shop", "oldest-deleted"),
    wait(1.4),
    says("desk", "3-files"),
    wait(1),
    hop("page-shop", "rent"),
    answer("page-shop", "rented"),
    says("page", "bike-rented"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all six parts. */
const scene = (beats: Beat[]) => ({ focus: ALL, frame: ALL, beats });

export const loggingModule: LearningModule = {
  id: "logging",
  layout,
  chapters: [{ id: "worth-reading" }, { id: "good-habits" }, { id: "too-many-notes" }],
  steps: [
    { id: "what-happened", chapterId: "worth-reading", scene: scene(whatHappened()) },
    { id: "all-in-it", chapterId: "worth-reading", scene: scene(allInIt()) },
    { id: "how-loud", chapterId: "worth-reading", scene: scene(howLoud()) },
    { id: "one-line", chapterId: "good-habits", scene: scene(oneLine()) },
    { id: "only-once", chapterId: "good-habits", scene: scene(onlyOnce()) },
    { id: "out-of-the-program", chapterId: "good-habits", scene: scene(outOfTheProgram()) },
    { id: "too-busy-writing", chapterId: "too-many-notes", scene: scene(tooBusyWriting()) },
    { id: "throw-away", chapterId: "too-many-notes", scene: scene(throwAway()) },
  ],
  scenarios: [
    {
      id: "only-on-kais-phone",
      branchesFromStepId: "only-once",
      steps: [
        { id: "nobody-hears", scene: scene(nobodyHears()) },
        { id: "sent-home", scene: scene(sentHome()) },
      ],
    },
    {
      id: "notebook-full",
      branchesFromStepId: "out-of-the-program",
      steps: [
        { id: "disk-full", scene: scene(diskFull()) },
        { id: "fresh-page", scene: scene(freshPage()) },
      ],
    },
  ],
};
