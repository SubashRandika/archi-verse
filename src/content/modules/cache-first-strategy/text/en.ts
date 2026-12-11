import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Cache-First Strategy module, English. SERVER ONLY.
 * Source: docs/modules/cache-first-strategy.md (approved 2026-12-11).
 */

interface VersionedCache {
  name: string;
  simple: string;
  analogy: string;
  summary: string;
  examples: string[];
}

/** The two caches do the same job, for two versions of the site. */
const versionedCache = (cache: VersionedCache): ComponentDoc => ({
  name: cache.name,
  kind: "Cache in Cache Storage",
  beginner: {
    summary: cache.simple,
    analogy: cache.analogy,
    jobs: ["Keeps what the helper puts in it", "Never throws anything out by itself"],
  },
  advanced: {
    summary: cache.summary,
    howItWorks:
      "It stores pairs of requests and responses, found again by URL. It ignores Cache-Control, so an entry stays until the service worker deletes it, or the browser clears the site’s storage.",
    responsibilities: ["Hold copies of the site’s files", "Give them back by URL"],
    inputs: ["put(), addAll() and delete() from the service worker"],
    outputs: ["A response, or undefined (a miss)"],
    technologies: ["Cache Storage (the Cache API)"],
    examples: cache.examples,
    advantages: ["Answers in a millisecond or two, with no network"],
    limitations: [
      "Never expires anything, and never checks whether a copy is still right",
      "The browser may delete it when it’s short of space",
    ],
  },
  talksTo: ["Service worker"],
});

export const en: LocaleText = {
  chapters: {
    "look-first": "Look here first",
    "getting-right": "Getting it right",
    "real-app": "In a real app",
  },
  scenarios: {
    "error-stayed": {
      title: "The error that stayed",
      summary: "One bad answer is stored, and served long after the server is fixed.",
    },
    "half-half": {
      title: "Half old, half new",
      summary: "Old styles meet new code, because the file names didn’t change.",
    },
  },
  steps: enSteps,
  messages: {
    "get-app": "Get the app’s code",
    "get-app-new": "Get the app’s new code",
    "get-kettle": "Get the Kettle’s picture",
    "get-mug": "Get the Mug’s picture",
    "get-style": "Get the styles",
    "get-style-hash": "Get the new styles, by their new name",
    "get-checkout": "Get the checkout’s code",
    "get-checkout-hash": "Get the checkout’s code, by its new name",
    "get-logo": "Get the logo",
    "get-me": "Get Kai’s account",
    "get-page": "Get the page itself",
    "get-font": "Get the font",
    "get-files": "Get all of version 2’s files",
    "ok-app": "The app’s code",
    "ok-app-new": "The app’s code, version 2",
    "ok-kettle": "The Kettle’s picture",
    "ok-pic": "Another picture",
    "ok-blank": "A blank picture, as a stand-in",
    "ok-style-old": "The old styles",
    "ok-style-new": "The new styles",
    "ok-checkout": "The checkout’s new code",
    "ok-logo": "The logo",
    "ok-me": "Kai’s account",
    "ok-files": "All of version 2’s files",
    "ok-page": "The page, fresh from the server",
    "ok-font": "The font, to keep for a year",
    "err-500": "An error",
    failed: "The network can’t be reached",
    "match-app": "Is the app’s code in the cache?",
    "match-app-new": "Is version 2’s code in the cache?",
    "match-kettle": "Is the Kettle’s picture in the cache?",
    "match-mug": "Is the Mug’s picture in the cache?",
    "match-blank": "Get the stand-in picture",
    "match-style": "Are the styles in the cache?",
    "match-style-hash": "Is there anything by the new name?",
    "match-checkout": "Is the checkout’s code in the cache?",
    "match-checkout-hash": "Is the checkout’s new code in the cache?",
    "match-logo": "Is the logo in the cache?",
    hit: "Yes, here it is (HIT)",
    "hit-old": "Yes, here it is: the old one (HIT)",
    "hit-500": "Yes, here it is: the error (HIT)",
    none: "No, it isn’t here (MISS)",
    "put-kettle": "Keep a copy of the Kettle’s picture",
    "put-pic": "Keep another picture",
    "put-style-hash": "Keep a copy, under the new name",
    "put-logo": "Keep a copy of the logo",
    "put-500": "Keep a copy of the error, by mistake",
    "put-files": "Keep all of version 2’s files",
    "delete-v1": "Delete version 1’s cache",
    "delete-old": "Delete the pictures nobody has asked for lately",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "Kai at home, who’d like something now.",
        analogy: "Like someone in the kitchen, calling out for sugar.",
        jobs: ["Asks for files, pictures and data"],
      },
      advanced: {
        summary:
          "The shop’s site, open in Kai’s browser. Its requests go to the service worker first, and it can’t tell where an answer came from unless it looks.",
        howItWorks:
          "Every request the page makes, from a script tag to a fetch(), becomes a fetch event in the service worker that controls it.",
        responsibilities: ["Ask for what it needs", "Cope when an answer doesn’t come"],
        inputs: ["Answers from the service worker"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["there in 2 ms ✓", "looks broken ✗"],
        advantages: ["Needs no changes to use cache-first"],
        limitations: ["Can be given an old file, and not know it"],
      },
      talksTo: ["Service worker"],
    },
    worker: {
      name: "Service worker",
      kind: "Proxy in the browser",
      beginner: {
        summary: "The helper at home, who looks in the cupboard before going to the shop.",
        analogy: "Like someone who always checks the cupboard before putting their shoes on.",
        jobs: [
          "Looks in the cupboard first",
          "Goes to the shop when it must",
          "Decides what to keep",
        ],
      },
      advanced: {
        summary:
          "A script the browser runs between the page and the network. It decides, for each request, where the answer comes from, and what’s kept.",
        howItWorks:
          "It listens for fetch events and answers them with respondWith(). For cache-first, it tries the cache, then the network, and keeps good answers for next time.",
        responsibilities: [
          "Choose a strategy for each request",
          "Keep only good answers",
          "Delete old versions",
        ],
        inputs: ["Requests from the page", "Answers from the cache and the network"],
        outputs: ["Answers to the page", "Copies for the cache"],
        technologies: ["Service Worker API", "Workbox"],
        examples: ["cache first", "500: don’t keep it"],
        advantages: ["Full control over what’s cached, and it works offline"],
        limitations: ["Mistakes stay on people’s devices until a new version fixes them"],
      },
      talksTo: ["Kai’s page", "shop-v1", "shop-v2", "HTTP cache"],
    },
    "cache-v1": versionedCache({
      name: "shop-v1",
      simple: "The cupboard.",
      analogy: "Like a kitchen cupboard, where everything is found by its label.",
      summary:
        "A cache in the browser’s Cache Storage, for version 1 of the site. It holds whatever the service worker puts in, for as long as it leaves it there.",
      examples: ["here it is: HIT", "the error, kept ✗"],
    }),
    "cache-v2": versionedCache({
      name: "shop-v2",
      simple: "The new cupboard, which will replace the old one.",
      analogy: "Like a new kitchen that’s being stocked before you move in.",
      summary:
        "A cache for version 2 of the site. The new service worker fills it while it installs, and it isn’t used until version 2 takes over.",
      examples: ["filling up…", "new set, complete"],
    }),
    http: {
      name: "HTTP cache",
      kind: "The browser’s own cache",
      beginner: {
        summary: "A little shelf by the front door. The helper passes it on the way to the shop.",
        analogy: "Like a shelf where the postman leaves things with a date on.",
        jobs: ["Keeps things for as long as their date says"],
      },
      advanced: {
        summary:
          "The browser’s own cache, which follows Cache-Control. The service worker’s requests go through it.",
        howItWorks:
          "It keeps a response for as long as its headers allow. A service worker’s fetch() can be answered from here without reaching the server.",
        responsibilities: ["Follow Cache-Control", "Answer what’s still fresh"],
        inputs: ["Requests, and the server’s headers"],
        outputs: ["Fresh copies, or a request to the server"],
        technologies: ["Built into every browser"],
        examples: ["font: kept for a year"],
        advantages: ["Cache-first with one header, and no code"],
        limitations: ["Not reliable when the network is unstable or down (web.dev)"],
      },
      talksTo: ["Service worker", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The shop, which always has the newest of everything.",
        analogy: "Like a shop that’s a walk away, and sometimes shut.",
        jobs: ["Has the real files"],
      },
      advanced: {
        summary:
          "Where the files really come from. With cache-first, it’s only asked for what isn’t in the cache.",
        howItWorks:
          "It serves each version’s files, best of all under names that include a hash of their content.",
        responsibilities: ["Serve the files", "Give changed files new names"],
        inputs: ["Requests that missed every cache"],
        outputs: ["Files, data and, now and then, errors"],
        technologies: ["Any web server, or a CDN"],
        examples: ["not asked", "style.8c1d.css"],
        advantages: ["Fewer requests, because copies answer most of them"],
        limitations: ["Can’t take back a copy that’s already on someone’s device"],
      },
      talksTo: ["HTTP cache"],
    },
  },
  badges: {
    "needs-app": "needs app.1a2b.js",
    "cache-first": "cache first",
    hit: "here it is: HIT",
    "two-ms": "there in 2 ms ✓",
    "not-asked": "not asked",
    "needs-kettle": "needs kettle.png",
    miss: "not here: MISS",
    "asked-once": "asked, just once",
    "one-each": "one to keep, one to give",
    kept: "copy kept ✓",
    "style-changed": "style.css, changed",
    "old-forever": "old style.css, forever ✗",
    "style-hash": "style.8c1d.css",
    "new-name": "new name: not here",
    "new-look": "new look ✓",
    "keep-200": "200 OK: keep it ✓",
    "skip-500": "500: don’t keep it",
    "skip-me": "/api/me: don’t keep it",
    "good-only": "only good ones in here ✓",
    "v2-out": "version 2 is out",
    filling: "filling up…",
    "in-use": "still in use",
    "takes-over": "version 2 takes over",
    deleted: "deleted",
    "now-in-use": "in use now ✓",
    rising: "500 pictures, and rising",
    full: "full ✗",
    limit: "keep only 60",
    sixty: "60 pictures ✓",
    unreachable: "can’t be reached ✗",
    "app-hit": "app.1a2b.js: HIT",
    "mug-miss": "mug.png: MISS",
    "stand-in": "use the stand-in",
    blank: "a blank picture ✓",
    "from-cache": "app.1a2b.js: from here",
    "from-server": "the page: from here",
    year: "font: kept for a year",
    oops: "500, for a second",
    "error-kept": "the error, kept ✗",
    fixed: "fixed ✓",
    "no-logo": "no logo, for weeks ✗",
    "not-kept": "500: not kept",
    "again-200": "asked again: 200 ✓",
    "logo-kept": "the real logo, kept ✓",
    "logo-back": "logo’s back ✓",
    "new-design": "new design, old names",
    "style-old": "style.css: old",
    "checkout-new": "checkout.js: new",
    broken: "looks broken ✗",
    "old-set": "old set, still whole",
    "new-set": "new set, complete",
    "one-set": "one set at a time",
    matches: "everything matches ✓",
  },
  glossary: {
    "cache-first": {
      term: "Cache-first",
      definition:
        "Answering from a saved copy if there is one, and asking the network only if not.",
    },
    "runtime-caching": {
      term: "Runtime caching",
      definition: "Keeping copies as they’re needed, so only the first request waits.",
    },
    precaching: {
      term: "Precaching",
      definition: "Fetching and keeping files in advance, before anyone asks for them.",
    },
    "cache-key": {
      term: "Cache key",
      definition: "What a copy is found by. In Cache Storage, it’s mostly the URL.",
    },
    "content-hash": {
      term: "Content hash",
      definition:
        "A short code worked out from a file’s content and put in its name, so a changed file gets a new name.",
    },
    "opaque-response": {
      term: "Opaque response",
      definition:
        "An answer from another site that your code may use but not look inside, so it can’t tell whether it’s an error.",
    },
    "versioned-cache": {
      term: "Versioned cache",
      definition: "A cache with a version in its name, so a new version starts with an empty one.",
    },
    "storage-quota": {
      term: "Storage quota",
      definition: "The most a browser will let one site store.",
    },
    fallback: {
      term: "Fallback",
      definition: "A stand-in answer, for when neither the cache nor the network has a real one.",
    },
    immutable: {
      term: "Immutable",
      definition:
        "A Cache-Control value that promises a file will never change, so there’s no need to check it.",
    },
  },
};
