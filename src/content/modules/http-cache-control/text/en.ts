import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * HTTP Cache-Control module, English. SERVER ONLY.
 * Source: docs/modules/http-cache-control.md (approved 2026-12-04).
 */
export const en: LocaleText = {
  chapters: {
    "fresh-or-stale": "Fresh or stale",
    "who-may-keep": "Who may keep a copy",
    practice: "In practice",
  },
  scenarios: {
    "html-cached-a-day": {
      title: "HTML cached for a day",
      summary:
        "The page’s HTML was cached for a day. After a deploy deletes the old files, the old page opens from the cache and then fails to load a file that’s gone.",
    },
    "personal-data-shared": {
      title: "Personal data in a shared cache",
      summary:
        "An account page is sent without private. The CDN keeps it and hands one shopper’s details to the next.",
    },
  },
  steps: enSteps,
  messages: {
    "get-product": "GET product 42",
    "product-no-store": "Product 42, no-store",
    "product-max-age": "Product 42, max-age=600",
    "product-from-cache": "Product 42, from the browser cache",
    "revalidate-v7": "Is version v7 still current?",
    "not-modified-v7": "304 Not Modified: still v7",
    "product-shared": "Product 42, s-maxage=600 for the CDN",
    "product-age-42": "Product 42 from the CDN, Age: 42",
    "get-me": "GET my account, with my cookie",
    "me-private": "My account, private",
    "get-stock": "GET the stock level",
    "revalidate-stock": "Is stock version s3 still current?",
    "stock-not-modified": "304 Not Modified: still s3",
    "stock-from-cache": "The stock level, from the browser cache",
    "get-payment-methods": "GET my saved cards",
    "payment-methods-no-store": "My saved cards, no-store",
    "get-index": "GET index.html",
    "revalidate-index": "Is index.html version h41 still current?",
    "index-new": "The new index.html: version h42",
    "get-app-new": "GET app.8c1d.js",
    "app-immutable": "app.8c1d.js, kept for a year",
    "fetch-product": "fetch(): product 42",
    "fetch-no-cache": 'fetch() with cache: "no-cache"',
    "index-old-cached": "Yesterday’s index.html, from the browser cache",
    "get-checkout-chunk": "GET checkout.71ab.js",
    "chunk-404": "404 Not Found: deleted by the deploy",
    "get-me-a": "GET /api/me, Shopper A’s cookie",
    "me-shared": "Shopper A’s account, max-age=60",
    "get-me-b": "GET /api/me, Shopper B’s cookie",
    "me-a-age-12": "Shopper A’s account, given to Shopper B",
  },
  components: {
    laptop: {
      name: "Laptop",
      kind: "Client",
      beginner: {
        summary: "A shopper using the shop’s website on a laptop.",
        analogy: "Like you at home, wanting to read the shop’s catalogue.",
        jobs: ["Opens the shop’s pages", "Asks for products and the shopper’s account"],
      },
      advanced: {
        summary:
          "The browser: the page and its fetch() calls. Every request goes through the browser’s HTTP cache first.",
        howItWorks:
          "Navigations and fetch() calls go to the HTTP cache, which answers fresh copies itself and sends the rest to the network. fetch()’s cache option and reload change what the cache may do.",
        responsibilities: [
          "Load pages and their files",
          "Choose a cache mode when the default isn’t right",
          "Recover when a file from an old deploy is gone",
        ],
        inputs: ["Answers from the browser cache or the network"],
        outputs: ["Requests, through the browser cache"],
        technologies: ["Any browser", "fetch() and its cache option", "DevTools’ Network panel"],
        examples: ["from cache · no request", "DevTools: (disk cache)"],
        advantages: ["Gets fresh copies with no request at all"],
        limitations: ["Can’t see or clear what a CDN keeps"],
      },
      talksTo: ["Browser cache"],
    },
    "browser-cache": {
      name: "Browser cache",
      kind: "Private cache",
      beginner: {
        summary: "The browser’s own cupboard of copies, just for this shopper.",
        analogy: "Like a cupboard at home where you keep things you’ll need again.",
        jobs: ["Keeps copies the shop says it may keep", "Checks old copies with the shop"],
      },
      advanced: {
        summary:
          "A private cache: stores responses by URL (and Vary), reuses fresh ones, revalidates stale ones, and may store private responses.",
        howItWorks:
          "For each request it looks up a stored response by method and URL. Fresh: answered at once. Stale with a validator: a conditional request, and a 304 freshens the copy. no-store: nothing is kept.",
        responsibilities: [
          "Store what Cache-Control allows",
          "Count each copy’s age against max-age",
          "Revalidate stale and no-cache copies",
        ],
        inputs: ["Requests from the page", "Responses with Cache-Control, ETag and Age"],
        outputs: ["Stored copies", "Conditional requests (If-None-Match)"],
        technologies: ["The HTTP cache built into every browser, on disk and in memory"],
        examples: ["stored · fresh for 600 s", "304 · fresh for 600 s again"],
        advantages: ["Zero requests for fresh copies", "Allowed to keep private answers"],
        limitations: ["The server can’t take a stored copy back", "Only helps this one browser"],
      },
      talksTo: ["Laptop", "CDN", "Shop server"],
    },
    cdn: {
      name: "CDN",
      kind: "Shared cache",
      beginner: {
        summary: "The kiosk near your street that keeps copies for everyone.",
        analogy: "Like a newsstand: the paper is printed once, and everyone buys it at the corner.",
        jobs: ["Keeps copies everyone may share", "Passes private answers on without keeping them"],
      },
      advanced: {
        summary:
          "A shared, managed cache in front of the origin: follows s-maxage, private and no-store (unless it’s set up to do otherwise), adds Age, collapses identical requests and can be purged on demand.",
        howItWorks:
          "Many edge servers close to users. Each keeps responses by URL (and Vary) for s-maxage, or max-age if there’s none; misses and revalidations go to the origin.",
        responsibilities: [
          "Serve shared copies close to users",
          "Never keep private or no-store answers",
          "Tell clients a copy’s age (Age)",
        ],
        inputs: ["Requests from many users", "Responses from the Shop server"],
        outputs: ["Shared copies with Age", "Fewer requests to the origin"],
        technologies: [
          "Cloudflare",
          "Fastly",
          "Akamai",
          "Amazon CloudFront",
          "NGINX or Varnish as a reverse proxy",
        ],
        examples: ["stored · shared for 600 s", "private · not stored here"],
        advantages: ["One download serves many users", "Faster answers from nearby"],
        limitations: [
          "A missing private can leak personal data",
          "Copies it keeps can only be removed by expiry or a purge",
        ],
      },
      talksTo: ["Browser cache", "Phone", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "The shop itself, which makes the pages and decides how long copies are good for.",
        analogy: "Like the printing house that prints the catalogue and its “best before” date.",
        jobs: ["Makes pages and answers", "Says how long each copy may be kept"],
      },
      advanced: {
        summary:
          "The origin server: sets Cache-Control, ETag and Vary on every response and answers conditional requests with 304.",
        howItWorks:
          "Every response gets an explicit Cache-Control: long-lived for hashed files, no-cache for HTML and data that must be current, private for anything personal, no-store for sensitive data.",
        responsibilities: [
          "Choose a Cache-Control for every response",
          "Send validators (ETag) and answer 304",
          "Keep old hashed files online for a while after a deploy",
        ],
        inputs: ["Requests and conditional requests"],
        outputs: ["Responses with Cache-Control, ETag and Vary", "304 Not Modified"],
        technologies: [
          "Any web framework or static host",
          "Next.js and Vite builds (long-lived hashed files)",
        ],
        examples: ["deployed · app.8c1d.js", "1 request · 2 shoppers"],
        advantages: ["Decides caching for every cache on the way"],
        limitations: ["Can’t change a copy once it’s stored, until it goes stale"],
      },
      talksTo: ["Browser cache", "CDN"],
    },
    phone: {
      name: "Phone",
      kind: "Client",
      beginner: {
        summary: "Another shopper, on a phone.",
        analogy: "Like your neighbour, asking the same kiosk for the same catalogue.",
        jobs: ["Asks for the same product", "Asks for their own account"],
      },
      advanced: {
        summary:
          "A second browser with its own (here empty) cache; it shows what a shared cache gives other users, for better and for worse.",
        howItWorks:
          "Its requests reach the CDN, which answers from a shared copy when it has a fresh one and adds Age. Its own browser cache counts Age against max-age.",
        responsibilities: ["Load the same pages as any other shopper"],
        inputs: ["Answers from the CDN"],
        outputs: ["Requests with its own cookie"],
        technologies: ["A mobile browser"],
        examples: ["from the CDN · Age: 42", "shows Shopper A’s account"],
        advantages: ["Gets copies another shopper already caused"],
        limitations: ["Gets whatever the CDN stored under that URL"],
      },
      talksTo: ["CDN"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "not-stored": "no-store · nothing kept",
    "downloaded-again": "visit 2 · downloaded again",
    "stored-fresh": "stored · fresh for 600 s",
    "from-cache": "from cache · no request",
    stale: "10 min later · stale",
    "fresh-again": "304 · fresh for 600 s again",
    "cdn-stored": "stored · shared for 600 s",
    "browser-60": "browser keeps it 60 s",
    "from-cdn": "from the CDN · Age: 42",
    "one-request": "1 request · 2 shoppers",
    "private-skipped": "private · not stored here",
    "private-kept": "kept for this browser only",
    "no-cache-checked": "no-cache · asked · 304",
    deployed: "deployed · app.8c1d.js",
    "index-checked": "index.html checked · new",
    "kept-a-year": "app.8c1d.js · kept a year",
    "disk-cache": "DevTools: (disk cache)",
    "fetch-no-cache": 'cache: "no-cache" · 304',
    "old-files-deleted": "deploy · old files deleted",
    purged: "purged on deploy",
    "old-html": "old index.html · fresh 1 day",
    "chunk-404": "404 · checkout.71ab.js gone",
    "stored-for-all": "stored · for everyone 60 s",
    "wrong-account": "shows Shopper A’s account",
  },
  glossary: {
    "cache-control": {
      term: "Cache-Control",
      definition: "The header that tells every cache whether, how long and where to keep a copy.",
    },
    "heuristic-caching": {
      term: "Heuristic caching",
      definition:
        "Caching a response that has no Cache-Control, for a guessed time (often 10% of its age since Last-Modified).",
    },
    "private-cache": {
      term: "Private cache",
      definition: "A cache for one user only, such as the browser’s HTTP cache.",
    },
    fresh: {
      term: "Fresh",
      definition: "A stored copy younger than its max-age: it may be used without asking.",
    },
    "max-age": {
      term: "max-age",
      definition: "How many seconds a copy stays fresh after it was made.",
    },
    stale: {
      term: "Stale",
      definition: "A stored copy older than its max-age: it must be checked before reuse.",
    },
    revalidation: {
      term: "Revalidation",
      definition:
        "Asking the server whether a stored copy is still current; a 304 means yes, no body.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "A cache that serves many users, such as a CDN or a reverse proxy.",
    },
    cdn: {
      term: "CDN",
      definition:
        "Content delivery network: servers near users that keep shared copies of a site’s responses.",
    },
    "s-maxage": {
      term: "s-maxage",
      definition: "max-age for shared caches only; it overrides max-age there.",
    },
    age: {
      term: "Age",
      definition: "A header from shared caches: how many seconds the copy has been stored.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "What a cache files a copy under: the method and URL, plus any headers named in Vary.",
    },
    vary: {
      term: "Vary",
      definition: "A header naming request headers that are part of the cache key.",
    },
    private: {
      term: "private (directive)",
      definition: "Only the user’s own browser may keep this response, never a shared cache.",
    },
    "no-cache": {
      term: "no-cache",
      definition: "Keep a copy if you like, but check it with the server before every use.",
    },
    "no-store": {
      term: "no-store",
      definition: "No cache may keep any copy of this response.",
    },
    "cache-busting": {
      term: "Cache busting",
      definition:
        "Putting a version or content hash in a file’s name, so a changed file gets a new URL.",
    },
    immutable: {
      term: "immutable",
      definition: "This file never changes while it’s fresh, so don’t even check it on reload.",
    },
    "cache-mode": {
      term: "Cache mode",
      definition:
        "fetch()’s cache option: how a request may use the HTTP cache, such as no-cache or reload.",
    },
  },
};
