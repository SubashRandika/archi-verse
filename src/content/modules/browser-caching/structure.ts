import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Browser Caching, the desk, the bookshelf and the library: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/browser-caching.md (approved 2026-12-11). The
 * text lives in ./text (server only). Playback compresses time.
 *
 * Kai's page, the memory cache, the disk cache and the Shop server run left to right, in the
 * order they're asked. The back/forward cache is above Kai's page, and the news page (another
 * site) is below the disk cache; their wires appear only when a step uses them.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "client",
      label: "Kai’s page",
      role: "Client",
      position: [-9.5, 0, 9.5],
      labelPlacement: "below",
    },
    {
      id: "memory",
      kind: "cache",
      label: "Memory cache",
      role: "In the tab",
      position: [-3.5, 0, 3.5],
    },
    {
      id: "disk",
      kind: "cache",
      label: "Disk cache",
      role: "HTTP cache",
      position: [2.5, 0, -2.5],
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Origin server",
      position: [8.5, 0, -8.5],
    },
    {
      id: "bfcache",
      kind: "cache",
      label: "Back/forward cache",
      role: "Paused pages",
      position: [-12.0, 0, 1.0],
    },
    {
      id: "news",
      kind: "client",
      label: "News page",
      role: "Another site",
      position: [8.5, 0, 3.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-memory", from: "page", to: "memory" },
    { id: "memory-disk", from: "memory", to: "disk" },
    { id: "disk-server", from: "disk", to: "server" },
    { id: "page-bfcache", from: "page", to: "bfcache", hidden: true },
    { id: "news-disk", from: "news", to: "disk", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A message that doesn't wait for the one before it to arrive. */
const rush = (connection: string, message: string) =>
  send(connection, "response", { message, duration: HOP, back: true, next: 0.12 });

/** Kai's page asks; the memory cache looks. */
const askMemory = (message: string): Beat[] => [hop("page-memory", message), work("memory", 0.15)];

/** Kai's page asks; it isn't in memory, so the disk cache looks. */
const askDisk = (message: string): Beat[] => [
  ...askMemory(message),
  hop("memory-disk", message),
  work("disk", 0.2),
];

/** The disk cache passes a request on to the Shop server. */
const toServer = (message: string): Beat[] => [hop("disk-server", message), work("server", 0.3)];

/** Kai's page asks; no cache has it, so the Shop server is asked. */
const askServer = (message: string): Beat[] => [...askDisk(message), ...toServer(message)];

const fromMemory = (message: string): Beat[] => [hop("page-memory", message, "response", true)];

const fromDisk = (message: string): Beat[] => [
  hop("memory-disk", message, "response", true),
  ...fromMemory(message),
];

const fromServer = (message: string): Beat[] => [
  hop("disk-server", message, "response", true),
  ...fromDisk(message),
];

/** Kai leaves, and the whole page is paused. */
const pause = (): Beat[] => [
  hop("page-bfcache", "pause"),
  work("bfcache", 0.3),
  status("bfcache", "info", badge("paused")),
];

/** Kai presses Back, and the paused page returns. */
const restore = (): Beat[] => [work("page", 0.3), hop("page-bfcache", "restore", "response", true)];

// ----- Chapter 1: Three places to look ------------------------------------------------------------

function bookshelf(): Beat[] {
  return [
    work("page", 0.4),
    status("page", "info", badge("needs-app")),
    wait(0.5),
    ...askDisk("get-app"),
    status("disk", "warning", badge("miss")),
    wait(0.6),
    ...toServer("get-app"),
    status("server", "info", badge("asked-once")),
    ...fromServer("ok-app"),
    status("disk", "info", badge("kept")),
    status("page", null),
    wait(1.8),
    // The next day.
    ...askDisk("get-app"),
    status("disk", "info", badge("hit")),
    ...fromDisk("ok-app"),
    status("page", "info", badge("two-ms")),
    wait(1.8),
  ];
}

function onDesk(): Beat[] {
  return [
    work("page", 0.4),
    status("page", "info", badge("three-logos")),
    wait(0.5),
    ...askServer("get-logo"),
    status("server", "info", badge("asked-once")),
    ...fromServer("ok-logo"),
    work("memory", 0.3),
    status("memory", "info", badge("on-desk")),
    wait(0.6),
    // The other two.
    ...askMemory("get-logo"),
    ...fromMemory("ok-logo"),
    ...askMemory("get-logo"),
    ...fromMemory("ok-logo"),
    wait(1.4),
    // Kai goes to a different site.
    status("page", null),
    work("page", 0.4),
    work("memory", 0.4),
    status("memory", "info", badge("gone")),
    wait(1.8),
  ];
}

function askedFirst(): Beat[] {
  return [
    ...askMemory("get-logo"),
    status("memory", "info", badge("first")),
    wait(0.4),
    ...fromMemory("ok-logo"),
    wait(0.6),
    ...askDisk("get-app"),
    status("disk", "info", badge("second")),
    wait(0.4),
    ...fromDisk("ok-app"),
    wait(0.6),
    ...askServer("get-deals"),
    status("server", "info", badge("third")),
    wait(0.4),
    ...fromServer("ok-deals"),
    wait(1.8),
  ];
}

// ----- Chapter 2: The buttons ---------------------------------------------------------------------

function reload(): Beat[] {
  return [
    work("page", 0.3),
    status("page", "info", badge("reload")),
    wait(0.5),
    ...askServer("get-deals-check"),
    status("server", "info", badge("no-change")),
    ...fromServer("not-modified"),
    ...askDisk("get-app"),
    status("disk", "info", badge("files-here")),
    ...fromDisk("ok-app"),
    wait(1.6),
    // Really reload.
    status("server", null),
    status("disk", null),
    work("page", 0.3),
    status("page", "info", badge("hard-reload")),
    wait(0.5),
    ...askDisk("get-deals-hard"),
    status("disk", "warning", badge("skipped")),
    ...toServer("get-deals-hard"),
    status("server", "info", badge("all-again")),
    ...fromServer("ok-deals"),
    ...askServer("get-app-hard"),
    ...fromServer("ok-app"),
    wait(1.8),
  ];
}

function backButton(): Beat[] {
  return [
    work("page", 0.3),
    status("page", "info", badge("filter")),
    wait(1),
    // Kai opens a kettle, and the page is paused.
    ...pause(),
    status("page", null),
    wait(0.3),
    ...askServer("get-kettle"),
    ...fromServer("ok-kettle"),
    wait(1),
    // Back.
    ...restore(),
    status("page", "info", badge("filter-still")),
    wait(0.5),
    status("server", "info", badge("not-asked")),
    wait(1.8),
  ];
}

// ----- Chapter 3: In a real app -------------------------------------------------------------------

function ownShelf(): Beat[] {
  return [
    status("disk", "info", badge("lib-shop")),
    wait(0.6),
    ...askDisk("get-lib"),
    ...fromDisk("ok-lib"),
    wait(0.8),
    // The news uses the very same file.
    hop("news-disk", "get-lib"),
    work("disk", 0.3, { tone: "warning" }),
    status("disk", "warning", badge("not-news")),
    wait(1),
    ...toServer("get-lib"),
    status("server", "info", badge("asked-again")),
    hop("disk-server", "ok-lib", "response", true),
    hop("news-disk", "ok-lib", "response", true),
    status("news", "info", badge("own-copy")),
    wait(1.8),
  ];
}

/** Pictures arriving one after another, each one kept on the way. */
const pictures = (count: number): Beat[] => {
  const beats: Beat[] = [];
  for (let n = 0; n < count; n += 1) {
    beats.push(
      rush("disk-server", "ok-pic"),
      rush("memory-disk", "ok-pic"),
      rush("page-memory", "ok-pic"),
    );
  }
  return beats;
};

function shelfFull(): Beat[] {
  return [
    ...pictures(6),
    work("disk", 0.5, { tone: "error" }),
    status("disk", "error", badge("no-room")),
    wait(1.8),
    work("disk", 0.4, { tone: "warning" }),
    status("disk", "warning", badge("thrown-out")),
    wait(1.8),
    // Kai comes back to the shop.
    ...askDisk("get-app"),
    status("disk", "warning", badge("app-miss")),
    wait(0.6),
    ...toServer("get-app"),
    status("server", "info", badge("asked-again")),
    ...fromServer("ok-app"),
    status("page", "info", badge("slower")),
    wait(1.8),
  ];
}

function seeYourself(): Beat[] {
  return [
    work("page", 0.4),
    status("page", "info", badge("devtools")),
    wait(0.8),
    ...askMemory("get-logo"),
    status("memory", "info", badge("in-memory")),
    ...fromMemory("ok-logo"),
    wait(0.8),
    ...askDisk("get-app"),
    status("disk", "info", badge("in-disk")),
    ...fromDisk("ok-app"),
    wait(0.8),
    ...askServer("get-deals"),
    status("server", "info", badge("size")),
    ...fromServer("ok-deals"),
    wait(1.8),
  ];
}

// ----- Scenario: the basket that went back --------------------------------------------------------

function oldBasket(): Beat[] {
  return [
    work("page", 0.3),
    status("page", "info", badge("basket-empty")),
    wait(1),
    ...pause(),
    status("page", null),
    wait(0.4),
    // On the Mug's page, Kai adds it.
    ...askServer("post-basket"),
    status("server", "info", badge("basket-one")),
    ...fromServer("ok-basket"),
    wait(1),
    // Back.
    ...restore(),
    work("page", 0.4, { tone: "error" }),
    status("page", "error", badge("basket-wrong")),
    wait(2),
  ];
}

function checkBack(): Beat[] {
  return [
    status("bfcache", "info", badge("paused")),
    wait(0.8),
    ...restore(),
    status("page", "info", badge("check")),
    wait(1),
    ...askServer("get-basket"),
    status("server", "info", badge("basket-one")),
    ...fromServer("ok-basket"),
    status("page", "info", badge("basket-right")),
    wait(1.8),
  ];
}

// ----- Scenario: works on my computer -------------------------------------------------------------

function fineHere(): Beat[] {
  return [
    work("server", 0.4),
    status("server", "info", badge("css-fixed")),
    wait(0.8),
    // "Disable cache" is ticked.
    status("disk", "info", badge("switched-off")),
    wait(0.6),
    ...askServer("get-css"),
    ...fromServer("ok-css-new"),
    status("page", "info", badge("looks-right")),
    wait(2.2),
    // As everybody else sees it.
    status("page", null),
    status("disk", null),
    wait(0.6),
    ...askDisk("get-css"),
    work("disk", 0.3, { tone: "error" }),
    status("disk", "error", badge("old-hit")),
    ...fromDisk("ok-css-old"),
    status("page", "error", badge("old-style")),
    wait(2),
  ];
}

function likeVisitor(): Beat[] {
  return [
    work("server", 0.4),
    status("server", "info", badge("css-hash")),
    wait(0.6),
    ...askServer("get-deals"),
    ...fromServer("ok-page-new"),
    ...askDisk("get-css-hash"),
    status("disk", "info", badge("new-name")),
    wait(0.6),
    ...toServer("get-css-hash"),
    ...fromServer("ok-css-new"),
    status("page", "info", badge("new-style")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const MAIN = ["page", "memory", "disk", "server"];
const WITH_BACK = [...MAIN, "bfcache"];
const WITH_NEWS = [...MAIN, "news"];

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const browserCachingModule: LearningModule = {
  id: "browser-caching",
  layout,
  chapters: [{ id: "three-places" }, { id: "buttons" }, { id: "real-app" }],
  steps: [
    { id: "bookshelf", chapterId: "three-places", scene: scene(MAIN, bookshelf()) },
    { id: "on-desk", chapterId: "three-places", scene: scene(MAIN, onDesk()) },
    { id: "asked-first", chapterId: "three-places", scene: scene(MAIN, askedFirst()) },
    { id: "reload", chapterId: "buttons", scene: scene(MAIN, reload()) },
    { id: "back-button", chapterId: "buttons", scene: scene(WITH_BACK, backButton()) },
    { id: "own-shelf", chapterId: "real-app", scene: scene(WITH_NEWS, ownShelf()) },
    { id: "shelf-full", chapterId: "real-app", scene: scene(MAIN, shelfFull()) },
    { id: "see-yourself", chapterId: "real-app", scene: scene(MAIN, seeYourself()) },
  ],
  scenarios: [
    {
      id: "basket-back",
      branchesFromStepId: "back-button",
      steps: [
        { id: "old-basket", scene: scene(WITH_BACK, oldBasket()) },
        { id: "check-back", scene: scene(WITH_BACK, checkBack()) },
      ],
    },
    {
      id: "my-computer",
      branchesFromStepId: "see-yourself",
      steps: [
        { id: "fine-here", scene: scene(MAIN, fineHere()) },
        { id: "like-visitor", scene: scene(MAIN, likeVisitor()) },
      ],
    },
  ],
};
