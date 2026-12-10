import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Application Cache module, English. SERVER ONLY.
 * Source: docs/modules/application-cache.md (approved 2026-12-09).
 */

const appServer = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App server ${n}`,
  kind: "App server",
  beginner: {
    summary: n === 1 ? "A cook at their station." : "Another cook, making the same dishes.",
    analogy:
      n === 1
        ? "Like a cook who checks their own little fridge before walking to the storeroom."
        : "Like a second cook with a fridge of their own, who doesn’t know what’s in the first one.",
    jobs: ["Cooks every order sent to them", "Looks in their own fridge first"],
  },
  advanced: {
    summary:
      n === 1
        ? "The shop’s app. Runs the cache code: look, load, store, and delete on write."
        : "A second copy of the app, with its own cache. It doesn’t see App server 1’s cache.",
    howItWorks:
      "For each lookup it checks its in-process cache first. On a miss it reads the database, keeps a copy under a key, and returns it. After a write it deletes the copy.",
    responsibilities: [
      "Pick the keys and the lifetimes",
      "Delete cached copies after a write",
      "Hand out copies, or data nobody changes",
    ],
    inputs: ["Requests from the load balancer"],
    outputs: ["Answers", "Lookups in its own cache", "Queries for what the cache missed"],
    technologies: ["Node.js, Next.js, Spring, ASP.NET Core, Django"],
    examples,
    advantages: ["Answers from memory, with no trip to the database"],
    limitations: ["Its cache is private: other servers can hold different copies"],
  },
  talksTo: [n === 1 ? "App 1 cache" : "App 2 cache", "Load balancer", "Products DB"],
});

const appCache = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App ${n} cache`,
  kind: "In-process cache",
  beginner: {
    summary: n === 1 ? "The cook’s own small fridge." : "The other cook’s fridge.",
    analogy: "Like a small fridge at a cook’s station: quick to open, but only that cook uses it.",
    jobs: ["Keeps jars close at hand", "Throws out old or unused jars"],
  },
  advanced: {
    summary:
      n === 1
        ? "Memory inside App server 1’s process: a Map, or an LRU with a lifetime. Fast, but private to this server."
        : "App server 2’s own in-process cache. It fills, expires and goes out of date separately.",
    howItWorks:
      "A key–value store in the app’s memory. Entries leave when their lifetime ends, when the cache is full (least recently used first), or when the code deletes them.",
    responsibilities: ["Keep values by key", "Expire them", "Stay within a size limit"],
    inputs: ["get, set and delete calls from its app server"],
    outputs: ["A cached value, or nothing (a miss)"],
    technologies: [
      "lru-cache (Node)",
      "Caffeine (Java)",
      "IMemoryCache (.NET)",
      "functools.lru_cache (Python)",
    ],
    examples,
    advantages: ["No network hop: an answer in microseconds"],
    limitations: [
      "One per server, so copies can disagree",
      "Empty after every deploy or restart",
      "Uses the app’s own memory",
    ],
  },
  talksTo: [n === 1 ? "App server 1" : "App server 2"],
});

export const en: LocaleText = {
  chapters: {
    inside: "Inside your app",
    "keeping-right": "Keeping it right",
    "using-well": "Using it well",
  },
  scenarios: {
    "shared-object": {
      title: "The shared object",
      summary:
        "One request changes the object it got from the cache, and every later visitor sees the change.",
    },
    "many-misses": {
      title: "Many misses at once",
      summary: "A popular entry expires, and fifty requests run the same query at the same moment.",
    },
  },
  steps: enSteps,
  messages: {
    "get-page": "Get the Kettle’s page",
    "read-product": "Read product 42 from the database",
    "product-row": "The Kettle, price 100",
    "product-row-80": "The Kettle, price 80",
    "ok-page": "The Kettle’s page, at 100",
    "ok-page-80": "The Kettle’s page, at 80",
    "ok-page-100": "The Kettle’s page, at 100",
    "cache-get": "Is product 42 in the cache?",
    "cache-miss": "Not in the cache (MISS)",
    "cache-set": "Keep product 42",
    "cache-hit": "Product 42, from memory (HIT)",
    "memo-lookup": "Is the answer for 100 at 8% noted?",
    "memo-lookup-15": "Is the answer for 100 at 15% noted?",
    "memo-miss": "Not noted: work it out",
    "memo-store": "Note it down: 108",
    "memo-store-15": "Note it down: 115",
    "memo-hit": "108, from the memo",
    "memo-object": "Look up with a new object that looks the same",
    "get-search": "Search the shop",
    "cache-set-search": "Keep the search results (LRU)",
    "map-set-search": "Keep the search results (a Map with no limit)",
    "patch-price": "Set the Kettle’s price to 80",
    "update-price": "Write the new price",
    updated: "Price written",
    "cache-delete": "Delete product 42 from the cache",
    "ok-updated": "Price changed",
    "cache-hit-100": "Product 42 at 100: the old copy (HIT)",
    "get-cart": "Get Kai’s cart",
    "get-cart-mia": "Get Mia’s cart",
    "set-cart-bad": "Keep the cart under “cart”",
    "get-cart-bad": "Get “cart”",
    "cart-kai": "Kai’s cart",
    "ok-cart-kai": "Kai’s cart",
    "ok-cart-wrong": "Kai’s cart, sent to Mia",
    "set-cart-kai": "Keep Kai’s cart under “cart:kai”",
    "get-cart-mia-key": "Get “cart:mia”",
    "ok-cart-mia": "Mia’s own cart",
    "post-checkout": "Check out",
    "read-price": "Read the real price for checkout",
    "price-80": "The price: 80",
    "ok-checkout": "Order placed",
    "rcache-call": "Get product 42 (React cache)",
    "rcache-hit": "The same result, for this request",
    "get-page-vip": "Get the page, as a VIP",
    "cache-ref": "The cached object itself, not a copy",
    mutate: "Lower the price, on the cached object",
    "ok-page-vip": "The page at the VIP price, 80",
    "cache-hit-80": "Product 42 at 80: changed by Kai’s request (HIT)",
    "cache-copy": "A copy of the cached product",
    "ok-page-slow": "The page, after waiting for the database",
    "load-shared": "Wait for the load already running",
    "load-done": "The load is done: 50 answers",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, ordering the Kettle soup.",
        analogy: "Like Kai at the restaurant counter, waiting for soup.",
        jobs: ["Orders pages", "Later shops as a VIP, with a cart"],
      },
      advanced: {
        summary:
          "A shopper; later a VIP with a cart. Every request it sends has already missed its own browser cache.",
        howItWorks: "Its requests reach the load balancer, which picks an app server.",
        responsibilities: ["Send requests to the shop"],
        inputs: ["Answers from the app servers"],
        outputs: ["Requests, some with a session cookie"],
        technologies: ["Any modern browser"],
        examples: ["80 ✓", "VIP: 80"],
        advantages: ["Gets answers faster when the app’s cache hits"],
        limitations: ["Can’t tell whether an answer came from a cache"],
      },
      talksTo: ["Load balancer"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "Mia, ordering the same soup.",
        analogy: "Like the next person in the queue, ordering what everyone orders.",
        jobs: ["Orders the same pages"],
      },
      advanced: {
        summary: "A second shopper, who shows whether data cached for someone else leaks to her.",
        howItWorks: "Her requests may land on either app server, with either cache.",
        responsibilities: ["Send requests to the shop"],
        inputs: ["Answers from the app servers"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["sees 100", "Kai’s cart ✗"],
        advantages: ["Fast answers from a warm cache"],
        limitations: ["Sees whatever the cache holds: old, or someone else’s"],
      },
      talksTo: ["Load balancer"],
    },
    lb: {
      name: "Load balancer",
      kind: "Load balancer",
      beginner: {
        summary: "The person at the counter, sending each order to one of the cooks.",
        analogy: "Like the counter person who hands orders to the cooks in turn.",
        jobs: ["Takes every order", "Hands it to a cook, taking turns"],
      },
      advanced: {
        summary:
          "Spreads requests over the app servers, so two requests for the same thing can land on different servers, with different caches.",
        howItWorks:
          "It forwards each request to one app server, here in turn (round robin). It doesn’t cache anything itself in this module.",
        responsibilities: ["Spread the load", "Skip servers that are down"],
        inputs: ["Requests from browsers"],
        outputs: ["Requests to the app servers"],
        technologies: ["nginx", "HAProxy", "AWS Application Load Balancer", "Envoy"],
        examples: ["to app 1, then app 2"],
        advantages: ["More servers, more capacity"],
        limitations: ["Each server it adds brings another separate cache"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "App server 1", "App server 2"],
    },
    app1: appServer(1, ["reads product 42", "price 100 → 80"]),
    cache1: appCache(1, ["stored product:42", "HIT · 0 ms"]),
    app2: appServer(2, ["same query again"]),
    cache2: appCache(2, ["still 100", "no limit: +45 MB"]),
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The big storeroom, a long walk away.",
        analogy: "Like the storeroom at the back, where everything really is.",
        jobs: ["Keeps the real products and prices"],
      },
      advanced: {
        summary:
          "Where the products really live. Every cache hit is a query it doesn’t have to run, and checkout still reads from here.",
        howItWorks: "The app servers query it on a cache miss, and write to it on a change.",
        responsibilities: ["Store the products", "Answer the app’s queries", "Take the writes"],
        inputs: ["Queries and updates from the app servers"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["query: 50 ms", "price = 80"],
        advantages: ["Always has the real value"],
        limitations: ["Gets every miss, including fifty at once"],
      },
      talksTo: ["App server 1", "App server 2"],
    },
  },
  badges: {
    turns: "to app 1, then app 2",
    "reads-42": "reads product 42",
    "query-50": "query: 50 ms",
    "same-query": "same query again",
    "not-used": "not used yet",
    "both-app1": "both to app 1 for now",
    "miss-42": "MISS: product:42",
    "one-query": "1 query",
    "stored-42": "stored product:42",
    "hit-0ms": "HIT · 0 ms",
    "not-asked": "not asked ✓",
    ptax: "priceWithTax(100, 0.08)",
    "three-two": "3 calls, 2 runs",
    "new-object-miss": "new {id:42}: MISS",
    "max-ttl": "max 1,000 · TTL 5 min",
    searches: "200,000 searches",
    "full-least-used": "full? least used goes",
    "no-limit": "no limit: +45 MB",
    "price-change": "price 100 → 80",
    "price-80": "price = 80",
    "deleted-42": "deleted product:42",
    "eighty-ok": "80 ✓",
    "still-100": "still 100",
    "sees-100": "sees 100",
    "eighty-fresh": "80, fresh",
    "until-ttl": "100 until TTL ends",
    "delete-both": "delete sent to both",
    "deleted-too": "deleted too ✓",
    "key-cart-bad": "key: cart (no user!)",
    "kais-cart": "Kai’s cart ✗",
    "key-cart-kai": "key: cart:kai ✓",
    "own-cart": "her own cart ✓",
    "checkout-db": "checkout reads here",
    "three-parts": "3 parts ask for 42",
    "one-lookup": "1 lookup per request",
    "new-request": "new request: fresh",
    "vip-x08": "VIP: price × 0.8",
    "cached-now-80": "cached copy now 80",
    "eighty-not-100": "80, not 100 ✗",
    "copy-read": "copy on every read",
    "vip-80": "VIP: 80",
    "hundred-ok": "100 ✓",
    "miss-count": "MISS ×{count}",
    "fifty-queries": "50 same queries",
    "slow-db": "slow: waited on DB",
    "share-pending": "share the pending load",
    "one-load-fifty": "1 load, 50 answers",
  },
  glossary: {
    "application-cache": {
      term: "Application cache",
      definition:
        "A cache your own code manages, in the app’s memory, for data it has already loaded or worked out.",
    },
    "cache-aside": {
      term: "Cache-aside",
      definition:
        "Look in the cache; on a miss, load from the database, keep a copy, and return it. Also called lazy loading.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "The name a value is kept under, like product:42. Everything that changes the answer belongs in it.",
    },
    memoization: {
      term: "Memoization",
      definition:
        "Caching a function’s result by its arguments, so the same call isn’t worked out twice.",
    },
    "pure-function": {
      term: "Pure function",
      definition:
        "A function that always gives the same result for the same arguments, and changes nothing else.",
    },
    ttl: {
      term: "TTL",
      definition: "Time to live: how long a cached entry may be used before it expires.",
    },
    lru: {
      term: "LRU eviction",
      definition: "When the cache is full, removing the least recently used entries first.",
    },
    "cache-invalidation": {
      term: "Cache invalidation",
      definition: "Removing or replacing a cached copy when the real data changes.",
    },
    "write-through": {
      term: "Write-through",
      definition: "Updating the cache in the same step as the database, on every write.",
    },
    "local-cache": {
      term: "Local cache",
      definition:
        "A cache inside one app instance’s memory. Each instance has its own, and they can disagree.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition:
        "One cache that every app instance uses, such as Redis, so they all see the same copy.",
    },
    "negative-caching": {
      term: "Negative caching",
      definition:
        "Caching the answer “not found” too, so a missing item doesn’t send every request to the database.",
    },
    "request-scoped-cache": {
      term: "Request-scoped cache",
      definition:
        "A cache that lives for one request only, such as React’s cache() or a DataLoader made per request.",
    },
    "shared-reference": {
      term: "Shared reference",
      definition:
        "Two parts of the code holding the same object, so a change made by one is seen by the other.",
    },
    "deep-copy": {
      term: "Deep copy",
      definition: "A copy of an object and everything inside it, such as structuredClone() makes.",
    },
    "thundering-herd": {
      term: "Thundering herd",
      definition:
        "Many requests missing the same key at once, and each running the same query. Also called dog piling.",
    },
    "request-coalescing": {
      term: "Request coalescing",
      definition:
        "Letting callers who ask for the same key at once share one load, instead of each starting their own.",
    },
  },
};
