import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Cache Expiration module, English. SERVER ONLY.
 * Source: docs/modules/cache-expiration.md (approved 2026-12-11).
 */

interface Copy {
  name: string;
  simple: string;
  analogy: string;
  summary: string;
  examples: string[];
}

/** The three copies are keys in one Redis server; only their place in the story differs. */
const copyInRedis = (copy: Copy): ComponentDoc => ({
  name: copy.name,
  kind: "Copy in the shared cache",
  beginner: {
    summary: copy.simple,
    analogy: copy.analogy,
    jobs: ["Answers quickly, until its sticker says it’s too old"],
  },
  advanced: {
    summary: copy.summary,
    howItWorks:
      "It’s stored with a lifetime, and Redis remembers when that ends. After that, it’s removed when it’s next asked for, or by a sweep in the background. The three copies are drawn apart, but they share one Redis server and its memory.",
    responsibilities: ["Hold one product", "Stop being used when its time is up"],
    inputs: ["SET, HSET and GETEX from the app server"],
    outputs: ["The product, or nil (a miss)"],
    technologies: ["Redis", "Valkey", "Memcached"],
    examples: copy.examples,
    advantages: ["Saves a trip to the database"],
    limitations: [
      "Can be out of date until its lifetime ends",
      "Can be removed early, when memory is full",
    ],
  },
  talksTo: ["App server"],
});

export const en: LocaleText = {
  chapters: {
    "how-it-works": "How a use-by date works",
    choosing: "Choosing a lifetime",
    "real-system": "In a real system",
  },
  scenarios: {
    "never-changed": {
      title: "The price that never changed",
      summary: "Every read starts the clock again, so the most popular copy never expires.",
    },
    "not-there": {
      title: "The product that isn’t there",
      summary: "A product that doesn’t exist is never cached, so every lookup hits the database.",
    },
  },
  steps: enSteps,
  messages: {
    "get-kettle": "Get the Kettle",
    "get-mug": "Get the Mug",
    "ok-100": "The Kettle, at 100",
    "ok-80": "The Kettle, at 80",
    "ok-60": "The Kettle, to keep for 60 seconds",
    "ok-12": "The Kettle, to keep for the 12 seconds that are left",
    "not-found": "There’s no such product",
    "get-42": "Is there a copy of the Kettle?",
    "get-43": "Is there a copy of the Mug?",
    "get-44": "Is there a copy of the Toaster?",
    "getex-42": "Read the Kettle’s copy, and start its clock again",
    "getex-43": "Read the Mug’s copy, and start its clock again",
    "hit-42": "The Kettle, from its copy (HIT)",
    nil: "No copy (MISS)",
    "set-42": "Keep the Kettle for five minutes",
    "set-43": "Keep the Mug for five minutes",
    "set-44": "Keep the Toaster for five minutes",
    "set-42-80": "Keep the Kettle, at its new price",
    "set-42-random": "Keep the Kettle for 312 seconds",
    "set-43-random": "Keep the Mug for 341 seconds",
    "set-44-random": "Keep the Toaster for 327 seconds",
    "set-44-plain": "Keep the Toaster, with no lifetime",
    "set-45": "Keep a new product: one must make room",
    "hset-43": "Change one field of the Mug’s copy",
    "ttl-42": "How long has the Kettle’s copy got left?",
    "ttl-12": "12 seconds",
    "set-no": "Remember for 30 seconds that there’s no Mug",
    "hit-no": "The stored “no” (HIT)",
    "read-42": "Read the Kettle from the database",
    "read-43": "Look for the Mug in the database",
    "read-any": "Read one product from the database",
    "row-100": "The Kettle, price 100",
    "row-80": "The Kettle, price 80",
    "row-none": "Nothing found",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, who’d like some soup.",
        analogy: "Like a customer at the table, who can’t see any of the stickers.",
        jobs: ["Asks for products"],
      },
      advanced: {
        summary:
          "A shopper with a product’s page open. In step 7, the page keeps a copy in its own memory, with its own lifetime.",
        howItWorks:
          "It asks for a product through the CDN. A data library in the page, such as TanStack Query, can keep the answer for a while.",
        responsibilities: ["Show the product", "Keep its own copy no longer than it should"],
        inputs: ["Answers, and how long they may be kept"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["sees 100 ✗", "5 min old at most ✓"],
        advantages: ["With a copy of its own, it needs no request at all"],
        limitations: ["Can’t tell how old an answer is, unless it’s told"],
      },
      talksTo: ["CDN"],
    },
    cdn: {
      name: "CDN",
      kind: "Edge cache",
      beginner: {
        summary: "The counter at the front, where soup can wait for a minute.",
        analogy: "Like the shelf between the kitchen and the tables.",
        jobs: ["Passes requests on", "Keeps a copy in step 7"],
      },
      advanced: {
        summary:
          "Passes requests on to the app server. In step 7 it keeps a copy too, for as long as Cache-Control says.",
        howItWorks:
          "It keeps an answer for its max-age, counted from when the answer arrived, less any Age that came with it. To keep the story simple, it keeps nothing here until step 7.",
        responsibilities: ["Pass requests on", "Keep copies no longer than Cache-Control says"],
        inputs: ["Requests from browsers", "Answers from the app server"],
        outputs: ["Answers, with the Age of any copy"],
        technologies: ["Cloudflare", "Fastly", "Amazon CloudFront", "Google Cloud CDN"],
        examples: ["+ 60 s"],
        advantages: ["Answers close to the shopper"],
        limitations: ["One more clock to count when you work out how old data can be"],
      },
      talksTo: ["Kai’s browser", "App server"],
    },
    app: {
      name: "App server",
      kind: "App server",
      beginner: {
        summary: "The cook, who writes the stickers.",
        analogy: "Like a cook who decides how long each soup will keep.",
        jobs: ["Fetches soup from the storeroom", "Writes a sticker for every box"],
      },
      advanced: {
        summary: "Loads the copies, and chooses every lifetime. Redis only does what it’s told.",
        howItWorks:
          "It looks for a copy first. On a miss it reads the database, and stores the answer with a lifetime that suits the data, plus a little randomness.",
        responsibilities: [
          "Choose a lifetime for each kind of data",
          "Set one on every write to the cache",
          "Pass on the time left to the next cache",
        ],
        inputs: ["Requests from the CDN", "Copies from Redis, rows from the database"],
        outputs: ["Answers", "Copies, each with a lifetime"],
        technologies: ["Node.js with node-redis", "Spring", "ASP.NET Core", "Django"],
        examples: ["HIT: no trip", "adds a random bit"],
        advantages: ["All the lifetimes are chosen in one place"],
        limitations: ["One SET that forgets the lifetime leaves a copy forever"],
      },
      talksTo: ["CDN", "Kettle’s copy", "Mug’s copy", "Toaster’s copy", "Products DB"],
    },
    kettle: copyInRedis({
      name: "Kettle’s copy",
      simple: "A box of Kettle soup in the fridge, with its own sticker.",
      analogy: "Like the box everyone keeps opening.",
      summary:
        "The key product:42 in the shared Redis server, with its own clock. It’s the popular one, so it’s the one that a sliding lifetime never lets go.",
      examples: ["180 s left", "a day later: still 100"],
    }),
    mug: copyInRedis({
      name: "Mug’s copy",
      simple: "A box of Mug soup in the fridge, with its own sticker.",
      analogy: "Like a box with an egg timer on the lid.",
      summary:
        "The key product:43 in the shared Redis server, with its own clock. It’s the one that slides in step 5, and goes off sale in “The product that isn’t there”.",
      examples: ["sliding: 300 s again", "no Mug, for 30 s"],
    }),
    toaster: copyInRedis({
      name: "Toaster’s copy",
      simple: "A box of Toaster soup in the fridge, with its own sticker.",
      analogy: "Like the box at the back that hardly anybody opens.",
      summary:
        "The key product:44 in the shared Redis server, with its own clock. Hardly anybody reads it, so it shows what happens to copies nobody asks for.",
      examples: ["unused: gone", "SET: no use-by ✗"],
    }),
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The storeroom, where the soup really comes from.",
        analogy: "Like a storeroom that’s a long walk away.",
        jobs: ["Keeps the real products and prices"],
      },
      advanced: {
        summary:
          "Where the products really live. Every expired copy costs it a read, so lifetimes decide how busy it is.",
        howItWorks: "The app server queries it whenever there’s no copy to use.",
        responsibilities: ["Store the products", "Answer the misses"],
        inputs: ["Queries from the app server"],
        outputs: ["Product rows, or none"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["10,000 reads at once", "2 reads a minute ✓"],
        advantages: ["Always has the real value"],
        limitations: ["Swamped when lots of copies expire together"],
      },
      talksTo: ["App server"],
    },
  },
  // `{count}` is replaced by a number of seconds.
  badges: {
    left: "{count} s left",
    hit: "HIT: no trip",
    expired: "0 s left: expired",
    "read-again": "read again",
    "new-300": "a new 300 s",
    "still-here": "expired, still here",
    "this-too": "this one too",
    touched: "touched: removed",
    swept: "swept away ✓",
    "not-yet": "not found yet",
    "set-ex": "SET EX: a new 300 s",
    hset: "HSET: still 120 s left",
    "no-use-by": "SET: no use-by ✗",
    "ten-s": "10 s: 91% saved",
    "one-min": "1 min: 98% saved",
    "one-h": "1 h: 99.97% saved",
    sale: "sale: prices go down",
    "wrong-10s": "wrong for ≤ 10 s",
    "wrong-1min": "wrong for ≤ 1 min",
    "wrong-1h": "wrong for ≤ 1 hour ✗",
    fixed: "fixed: {count} s left",
    sliding: "sliding: 300 s again",
    unused: "unused: gone",
    flood: "10,000 reads at once",
    random: "adds a random bit",
    copes: "about 200 a second ✓",
    "price-100-80": "price 100 → 80",
    "old-300": "old, for up to 300 s",
    "plus-60": "+ 60 s",
    "seven-min": "+ 60 s: 7 min old ✗",
    "time-left": "passes on time left",
    "five-min": "5 min old at most ✓",
    full: "full: one must go",
    "reads-900": "900 reads, 2 min ago",
    "reads-40": "40 reads, 1 min ago",
    "reads-1": "1 read, just now",
    lru: "LRU: this one goes ✗",
    lfu: "LFU: this one goes ✓",
    "price-80": "price = 80",
    "day-later": "a day later: still 100",
    "sees-100": "sees 100 ✗",
    "hour-most": "1 hour at most",
    "hour-up": "1 hour: time’s up",
    "loads-80": "loads 80",
    "sees-80": "sees 80 ✓",
    nothing: "nothing here: MISS",
    "for-nothing": "600 reads for nothing",
    "code-404": "404 Not Found",
    "no-mug": "no Mug, for 30 s",
    "two-reads": "2 reads a minute ✓",
    "quick-404": "404, but quick ✓",
  },
  glossary: {
    ttl: {
      term: "Time to live (TTL)",
      definition:
        "How long a copy may be used, usually in seconds. When it ends, the copy expires.",
    },
    "passive-expiration": {
      term: "Passive expiration",
      definition: "Removing an expired copy when somebody asks for it.",
    },
    "active-expiration": {
      term: "Active expiration",
      definition: "Looking for expired copies in the background, and removing them.",
    },
    "volatile-key": {
      term: "Volatile key",
      definition: "Redis’s name for a key that has a lifetime.",
    },
    "hit-rate": {
      term: "Hit rate",
      definition: "The share of lookups that a cache can answer itself.",
    },
    staleness: {
      term: "Staleness",
      definition: "How out of date a copy is, compared with the real data.",
    },
    "absolute-expiration": {
      term: "Absolute expiration",
      definition: "A lifetime counted from when the copy was stored, however often it’s read.",
    },
    "sliding-expiration": {
      term: "Sliding expiration",
      definition: "A lifetime that starts again every time the copy is read.",
    },
    jitter: {
      term: "Jitter",
      definition: "A little randomness added to a time, so that things don’t all happen together.",
    },
    "stale-time": {
      term: "staleTime",
      definition:
        "In TanStack Query, how long an answer is trusted before it may be fetched again.",
    },
    "gc-time": {
      term: "gcTime",
      definition:
        "In TanStack Query, how long an answer is kept in memory once nothing on screen uses it.",
    },
    eviction: {
      term: "Eviction",
      definition: "Removing a copy early, to make room for another.",
    },
    lru: {
      term: "LRU",
      definition: "Least recently used: when there’s no room, remove the copy used longest ago.",
    },
    lfu: {
      term: "LFU",
      definition: "Least frequently used: when there’s no room, remove the copy used least often.",
    },
    "cache-penetration": {
      term: "Cache penetration",
      definition:
        "When lookups for something that doesn’t exist go straight through the cache to the database, every time.",
    },
    "negative-caching": {
      term: "Negative caching",
      definition: "Keeping a “not found” answer for a short time, so nobody has to look again.",
    },
  },
};
