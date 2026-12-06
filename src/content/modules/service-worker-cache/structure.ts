import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, stage, status, timed, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Service Worker Cache, your own cache between the page and the network: scene layout, steps
 * and scenarios. Source of truth for the content: docs/modules/service-worker-cache.md
 * (approved 2026-12-06). The text lives in ./text (server only). Badges show the
 * (illustrative) real values; playback compresses time.
 *
 * The service worker is a gateway whose stations light up to show which strategy answered.
 * In chapters 1 and 2 its network requests are drawn straight to the Shop server; in step 8
 * they go through the HTTP cache, as they really do.
 */

const layout: SceneLayout = {
  components: [
    { id: "laptop", kind: "client", label: "Laptop", role: "Client", position: [-11, 0, 0] },
    {
      id: "worker",
      kind: "gateway",
      label: "Service worker",
      role: "Proxy in the browser",
      position: [-4.5, 0, 0],
      stages: [
        { id: "cache-first", label: "Cache first" },
        { id: "network-first", label: "Network first" },
        { id: "swr", label: "Stale-while-revalidate" },
      ],
    },
    {
      id: "storage",
      kind: "cache",
      label: "Cache Storage",
      role: "Service worker cache",
      position: [-4.5, 0, -6],
    },
    {
      id: "http-cache",
      kind: "cache",
      label: "HTTP cache",
      role: "Browser cache",
      position: [1.5, 0, 4.5],
      labelPlacement: "below",
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Origin server",
      position: [6.5, 0, 0],
    },
  ],
  connections: [
    { id: "laptop-worker", from: "laptop", to: "worker" },
    { id: "worker-storage", from: "worker", to: "storage" },
    // Chapters 1 and 2: the worker's network requests, drawn straight to the Shop server.
    { id: "worker-server", from: "worker", to: "server", hidden: true },
    // Step 8: the same requests, through the HTTP cache.
    { id: "worker-http", from: "worker", to: "http-cache", hidden: true },
    { id: "http-server", from: "http-cache", to: "server", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { tab: 0.45, store: 0.45, net: 0.8, http: 0.5 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });

/** The worker looks in Cache Storage and gets a copy back. */
const fromStorage = (lookup: string, copy: string): Beat[] => [
  ask("worker-storage", lookup, T.store),
  work("storage", 0.3),
  answer("worker-storage", copy, T.store),
];

// ----- Chapter 1: A proxy in the page -----------------------------------------------------------

function registerAndInstall(): Beat[] {
  return [
    work("laptop", 0.3),
    ask("laptop-worker", "register-sw", T.tab),
    ask("worker-server", "get-sw-js", T.net),
    work("server", 0.3),
    answer("worker-server", "sw-js-v1", T.net),
    work("worker", 0.5),
    status("worker", "info", badge("registered")),
    wait(0.3),
    // install: pre-cache the app shell.
    ask("worker-server", "get-shell", T.net),
    work("server", 0.3),
    answer("worker-server", "shell-files", T.net),
    ask("worker-storage", "put-shell", T.store),
    work("storage", 0.4),
    status("storage", "info", badge("shell-v1")),
    wait(1.2),
  ];
}

function takingControl(): Beat[] {
  return [
    work("worker", 0.4),
    status("laptop", "warning", badge("not-controlled")),
    wait(1),
    // The next load: controlled. Every request goes to the fetch handler first.
    work("laptop", 0.4),
    status("laptop", null),
    ask("laptop-worker", "get-product", T.tab),
    work("worker", 0.4),
    status("worker", "info", badge("controls-tab")),
    ask("worker-server", "get-product", T.net),
    work("server", 0.3),
    answer("worker-server", "product-200", T.net),
    answer("laptop-worker", "product-200", T.tab),
    work("laptop", 0.3),
    wait(1.2),
  ];
}

// ----- Chapter 2: Strategies --------------------------------------------------------------------

function cacheFirst(): Beat[] {
  return [
    ask("laptop-worker", "get-app-js", T.tab),
    stage("worker", "cache-first", 0.4),
    ...fromStorage("match-app-js", "app-js-cached"),
    answer("laptop-worker", "app-js-cached", T.tab),
    work("laptop", 0.3),
    status("laptop", "info", badge("from-storage")),
    wait(1.2),
  ];
}

function networkFirst(): Beat[] {
  return [
    ask("laptop-worker", "get-product", T.tab),
    stage("worker", "network-first", 0.4),
    ask("worker-server", "get-product", T.net),
    work("server", 0.3),
    answer("worker-server", "product-200", T.net),
    ask("worker-storage", "put-product", T.store),
    work("storage", 0.3),
    status("worker", "info", badge("copy-kept")),
    answer("laptop-worker", "product-200", T.tab),
    work("laptop", 0.3),
    wait(1.2),
  ];
}

function staleWhileRevalidate(): Beat[] {
  return [
    ask("laptop-worker", "get-image", T.tab),
    stage("worker", "swr", 0.4),
    ...fromStorage("match-image", "image-cached"),
    // The cached image to the page, and a network request, at the same time.
    ...timed([
      {
        at: 0,
        beat: send("laptop-worker", "response", {
          message: "image-cached",
          back: true,
          duration: T.tab,
          next: 0,
        }),
      },
      {
        at: 0,
        beat: send("worker-server", "request", {
          message: "get-image",
          duration: T.net,
          next: 0,
        }),
      },
      { at: T.tab, beat: status("laptop", "info", badge("image-at-once")) },
    ]),
    wait(T.net - T.tab),
    work("server", 0.4),
    answer("worker-server", "image-200", T.net),
    ask("worker-storage", "put-image", T.store),
    work("storage", 0.3),
    status("storage", "info", badge("refreshed-img")),
    wait(1.2),
  ];
}

function offline(): Beat[] {
  return [
    link("worker-server", "broken"),
    wait(0.5),
    // The app shell: cache first, as always.
    ask("laptop-worker", "get-index", T.tab),
    stage("worker", "cache-first", 0.3),
    ...fromStorage("match-index", "index-cached"),
    answer("laptop-worker", "index-cached", T.tab),
    wait(0.3),
    // The product: the network fails, the copy from step 4 answers.
    ask("laptop-worker", "get-product", T.tab),
    stage("worker", "network-first", 0.3),
    send("worker-server", "request", { message: "get-product", duration: T.net, lost: true }),
    work("worker", 0.3, { tone: "warning" }),
    ...fromStorage("match-product", "product-saved"),
    answer("laptop-worker", "product-saved", T.tab),
    status("laptop", "warning", badge("offline-data")),
    wait(0.3),
    // A page that was never cached: the offline fallback.
    ask("laptop-worker", "get-orders", T.tab),
    send("worker-server", "request", { message: "get-orders", duration: T.net, lost: true }),
    work("worker", 0.3, { tone: "warning" }),
    ...fromStorage("match-offline", "offline-html"),
    answer("laptop-worker", "offline-html", T.tab),
    status("worker", "warning", badge("offline-page")),
    wait(1.2),
  ];
}

// ----- Chapter 3: Updates and limits ------------------------------------------------------------

function newVersionWaits(): Beat[] {
  return [
    work("server", 0.5),
    status("server", "info", badge("deployed-v2")),
    wait(0.3),
    // A navigation: the browser checks sw.js, finds it changed, installs version 2.
    ask("laptop-worker", "get-page", T.tab),
    ask("worker-server", "check-sw", T.net),
    work("server", 0.3),
    answer("worker-server", "sw-js-v2", T.net),
    work("worker", 0.5),
    ask("worker-server", "get-shell-v2", T.net),
    work("server", 0.3),
    answer("worker-server", "shell-files-v2", T.net),
    ask("worker-storage", "put-shell-v2", T.store),
    work("storage", 0.3),
    status("worker", "warning", badge("v2-waiting")),
    status("laptop", "info", badge("still-v1")),
    wait(1.2),
    // Every tab of the shop closes: version 2 activates and deletes the old cache.
    work("laptop", 0.4),
    status("laptop", "info", badge("tabs-closed")),
    work("worker", 0.5),
    ask("worker-storage", "delete-v1", T.store),
    work("storage", 0.4),
    status("worker", "info", badge("v2-active")),
    wait(1.2),
  ];
}

function layersAndLimits(): Beat[] {
  return [
    ask("laptop-worker", "get-product", T.tab),
    stage("worker", "network-first", 0.4),
    ask("worker-http", "get-product", T.http),
    work("http-cache", 0.4),
    status("http-cache", "info", badge("http-answered")),
    answer("worker-http", "product-http-fresh", T.http),
    answer("laptop-worker", "product-http-fresh", T.tab),
    work("laptop", 0.3),
    wait(0.4),
    work("storage", 0.5, { tone: "warning" }),
    status("storage", "warning", badge("best-effort")),
    wait(1.2),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function pageNeverUpdates(): Beat[] {
  return [
    work("server", 0.5),
    status("server", "info", badge("deployed-index")),
    wait(0.3),
    ask("laptop-worker", "get-page", T.tab),
    ask("worker-server", "check-sw", T.net),
    work("server", 0.3),
    answer("worker-server", "sw-js-same", T.net),
    work("worker", 0.4, { tone: "warning" }),
    status("worker", "warning", badge("sw-unchanged")),
    stage("worker", "cache-first", 0.4),
    ...fromStorage("match-index", "index-old"),
    answer("laptop-worker", "index-old", T.tab),
    work("laptop", 0.4, { tone: "warning" }),
    status("laptop", "warning", badge("old-index")),
    wait(1.2),
  ];
}

function browserOfflinePage(): Beat[] {
  return [
    link("worker-server", "broken"),
    wait(0.5),
    ask("laptop-worker", "get-orders", T.tab),
    work("worker", 0.3),
    send("worker-server", "request", { message: "get-orders", duration: T.net, lost: true }),
    work("worker", 0.4, { tone: "error" }),
    send("laptop-worker", "error", { message: "network-error", back: true, duration: T.tab }),
    work("laptop", 0.5, { tone: "error" }),
    status("laptop", "error", badge("no-fallback")),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["laptop", "worker", "storage", "http-cache", "server"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const WORKER = ["laptop", "worker", "storage", "server"];

export const serviceWorkerCacheModule: LearningModule = {
  id: "service-worker-cache",
  layout,
  chapters: [{ id: "proxy" }, { id: "strategies" }, { id: "updates" }],
  steps: [
    { id: "register-install", chapterId: "proxy", scene: scene(WORKER, registerAndInstall()) },
    {
      id: "taking-control",
      chapterId: "proxy",
      scene: scene(["laptop", "worker", "server"], takingControl()),
    },
    {
      id: "cache-first",
      chapterId: "strategies",
      scene: scene(["laptop", "worker", "storage"], cacheFirst()),
    },
    { id: "network-first", chapterId: "strategies", scene: scene(WORKER, networkFirst()) },
    {
      id: "stale-while-revalidate",
      chapterId: "strategies",
      scene: scene(WORKER, staleWhileRevalidate()),
    },
    { id: "offline", chapterId: "strategies", scene: scene(WORKER, offline()) },
    { id: "new-version", chapterId: "updates", scene: scene(WORKER, newVersionWaits()) },
    {
      id: "layers-limits",
      chapterId: "updates",
      scene: scene(["laptop", "worker", "storage", "http-cache"], layersAndLimits()),
    },
  ],
  scenarios: [
    {
      id: "stuck-old-version",
      branchesFromStepId: "cache-first",
      steps: [{ id: "page-never-updates", scene: scene(WORKER, pageNeverUpdates()) }],
    },
    {
      id: "offline-no-fallback",
      branchesFromStepId: "offline",
      steps: [
        {
          id: "browser-offline-page",
          scene: scene(["laptop", "worker", "server"], browserOfflinePage()),
        },
      ],
    },
  ],
};
