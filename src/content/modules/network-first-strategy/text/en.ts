import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Network-First Strategy module, English. SERVER ONLY.
 * Source: docs/modules/network-first-strategy.md (approved 2026-12-11).
 */
export const en: LocaleText = {
  chapters: {
    "ask-first": "Ask the shop first",
    "getting-right": "Getting it right",
    "real-app": "In a real app",
  },
  scenarios: {
    "no-code": {
      title: "The page without its code",
      summary: "Offline, the saved page is new, but the code it needs was never saved.",
    },
    "someone-elses": {
      title: "Someone else’s orders",
      summary: "Kai signs out, and Kai’s saved orders turn up for Mia.",
    },
  },
  steps: enSteps,
  messages: {
    "get-deals": "Get the deals",
    "get-deals-check": "Get the deals, but check with the server first",
    "get-returns": "Get the returns page",
    "get-app": "Get the app’s code",
    "get-app-new": "Get the app’s new code",
    "get-orders": "Get my orders",
    "post-pay": "Pay",
    "post-logout": "Sign out",
    "ok-deals": "Today’s deals",
    "ok-deals-new": "The newest deals",
    "ok-deals-copy": "The last deals, from the saved copy",
    "ok-deals-old": "The old deals, from the HTTP cache",
    "ok-offline": "The offline page",
    "ok-app": "The app’s code",
    "ok-app-new": "The app’s code, version 2",
    "ok-page-new": "The page, version 2",
    "ok-orders": "Kai’s orders",
    "ok-pay": "Paid",
    "ok-logout": "Signed out",
    "err-500": "An error",
    failed: "The network can’t be reached",
    "match-deals": "Is there a copy of the deals?",
    "match-returns": "Is there a copy of the returns page?",
    "match-offline": "Get the offline page",
    "match-app": "Is the app’s code in the cache?",
    "match-app-new": "Is version 2’s code in the cache?",
    "match-orders": "Is there a copy of the orders?",
    hit: "Yes, here it is (HIT)",
    "hit-deals": "Yes, the last deals (HIT)",
    "hit-orders": "Yes, Kai’s orders (HIT)",
    none: "No, it isn’t here (MISS)",
    "put-deals": "Keep a copy of the deals",
    "put-500": "Keep a copy of the error, by mistake",
    "put-page-new": "Keep a copy of the new page",
    "put-app-new": "Keep a copy of the new code",
    "put-orders": "Keep a copy of Kai’s orders",
    "delete-orders": "Delete the copy of Kai’s orders",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "Kai at home, who’d like some fresh bread.",
        analogy: "Like someone at the breakfast table, asking what there is today.",
        jobs: ["Asks for pages, files and data", "Says when something is yesterday’s"],
      },
      advanced: {
        summary:
          "The shop’s site, open in Kai’s browser. Its requests go to the service worker first, and it isn’t told whether an answer came from the network or from a copy.",
        howItWorks:
          "Every request the page makes becomes a fetch event in the service worker that controls it. To find out how old an answer is, the page can read its Date header.",
        responsibilities: ["Ask for what it needs", "Say when it’s showing a saved copy"],
        inputs: ["Answers from the service worker"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["today’s deals ✓", "a copy, from 9:00"],
        advantages: ["Still shows something when the network’s gone"],
        limitations: ["Can show an old copy, and not know it"],
      },
      talksTo: ["Service worker"],
    },
    worker: {
      name: "Service worker",
      kind: "Proxy in the browser",
      beginner: {
        summary:
          "The helper at home, who goes to the shop first and only then looks in the cupboard.",
        analogy: "Like someone who fetches fresh bread every day, and keeps a spare loaf.",
        jobs: [
          "Goes to the shop first",
          "Puts a spare in the cupboard",
          "Comes home if the queue’s too long",
        ],
      },
      advanced: {
        summary:
          "A script the browser runs between the page and the network. It asks the network first, decides when to stop waiting, and answers from a copy when it has to.",
        howItWorks:
          "It listens for fetch events and answers them with respondWith(). For network-first, it tries the network with a time limit, keeps good answers, and falls back to the last one kept.",
        responsibilities: [
          "Ask the network first, with a time limit",
          "Keep only good answers",
          "Choose what to show when there’s no answer",
        ],
        inputs: ["Requests from the page", "Answers from the network and the caches"],
        outputs: ["Answers to the page", "Copies for the caches"],
        technologies: ["Service Worker API", "Workbox"],
        examples: ["network first", "500: use the copy"],
        advantages: ["Up to date online, and it still works offline"],
        limitations: ["Only as fast as the network, unless it’s given a time limit"],
      },
      talksTo: ["Kai’s page", "shop-pages", "shop-files", "HTTP cache"],
    },
    pages: {
      name: "shop-pages",
      kind: "Cache in Cache Storage",
      beginner: {
        summary: "The bread cupboard. Yesterday’s loaf is in there, in case the shop’s shut.",
        analogy: "Like a bread bin that always holds the last loaf you bought.",
        jobs: ["Keeps the last good answer", "Steps in when the shop can’t help"],
      },
      advanced: {
        summary:
          "A cache in the browser’s Cache Storage. It holds the last good answer for each page and piece of data Kai has opened.",
        howItWorks:
          "After each good answer, the service worker puts a copy here under the request’s URL, over the one before. It’s only read when the network fails, is too slow, or sends an error.",
        responsibilities: ["Hold the newest copy Kai has seen", "Give it back by URL"],
        inputs: ["put() and delete() from the service worker"],
        outputs: ["A response, or undefined (a miss)"],
        technologies: ["Cache Storage (the Cache API)"],
        examples: ["/deals: HIT", "good copy, untouched ✓"],
        advantages: ["Something to show when there’s no network"],
        limitations: [
          "Has only what was opened before",
          "Ignores Cache-Control, so private answers stay until they’re deleted",
        ],
      },
      talksTo: ["Service worker"],
    },
    files: {
      name: "shop-files",
      kind: "Cache in Cache Storage",
      beginner: {
        summary: "The other cupboard, for things that never go off, like sugar.",
        analogy: "Like a shelf of tins that you fill once.",
        jobs: ["Keeps the app’s own files", "Keeps a page that says sorry"],
      },
      advanced: {
        summary:
          "A second cache in Cache Storage. It holds the app’s own files and the offline page, saved in advance and used cache-first.",
        howItWorks:
          "The service worker fills it from a list while it installs. The files’ names include a hash of their content, so a copy can’t be out of date (Cache-First Strategy).",
        responsibilities: ["Hold the app’s files", "Hold the offline page"],
        inputs: ["addAll() and put() from the service worker"],
        outputs: ["A response, or undefined (a miss)"],
        technologies: ["Cache Storage (the Cache API)"],
        examples: ["offline.html: HIT", "app.1a2b.js: 1 ms"],
        advantages: ["Answers in a millisecond or two, with no network"],
        limitations: ["A list nobody updates leaves new pages without their code"],
      },
      talksTo: ["Service worker"],
    },
    http: {
      name: "HTTP cache",
      kind: "The browser’s own cache",
      beginner: {
        summary: "A little shelf by the front door. The helper passes it on the way to the shop.",
        analogy: "Like a shelf where this morning’s bread might still be lying.",
        jobs: ["Keeps things for as long as it was told to"],
      },
      advanced: {
        summary:
          "The browser’s own cache, which follows Cache-Control. The service worker’s requests go through it, so it can answer before the server’s asked.",
        howItWorks:
          "A response that’s still fresh is given back without asking the server. With no-cache, from the server or in the request, it checks with the server first.",
        responsibilities: ["Follow Cache-Control", "Answer what’s still fresh"],
        inputs: ["Requests, and the server’s headers"],
        outputs: ["Fresh copies, or a request to the server"],
        technologies: ["Built into every browser"],
        examples: ["mine’s still good", "checking…"],
        advantages: ["Saves trips to the server, with no code"],
        limitations: ["Can make network-first give an old answer, with no warning"],
      },
      talksTo: ["Service worker", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The shop, which always has the freshest bread.",
        analogy: "Like a bakery that’s a walk away, sometimes busy, and sometimes shut.",
        jobs: ["Has today’s bread"],
      },
      advanced: {
        summary: "Where the newest answers come from. With network-first, it’s asked every time.",
        howItWorks:
          "It answers each request with the newest page or data. Its Cache-Control header decides whether the HTTP cache may answer in its place.",
        responsibilities: ["Give the newest answer", "Send no-cache with what changes"],
        inputs: ["Every network-first request"],
        outputs: ["Pages, data and, now and then, errors"],
        technologies: ["Any web server or API"],
        examples: ["asked every time", "500: something broke"],
        advantages: ["Everyone online sees a change straight away"],
        limitations: ["Gets no fewer requests, unlike with cache-first"],
      },
      talksTo: ["HTTP cache"],
    },
  },
  badges: {
    "needs-deals": "needs today’s deals",
    "network-first": "network first",
    "here-deals": "here are today’s deals",
    "copy-kept": "copy kept, just in case",
    "got-deals": "today’s deals ✓",
    unreachable: "can’t be reached ✗",
    "deals-hit": "/deals: HIT",
    saved: "the last deals, saved ✓",
    "returns-miss": "/returns: MISS",
    "offline-hit": "offline.html: HIT",
    sorry: "a polite sorry ✓",
    "asked-every": "asked every time",
    unused: "a copy, not used",
    "wait-300": "300 ms, every time",
    "app-quick": "app.1a2b.js: 1 ms",
    "no-answer": "no answer yet…",
    waiting: "waiting, and waiting…",
    limit: "3 seconds, then give up",
    "late-kept": "late, but kept ✓",
    broke: "500: something broke",
    "copy-lost": "good copy lost ✗",
    "error-page": "an error page ✗",
    "use-copy": "500: use the copy",
    untouched: "good copy, untouched ✓",
    "new-out": "new deals, just out",
    "still-good": "mine’s still good",
    "old-deals": "old deals, no warning",
    "check-first": "check it first, please",
    checking: "checking…",
    "new-deals": "new deals ✓",
    "saved-nine": "saved at 9:00",
    "from-nine": "a copy, from 9:00",
    back: "back again ✓",
    updated: "updated just now ✓",
    "deals-here": "deals: ask here first",
    "app-here": "app.1a2b.js: from here",
    "pay-never": "payment: never kept",
    "new-version": "version 2 is out",
    "page-kept": "page 2, kept",
    "only-old": "only has app.1a2b.js",
    "app-not-kept": "app.7e4d.js: not kept",
    "no-code": "a page, but no code ✗",
    "keep-app": "app.7e4d.js: keep it",
    "app-kept": "app.7e4d.js: kept ✓",
    "page-code": "page and code ✓",
    "orders-kept": "Kai’s orders, kept",
    "signs-out": "Kai signs out",
    "mia-sees": "Mia sees Kai’s orders ✗",
    clear: "clear private copies",
    "orders-gone": "Kai’s orders: gone ✓",
  },
  glossary: {
    "network-first": {
      term: "Network-first",
      definition:
        "Asking the network for an answer, and using a saved copy only if that doesn’t work.",
    },
    fallback: {
      term: "Fallback",
      definition: "What you show when there’s no real answer, such as an offline page.",
    },
    "navigation-preload": {
      term: "Navigation preload",
      definition:
        "A browser feature that sends a page’s request while the service worker is still starting up.",
    },
    "lie-fi": {
      term: "Lie-fi",
      definition: "A connection that looks fine, but lets hardly anything through.",
    },
    timeout: {
      term: "Timeout",
      definition: "The longest you’ll wait for something before you stop waiting.",
    },
    "server-error": {
      term: "5xx error",
      definition:
        "An answer such as 500 or 503, which says that the server couldn’t do what was asked.",
    },
    "no-cache": {
      term: "no-cache",
      definition:
        "A rule that lets a copy be kept, but says to check with the server before using it.",
    },
    "stale-copy": {
      term: "Stale copy",
      definition: "A saved answer that may have changed on the server since.",
    },
    "network-only": {
      term: "Network only",
      definition: "Always asking the network, and never keeping or using a copy.",
    },
    precaching: {
      term: "Precaching",
      definition: "Fetching and keeping files in advance, before anyone asks for them.",
    },
    "runtime-caching": {
      term: "Runtime caching",
      definition: "Keeping copies of files as they’re used.",
    },
    "cache-key": {
      term: "Cache key",
      definition: "What a copy is found by. In Cache Storage, it’s mostly the URL.",
    },
  },
};
