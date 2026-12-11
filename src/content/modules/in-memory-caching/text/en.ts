import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * In-Memory Caching module, English. SERVER ONLY.
 * Source: docs/modules/in-memory-caching.md (approved 2026-12-10).
 */

const appServer = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App server ${n}`,
  kind: "App server",
  beginner: {
    summary: n === 1 ? "A cook at their station." : "Another cook, using the same walk-in fridge.",
    analogy:
      n === 1
        ? "Like a cook who checks the walk-in fridge before walking to the storeroom."
        : "Like a second cook who opens the same walk-in fridge, and finds what the first cook put there.",
    jobs: ["Cooks every order sent to them", "Checks the walk-in fridge first"],
  },
  advanced: {
    summary:
      n === 1
        ? "The shop’s app. Runs the cache code: get, load on a miss, set with a lifetime, delete after a write, and carry on when the cache fails."
        : "A second copy of the app. It reads the same cache as App server 1, so it sees the same data.",
    howItWorks:
      "For each lookup it sends GET to the shared cache over the network. On a miss it reads the database, stores the answer as JSON with a lifetime, and returns it. After a write it deletes the key.",
    responsibilities: [
      "Pick the keys and the lifetimes",
      "Turn objects into strings and back",
      "Delete the key after a write",
      "Keep working when the cache fails",
    ],
    inputs: ["Requests from the load balancer"],
    outputs: ["Answers", "Commands to the shared cache", "Queries for what the cache missed"],
    technologies: ["Node.js with node-redis, Spring, ASP.NET Core, Django"],
    examples,
    advantages: ["Gets hits on data that another server loaded"],
    limitations: ["Every cache read is a trip over the network"],
  },
  talksTo: ["Load balancer", "Shared cache", "Products DB"],
});

export const en: LocaleText = {
  chapters: {
    "one-fridge": "One fridge for everyone",
    "not-free": "Fast, but not free",
    "running-it": "Choosing and running it",
  },
  scenarios: {
    "full-fridge": {
      title: "The full fridge",
      summary:
        "The cache is full and has no rule for what to remove, so a cache write fails, and so does the page.",
    },
    "cache-down": {
      title: "The cache went down",
      summary:
        "The shared cache stops answering, and every request waits for it, even though the database is fine.",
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
    "redis-ping": "Is the cache there?",
    "redis-pong": "Yes: the cache answers",
    "redis-get": "Is product 42 in the shared cache?",
    "redis-nil": "Not in the cache (MISS)",
    "redis-set": "Keep product 42 for five minutes",
    "redis-ok": "Stored",
    "redis-hit": "Product 42, as a string (HIT)",
    "redis-set-json": "Keep product 42, turned into JSON text",
    "redis-json": "Product 42 as JSON text: the date is a string now",
    "redis-get-43": "Is product 43 in the cache?",
    "redis-hit-43": "Product 43 (HIT)",
    "redis-get-44": "Is product 44 in the cache?",
    "redis-hit-44": "Product 44 (HIT)",
    "redis-mget": "Get products 42, 43 and 44 in one command",
    "redis-mget-reply": "All three products, in one reply",
    "patch-price": "Set the Kettle’s price to 80",
    "update-price": "Write the new price",
    updated: "Price written",
    "redis-del": "Delete product 42 from the shared cache",
    "redis-del-1": "Deleted: one key",
    "ok-updated": "Price changed",
    "redis-set-80": "Keep product 42 at 80 for five minutes",
    "get-search": "Search the shop",
    "read-search": "Find the matching products",
    "search-rows": "The matching products",
    "redis-get-search": "Are these search results in the cache?",
    "redis-set-search": "Keep the search results for five minutes",
    "ok-search": "The search results",
    "redis-hset": "Change just the price field of product 42",
    "redis-hset-reply": "Field updated",
    "redis-incr": "Add one to the Kettle’s view count",
    "redis-incr-reply": "The new count: 1013",
    "redis-oom": "Refused: the cache is out of memory",
    "err-500": "The page failed, because the cache write threw",
    "err-timeout": "The page failed, after waiting for the cache",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, ordering the Kettle soup.",
        analogy: "Like Kai at the restaurant counter, waiting for soup.",
        jobs: ["Orders pages", "Searches the shop"],
      },
      advanced: {
        summary: "A shopper. It talks to the load balancer, never to the cache.",
        howItWorks: "Its requests reach the load balancer, which picks an app server.",
        responsibilities: ["Send requests to the shop"],
        inputs: ["Answers from the app servers"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["can’t reach the cache ✓", "page loads ✓"],
        advantages: ["Gets answers faster when the shared cache hits"],
        limitations: ["Waits too, if the app waits for a dead cache"],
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
        summary: "A second shopper, who shows that a load on one server is a hit on the other.",
        howItWorks: "Her requests may land on either app server; both use the same cache.",
        responsibilities: ["Send requests to the shop"],
        inputs: ["Answers from the app servers"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["80 ✓", "page timed out ✗"],
        advantages: ["Fast answers from a warm cache, whichever server she lands on"],
        limitations: ["Gets nothing, if the app waits for a dead cache"],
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
          "Spreads requests over the app servers. With a shared cache, it no longer matters which server a request lands on.",
        howItWorks:
          "It forwards each request to one app server, here in turn (round robin). It doesn’t cache anything itself in this module.",
        responsibilities: ["Spread the load", "Skip servers that are down"],
        inputs: ["Requests from browsers"],
        outputs: ["Requests to the app servers"],
        technologies: ["nginx", "HAProxy", "AWS Application Load Balancer", "Envoy"],
        examples: ["to app 1, then app 2"],
        advantages: ["More servers, more capacity, and one cache for all of them"],
        limitations: ["Doesn’t know whether the cache behind the apps is up"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "App server 1", "App server 2"],
    },
    app1: appServer(1, ["uses the shared cache", "price 100 → 80", "SET → OOM error"]),
    app2: appServer(2, ["HIT from app 1’s load", "updatedAt is a string"]),
    redis: {
      name: "Shared cache",
      kind: "In-memory store",
      beginner: {
        summary: "The walk-in fridge that every cook shares.",
        analogy:
          "Like a walk-in fridge just off the kitchen: closer than the storeroom, the same for every cook, but empty after a power cut.",
        jobs: ["Keeps labelled boxes for every cook", "Throws out old boxes when it’s full"],
      },
      advanced: {
        summary:
          "An in-memory store on its own server. One copy of each key for every app server; a trip over the network; a memory limit and an eviction policy; empty after a restart unless it saves to disk.",
        howItWorks:
          "It keeps keys and values in RAM and answers commands over TCP. Keys leave when their lifetime ends, when memory is full (by the eviction policy), or when the app deletes them.",
        responsibilities: [
          "Keep values by key, with a lifetime",
          "Stay within maxmemory",
          "Answer only trusted clients",
        ],
        inputs: ["Commands from the app servers: GET, SET, DEL, MGET"],
        outputs: ["Values as strings, or nil (a miss)"],
        technologies: ["Redis", "Valkey", "Memcached", "Amazon ElastiCache", "Azure Managed Redis"],
        examples: ["HIT from app 1’s load", "allkeys-lru: old keys go"],
        advantages: [
          "One copy for every server: one delete reaches them all",
          "Much faster than the database",
        ],
        limitations: [
          "A trip over the network on every read",
          "Another service to run, secure and watch",
          "Memory only: a restart can empty it",
        ],
      },
      talksTo: ["App server 1", "App server 2"],
    },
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
          "Where the products really live, and the copy that always wins. It serves the misses, and every read while the cache is cold or down.",
        howItWorks: "The app servers query it on a cache miss, and write to it on a change.",
        responsibilities: ["Store the products", "Answer the app’s queries", "Take the writes"],
        inputs: ["Queries and updates from the app servers"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["1 query · 50 ms", "serving every read"],
        advantages: ["Always has the real value"],
        limitations: ["Gets every read when the cache is empty or down"],
      },
      talksTo: ["App server 1", "App server 2"],
    },
  },
  badges: {
    turns: "to app 1, then app 2",
    "uses-shared": "uses the shared cache",
    "same-cache": "the same cache",
    "one-copy": "one copy for everyone",
    "real-data": "still the real data",
    "miss-42": "MISS: product:42",
    "query-50": "1 query · 50 ms",
    "set-ex": "SET … EX 300",
    "hit-from-app1": "HIT from app 1’s load",
    "not-asked": "not asked ✓",
    stringify: "JSON.stringify(p)",
    bytes: "bytes, not objects",
    "date-string": "updatedAt is a string",
    "in-process": "in-process: ~0 ms",
    trip: "~0.2 ms a trip",
    "db-50": "about 50 ms",
    "three-trips": "3 keys, 3 trips",
    mget: "MGET: 1 trip",
    "price-change": "price 100 → 80",
    "price-80": "price = 80",
    "del-42": "DEL product:42",
    "loads-80": "MISS → loads 80",
    "eighty-ok": "80 ✓",
    searches: "200,000 searches",
    maxmemory: "maxmemory 100mb",
    "lru-goes": "allkeys-lru: old keys go",
    "load-again": "gone? load it again",
    hset: "HSET: just the price",
    incr: "INCR views:42",
    types: "strings, hashes, sets…",
    "no-reach": "can’t reach the cache ✓",
    restarted: "restarted: empty",
    misses: "MISS, MISS, MISS",
    "every-read": "every read, for now",
    refilled: "refilled by reads",
    noeviction: "noeviction: full",
    oom: "SET → OOM error",
    "page-failed": "page failed ✗",
    "get-works": "GET still works",
    "room-made": "allkeys-lru: room made",
    "log-go-on": "set failed? log, go on",
    "page-loads": "page loads ✓",
    "not-answering": "not answering ✗",
    "waits-5s": "waits 5 s, then fails",
    "timed-out": "page timed out ✗",
    "up-not-asked": "up, but not asked",
    "short-wait": "cache: 50 ms, then DB",
    "serving-all": "serving every read",
    slower: "page ✓, a bit slower",
  },
  glossary: {
    "in-memory-store": {
      term: "In-memory store",
      definition:
        "A server that keeps data in RAM and answers over the network, such as Redis or Memcached.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "One cache that every app instance uses, so they all see the same copy.",
    },
    "cache-aside": {
      term: "Cache-aside",
      definition:
        "Look in the cache; on a miss, load from the database, keep a copy, and return it. Also called lazy loading.",
    },
    ttl: {
      term: "TTL",
      definition: "Time to live: how long a cached entry may be used before it expires.",
    },
    serialization: {
      term: "Serialization",
      definition:
        "Turning an object into text or bytes to store or send it, and parsing it back later, for example with JSON.",
    },
    "round-trip": {
      term: "Round trip",
      definition:
        "A request going to a server and its reply coming back. Every cache command costs one.",
    },
    pipelining: {
      term: "Pipelining",
      definition:
        "Sending several commands without waiting for each reply, so they share one round trip.",
    },
    "cache-invalidation": {
      term: "Cache invalidation",
      definition: "Removing or replacing a cached copy when the real data changes.",
    },
    "eviction-policy": {
      term: "Eviction policy",
      definition:
        "The rule for what a full cache removes to make room, such as allkeys-lru. Redis’s default, noeviction, removes nothing.",
    },
    lru: {
      term: "LRU eviction",
      definition: "When the cache is full, removing the least recently used entries first.",
    },
    hash: {
      term: "Hash",
      definition:
        "A Redis value made of field–value pairs, like a small object, so one field can change on its own.",
    },
    acl: {
      term: "Access control list (ACL)",
      definition:
        "Named users with their own passwords and allowed commands. Redis’s recommended way to authenticate, since Redis 6.",
    },
    ephemeral: {
      term: "Ephemeral data",
      definition:
        "Data that can disappear at any time, such as a cache’s contents after a restart.",
    },
    "cold-cache": {
      term: "Cold cache",
      definition:
        "An empty cache, after a restart or a deploy. Every read misses until it fills again.",
    },
    oom: {
      term: "Out of memory (OOM)",
      definition:
        "Redis’s error when a command needs more memory than maxmemory allows and nothing can be removed.",
    },
    "critical-dependency": {
      term: "Critical dependency",
      definition:
        "Something the app can’t work without. A cache shouldn’t be one: the real data is still in the database.",
    },
    fallback: {
      term: "Fallback",
      definition:
        "What the app does when something fails, like reading the database when the cache doesn’t answer.",
    },
    "circuit-breaker": {
      term: "Circuit breaker",
      definition:
        "After repeated failures, stop calling a service for a while and use the fallback straight away.",
    },
  },
};
