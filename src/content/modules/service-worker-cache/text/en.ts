import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Service Worker Cache module, English. SERVER ONLY.
 * Source: docs/modules/service-worker-cache.md (approved 2026-12-06).
 */
export const en: LocaleText = {
  chapters: {
    proxy: "A proxy in the page",
    strategies: "Strategies",
    updates: "Updates and limits",
  },
  scenarios: {
    "stuck-old-version": {
      title: "Stuck on the old version",
      summary:
        "A hand-written worker caches index.html cache-first. The shop deploys, but sw.js didn’t change, so no new worker installs and users keep the old page.",
    },
    "offline-no-fallback": {
      title: "Offline without a fallback",
      summary:
        "The network fails and the worker has nothing to fall back on, so the shopper sees the browser’s own offline error page.",
    },
  },
  steps: enSteps,
  messages: {
    "register-sw": 'register("/sw.js")',
    "get-sw-js": "GET /sw.js",
    "sw-js-v1": "sw.js, version 1",
    "get-shell": "install: fetch the app shell",
    "shell-files": "The four app-shell files",
    "put-shell": "Store them in shop-v1",
    "get-product": "GET product 42",
    "product-200": "Product 42",
    "get-app-js": "GET /app.js",
    "match-app-js": "Look for /app.js in Cache Storage",
    "app-js-cached": "/app.js, from shop-v1",
    "put-product": "Keep a copy in shop-api",
    "get-image": "GET the kettle image",
    "match-image": "Look for the image in Cache Storage",
    "image-cached": "The cached image, at once",
    "image-200": "The image, from the network",
    "put-image": "Replace the copy in shop-img",
    "get-index": "GET / (the app shell)",
    "match-index": "Look for / in Cache Storage",
    "index-cached": "The app shell, from shop-v1",
    "match-product": "Network failed: look in Cache Storage",
    "product-saved": "Product 42, the copy kept online",
    "get-orders": "GET /orders",
    "match-offline": "Not cached: look for offline.html",
    "offline-html": "offline.html",
    "get-page": "GET / (a navigation)",
    "check-sw": "Update check: GET /sw.js",
    "sw-js-v2": "sw.js, version 2: byte-different",
    "get-shell-v2": "install (v2): fetch the app shell",
    "shell-files-v2": "The new app-shell files",
    "put-shell-v2": "Store them in shop-v2",
    "delete-v1": "activate (v2): delete shop-v1",
    "product-http-fresh": "Product 42, from the HTTP cache",
    "sw-js-same": "sw.js, unchanged: byte-identical",
    "index-old": "The old index.html, from shop-v1",
    "network-error": "No fallback: a network error",
  },
  components: {
    laptop: {
      name: "Laptop",
      kind: "Client",
      beginner: {
        summary: "The shop’s page in a browser tab.",
        analogy: "Like a customer at the counter, asking for things.",
        jobs: ["Asks for pages, files and data", "Shows the shop"],
      },
      advanced: {
        summary:
          "A page that registers the service worker and, once controlled, sends every request through it.",
        howItWorks:
          "It calls navigator.serviceWorker.register(). The page that registered isn’t controlled; the next load is, and from then on its requests in scope fire the worker’s fetch event.",
        responsibilities: ["Register the worker", "Tell the user when a new version is waiting"],
        inputs: ["Answers from the service worker"],
        outputs: ["Requests, through the service worker"],
        technologies: ["Any modern browser, over HTTPS (or localhost)"],
        examples: ["not controlled yet", "offline · last saved data"],
        advantages: ["Keeps working offline once the worker is in place"],
        limitations: ["Keeps the worker it started with until it’s reloaded"],
      },
      talksTo: ["Service worker"],
    },
    worker: {
      name: "Service worker",
      kind: "Proxy in the browser",
      beginner: {
        summary:
          "The shop’s helper that lives next to the page and decides where answers come from.",
        analogy: "Like a shop assistant who stocks a shelf behind the counter.",
        jobs: ["Keeps the shop’s pieces on its shelf", "Picks the best place to get each answer"],
      },
      advanced: {
        summary:
          "A script that intercepts requests in its scope and answers them with a strategy; installs, waits and activates as versions change.",
        howItWorks:
          "It runs off the main thread with no DOM. install pre-caches files, activate cleans up old caches, and fetch answers each request: cache first, network first or stale-while-revalidate, with an offline fallback.",
        responsibilities: [
          "Pre-cache the app shell",
          "Choose a strategy per request",
          "Fall back when offline",
          "Delete old caches on activate",
        ],
        inputs: ["Requests from controlled pages", "Its own sw.js, checked for updates"],
        outputs: ["Answers from Cache Storage or the network"],
        technologies: ["The Service Worker API", "Workbox"],
        examples: ["network first · copy kept", "v2 installed · waiting"],
        advantages: ["Works offline", "Instant answers for cached files", "A strategy per request"],
        limitations: [
          "HTTPS only",
          "A new version waits until every tab closes",
          "Bugs can trap users on an old version",
        ],
      },
      talksTo: ["Laptop", "Cache Storage", "HTTP cache", "Shop server"],
    },
    storage: {
      name: "Cache Storage",
      kind: "Service worker cache",
      beginner: {
        summary: "The helper’s own shelf.",
        analogy: "Like the shelf behind the counter, which only the assistant uses.",
        jobs: ["Keeps whatever the helper puts on it", "Hands it back when asked"],
      },
      advanced: {
        summary:
          "Named caches of request/response pairs (caches.open()), managed by your code; no HTTP expiry; best-effort storage.",
        howItWorks:
          "caches.open(name) gives a cache; put(), addAll(), match() and delete() manage it. Entries stay until your code deletes them or the browser evicts the whole site’s data.",
        responsibilities: [
          "Keep versioned caches (shop-v1, shop-v2)",
          "Answer match() for the worker",
        ],
        inputs: ["Responses the worker stores"],
        outputs: ["Cached responses"],
        technologies: ["The Cache API"],
        examples: ["shop-v1 · 4 files", "best-effort · may be evicted"],
        advantages: ["Fully under your control", "Available offline"],
        limitations: [
          "Ignores HTTP caching headers",
          "Never expires entries by itself",
          "Can be evicted under storage pressure",
        ],
      },
      talksTo: ["Service worker"],
    },
    "http-cache": {
      name: "HTTP cache",
      kind: "Browser cache",
      beginner: {
        summary: "The browser’s own cupboard, which the helper passes on its way out.",
        analogy: "Like the fridge you check before going to the shop.",
        jobs: ["Answers the helper’s requests when it has a fresh copy"],
      },
      advanced: {
        summary:
          "The browser cache from HTTP Cache-Control; the service worker’s fetch() goes through it.",
        howItWorks:
          "When the worker calls fetch(), the HTTP cache answers fresh copies as usual (max-age), so a “network first” request may never reach the network.",
        responsibilities: ["Follow Cache-Control for the worker’s fetches"],
        inputs: ["The worker’s fetch() requests"],
        outputs: ["Fresh copies, or requests to the network"],
        technologies: ["The HTTP cache built into every browser"],
        examples: ["answered by the HTTP cache"],
        advantages: ["Saves network requests for the worker too"],
        limitations: ["Can hide a newer version from a network-first worker"],
      },
      talksTo: ["Service worker", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "The shop itself, where everything comes from.",
        analogy: "Like the warehouse the assistant phones for stock.",
        jobs: ["Sends pages, files and data", "Sends the helper’s own instructions (sw.js)"],
      },
      advanced: {
        summary:
          "The origin; serves sw.js (whose bytes decide when users update), the app shell, the API and images.",
        howItWorks:
          "Serves everything over HTTPS. A deploy that changes any precached file should change sw.js too, or the new files never reach users of the old worker.",
        responsibilities: ["Serve sw.js and the app", "Change sw.js on every relevant deploy"],
        inputs: ["Requests from the worker"],
        outputs: ["sw.js, the app shell, data and images"],
        technologies: ["Any web server over HTTPS"],
        examples: ["sw.js v2 deployed", "deployed: new index.html"],
        advantages: ["Decides when users get a new worker"],
        limitations: ["Can’t reach a page whose worker answers everything from its cache"],
      },
      talksTo: ["Service worker", "HTTP cache"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    registered: "registered · scope /",
    "shell-v1": "shop-v1 · 4 files",
    "not-controlled": "not controlled yet",
    "controls-tab": "controls this tab",
    "from-storage": "from Cache Storage · no network",
    "copy-kept": "network first · copy kept",
    "image-at-once": "image at once",
    "refreshed-img": "refreshed in shop-img",
    "offline-data": "offline · last saved data",
    "offline-page": "offline.html shown",
    "deployed-v2": "sw.js v2 deployed",
    "v2-waiting": "v2 installed · waiting",
    "still-v1": "this tab · still v1",
    "tabs-closed": "all tabs closed",
    "v2-active": "v2 active · shop-v1 deleted",
    "http-answered": "answered by the HTTP cache",
    "best-effort": "best-effort · may be evicted",
    "deployed-index": "deployed: new index.html",
    "sw-unchanged": "sw.js unchanged · no update",
    "old-index": "old index.html · from shop-v1",
    "no-fallback": "no fallback · browser error",
  },
  glossary: {
    "service-worker": {
      term: "Service worker",
      definition:
        "A script the browser runs in the background that can answer its pages’ requests, like a proxy.",
    },
    scope: {
      term: "Scope",
      definition:
        "The part of a site a service worker controls: by default, the folder sw.js is in.",
    },
    precaching: {
      term: "Precaching",
      definition: "Storing files in Cache Storage while the worker installs, before anyone asks.",
    },
    "app-shell": {
      term: "App shell",
      definition: "The HTML, CSS and JavaScript a page needs to start, cached so it loads offline.",
    },
    "controlled-page": {
      term: "Controlled page",
      definition: "A page whose requests go through a service worker; usually from its next load.",
    },
    "fetch-handler": {
      term: "Fetch handler",
      definition:
        "The worker’s code for the fetch event, which decides how to answer each request.",
    },
    "cache-first": {
      term: "Cache first",
      definition: "Answer from the cache; use the network only when nothing is cached.",
    },
    "network-first": {
      term: "Network first",
      definition: "Ask the network and keep a copy; use the copy when the network fails.",
    },
    "swr-strategy": {
      term: "Stale-while-revalidate (strategy)",
      definition:
        "Answer from the cache at once and refresh it from the network in the background.",
    },
    "offline-fallback": {
      term: "Offline fallback",
      definition: "A cached page, such as offline.html, shown when a page can’t be loaded.",
    },
    "waiting-worker": {
      term: "Waiting worker",
      definition: "A new, installed version that waits until no tab uses the old one.",
    },
    "skip-waiting": {
      term: "skipWaiting",
      definition: "A call that lets a waiting worker activate at once, taking over open pages.",
    },
    "activate-event": {
      term: "Activate event",
      definition: "The event a worker gets when it takes over; the place to delete old caches.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition:
        "Caches in a row: the service worker’s cache, then the HTTP cache, then the network.",
    },
    "best-effort-storage": {
      term: "Best-effort storage",
      definition: "Site data the browser keeps only while it has room; the default.",
    },
    eviction: {
      term: "Eviction",
      definition: "The browser deleting a site’s stored data, all at once, to free space.",
    },
  },
};
