import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Disaster Recovery, "The whole castle is gone": scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/disaster-recovery.md (approved 2026-12-27).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * The Front door sends everybody either up to the Main site with its Orders DB, or down to the
 * Second site. The Backup store on the right connects the two.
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
    { id: "door", kind: "gateway", label: "Front door", role: "DNS", position: [-4.5, 0, 3] },
    { id: "main", kind: "service", label: "Main site", role: "Region 1", position: [-5, 0, -4.5] },
    {
      id: "second",
      kind: "service",
      label: "Second site",
      role: "Region 2",
      position: [4.25, 0, 4.25],
      labelPlacement: "below",
    },
    { id: "db", kind: "database", label: "Orders DB", role: "Database", position: [0, 0, -10] },
    {
      id: "store",
      kind: "bucket",
      label: "Backup store",
      role: "Region 3",
      position: [7.75, 0, -4.25],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-main", from: "door", to: "main" },
    { id: "door-second", from: "door", to: "second" },
    { id: "main-db", from: "main", to: "db" },
    { id: "db-store", from: "db", to: "store" },
    { id: "store-second", from: "store", to: "second" },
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

/** The Main site is gone, and its database with it. */
const mainGone = (label = "gone"): Beat[] => [fails("main", label), status("db", "error")];
/** The Front door can't reach any site. */
const nobodyThere = (): Beat[] => [
  hop("page-door", "order"),
  answer("page-door", "not-found", "error"),
];
/** An order at the Main site, saved in the Orders DB. */
const buyAtMain = (): Beat[] => [
  hop("page-door", "order"),
  hop("door-main", "order"),
  hop("main-db", "save-order"),
  answer("main-db", "saved"),
  answer("door-main", "ordered"),
  answer("page-door", "ordered"),
];
const buyAtSecond = (): Beat[] => [
  hop("page-door", "order"),
  hop("door-second", "order"),
  work("second", 0.4),
  answer("door-second", "ordered"),
  answer("page-door", "ordered"),
  says("page", "ordered"),
];
/** Kai asks where the lamp is. The site that answers knows the order, or it doesn't. */
const askFor = (site: "main" | "second", found: boolean): Beat[] => {
  const [message, flow] = found
    ? (["on-its-way", "response"] as const)
    : (["unknown", "error"] as const);
  return [
    hop("page-door", "where-is-it"),
    hop(`door-${site}`, "where-is-it"),
    answer(`door-${site}`, message, flow),
    answer("page-door", message, flow),
    found ? says("page", "on-its-way") : fails("page", "what-lamp"),
  ];
};
/** A copy goes to the Backup store, or from there to the Second site. */
const copy = () => hop("db-store", "copy");
const restore = () => hop("store-second", "restore", "response");
/** From the Second site back to the Orders DB, by way of the Backup store. */
const carryHome = (message: string): Beat[] => [
  answer("store-second", message),
  answer("db-store", message),
];

// ----- Chapter 1: What can be lost ----------------------------------------------------------------

function wholeCastle(): Beat[] {
  return [
    copy(),
    hop("page-door", "order"),
    hop("door-main", "order"),
    warns("main", "one-broke"),
    work("main", 1.8, { tone: "warning" }),
    says("main", "spare-took-over"),
    hop("main-db", "save-order"),
    answer("main-db", "saved"),
    answer("door-main", "ordered"),
    answer("page-door", "ordered"),
    wait(1.4),
    fails("main", "under-water"),
    wait(0.6),
    fails("db", "gone-too"),
    wait(0.8),
    ...nobodyThere(),
    fails("page", "not-found"),
    wait(1.4),
    says("store", "last-night"),
    wait(1),
    warns("second", "empty-dry"),
    wait(1.8),
  ];
}

function howMuchLost(): Beat[] {
  return [
    copy(),
    says("store", "from-midnight"),
    wait(0.8),
    ...buyAtMain(),
    says("db", "lamp-saved"),
    wait(2),
    ...mainGone(),
    wait(0.6),
    warns("store", "18-missing"),
    restore(),
    ...askFor("second", false),
    wait(2.2),
    // Next time, less may be lost.
    ...clear("page", "main"),
    says("db", "5-at-most"),
    wait(1.4),
    copy(),
    says("store", "every-5"),
    ...buyAtMain(),
    copy(),
    fails("main", "gone"),
    restore(),
    ...askFor("second", true),
    wait(1.8),
  ];
}

function howLong(): Beat[] {
  return [
    ...mainGone(),
    wait(0.6),
    ...nobodyThere(),
    warns("page", "how-long"),
    wait(1),
    warns("door", "30-what-now"),
    wait(2.2),
    status("door", null),
    warns("store", "2h-fetching"),
    send("store-second", "response", { message: "restore", duration: 1.8 }),
    wait(0.6),
    status("store", null),
    warns("second", "1h-building"),
    work("second", 2, { tone: "warning" }),
    warns("second", "30-checking"),
    wait(2.2),
    says("second", "back-4h"),
    wait(1),
    ...buyAtSecond(),
    wait(1.8),
  ];
}

// ----- Chapter 2: Backups you can trust -----------------------------------------------------------

function somewhereElse(): Beat[] {
  return [
    answer("main-db", "copy"),
    says("main", "in-the-cellar"),
    wait(2.2),
    fails("main", "under-water"),
    wait(0.4),
    fails("db", "gone-too"),
    wait(1.6),
    fails("main", "wet-too"),
    ...askFor("second", false),
    wait(2.4),
    // Now it goes to another town.
    ...clear("page", "main", "db"),
    copy(),
    says("store", "far-and-dry"),
    wait(1.8),
    ...mainGone("under-water"),
    wait(0.6),
    restore(),
    says("second", "all-orders-here"),
    wait(0.8),
    ...askFor("second", true),
    wait(1.8),
  ];
}

function tryRebuild(): Beat[] {
  return [
    copy(),
    says("store", "backup-done"),
    wait(0.8),
    copy(),
    wait(1),
    fails("db", "gone"),
    wait(0.8),
    restore(),
    fails("store", "0-inside"),
    wait(0.8),
    ...askFor("second", false),
    wait(2.2),
    // From now on, every copy is tried out.
    ...clear("page", "db", "store"),
    copy(),
    restore(),
    warns("second", "trying"),
    work("second", 2, { tone: "warning" }),
    says("second", "9214-orders"),
    wait(2.2),
    says("second", "newest-5"),
    wait(1.6),
    fails("db", "gone"),
    wait(0.6),
    ...askFor("second", true),
    wait(1.8),
  ];
}

// ----- Chapter 3: Getting going again -------------------------------------------------------------

function fourWays(): Beat[] {
  return [
    copy(),
    warns("second", "only-copy"),
    wait(2.4),
    restore(),
    warns("second", "data-ready"),
    wait(2.4),
    work("second", 0.4),
    says("second", "small-on"),
    wait(2.2),
    says("second", "both-open"),
    ...burst({ connection: "door-main", count: 3, every: 0.2, travel: 0.5, message: "order" }),
    ...burst({ connection: "door-second", count: 3, every: 0.2, travel: 0.5, message: "order" }),
    warns("main", "paying-for-two"),
    wait(2.4),
    // The third way is good enough.
    status("main", null),
    says("second", "small-on"),
    wait(1.6),
    ...mainGone(),
    wait(0.8),
    says("door", "to-second"),
    ...buyAtSecond(),
    wait(1.8),
  ];
}

function planAndPractice(): Beat[] {
  return [
    says("second", "im-ready"),
    ...mainGone(),
    wait(0.8),
    ...nobodyThere(),
    warns("door", "who-may"),
    wait(1.4),
    fails("main", "plan-in-here"),
    wait(0.8),
    warns("page", "still-closed"),
    wait(2.4),
    // The next day: a new plan, and practice.
    ...clear("page", "door", "main", "db"),
    says("store", "plan-here"),
    wait(1.6),
    warns("second", "3-wrong"),
    work("second", 2, { tone: "warning" }),
    says("second", "practice-40"),
    wait(1.8),
    ...mainGone(),
    wait(0.6),
    says("door", "mia-switch"),
    ...buyAtSecond(),
    wait(1.8),
  ];
}

function wayHome(): Beat[] {
  return [
    says("second", "since-yesterday"),
    hop("door-second", "order"),
    answer("door-second", "ordered"),
    says("main", "power-back"),
    wait(1.8),
    warns("db", "stop-at-300"),
    wait(2.2),
    fails("db", "two-301"),
    wait(2.4),
    says("second", "mine-b"),
    wait(1),
    warns("store", "carrying"),
    ...carryHome("carry-home"),
    ...carryHome("carry-home"),
    wait(0.6),
    says("db", "all-orders-here"),
    wait(1.4),
    says("door", "to-main"),
    ...askFor("main", true),
    wait(1.8),
  ];
}

// ----- Scenario: the locked files -----------------------------------------------------------------

function everyCopy(): Beat[] {
  return [
    fails("main", "stranger"),
    work("main", 0.8, { tone: "error" }),
    hop("main-db", "locked-files", "error"),
    fails("db", "locked"),
    wait(1.4),
    hop("db-store", "delete-copies", "error"),
    fails("store", "all-deleted"),
    wait(1),
    ...nobodyThere(),
    fails("page", "shop-closed"),
    wait(1.4),
    warns("main", "cut-off"),
    wait(1.8),
  ];
}

function lockedCopy(): Beat[] {
  return [
    copy(),
    says("store", "add-only"),
    wait(1.6),
    status("main", "error"),
    hop("main-db", "locked-files", "error"),
    fails("db", "locked"),
    wait(1),
    hop("db-store", "delete-copies", "error"),
    says("store", "not-30-days"),
    answer("db-store", "refused", "error"),
    wait(1.6),
    restore(),
    work("second", 0.8),
    says("second", "clean-new"),
    wait(1),
    says("door", "new-passwords"),
    wait(0.8),
    ...buyAtSecond(),
    wait(1.8),
  ];
}

// ----- Scenario: the mistake nobody noticed -------------------------------------------------------

const lookAtLamp = (message: "lamp-4" | "lamp-40"): Beat[] => [
  hop("page-door", "show-lamp"),
  hop("door-main", "show-lamp"),
  answer("door-main", message),
  answer("page-door", message),
];

function everyNewCopy(): Beat[] {
  return [
    warns("db", "4-instead-of-40"),
    wait(1.4),
    copy(),
    says("store", "copy-done"),
    wait(0.5),
    copy(),
    wait(0.5),
    copy(),
    wait(0.8),
    ...lookAtLamp("lamp-4"),
    warns("page", "only-4"),
    wait(1.4),
    work("store", 0.8, { tone: "warning" }),
    fails("store", "7-wrong"),
    wait(1.8),
  ];
}

function onlyBroken(): Beat[] {
  return [
    says("store", "old-copy-40"),
    wait(1.4),
    fails("db", "5000-gone"),
    wait(2.4),
    status("db", null),
    restore(),
    warns("second", "just-looking"),
    work("second", 1.2),
    ...carryHome("old-prices"),
    says("db", "40-repaired"),
    wait(1),
    ...lookAtLamp("lamp-40"),
    says("page", "thats-fair"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const disasterRecoveryModule: LearningModule = {
  id: "disaster-recovery",
  layout,
  chapters: [{ id: "what-can-be-lost" }, { id: "backups-to-trust" }, { id: "going-again" }],
  steps: [
    { id: "whole-castle", chapterId: "what-can-be-lost", scene: scene(ALL, wholeCastle()) },
    { id: "how-much-lost", chapterId: "what-can-be-lost", scene: scene(ALL, howMuchLost()) },
    { id: "how-long", chapterId: "what-can-be-lost", scene: scene(ALL, howLong()) },
    { id: "somewhere-else", chapterId: "backups-to-trust", scene: scene(ALL, somewhereElse()) },
    { id: "try-rebuild", chapterId: "backups-to-trust", scene: scene(ALL, tryRebuild()) },
    { id: "four-ways", chapterId: "going-again", scene: scene(ALL, fourWays()) },
    { id: "plan-and-practice", chapterId: "going-again", scene: scene(ALL, planAndPractice()) },
    { id: "way-home", chapterId: "going-again", scene: scene(ALL, wayHome()) },
  ],
  scenarios: [
    {
      id: "locked-files",
      branchesFromStepId: "somewhere-else",
      steps: [
        { id: "every-copy", scene: scene(without("second"), everyCopy()) },
        { id: "locked-copy", scene: scene(ALL, lockedCopy()) },
      ],
    },
    {
      id: "unnoticed-mistake",
      branchesFromStepId: "how-much-lost",
      steps: [
        { id: "every-new-copy", scene: scene(without("second"), everyNewCopy()) },
        { id: "only-broken", scene: scene(ALL, onlyBroken()) },
      ],
    },
  ],
};
