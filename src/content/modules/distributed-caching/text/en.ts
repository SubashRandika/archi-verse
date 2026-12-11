import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Distributed Caching module, English. SERVER ONLY.
 * Source: docs/modules/distributed-caching.md (approved 2026-12-11).
 */

interface CacheServer {
  name: string;
  kind: string;
  simple: string;
  analogy: string;
  summary: string;
  examples: string[];
  talksTo?: string[];
}

/** The cache servers do the same job; only their place in the story differs. */
const cacheServer = (server: CacheServer): ComponentDoc => ({
  name: server.name,
  kind: server.kind,
  beginner: {
    summary: server.simple,
    analogy: server.analogy,
    jobs: ["Keeps its share of the boxes", "Points to the right fridge when a box isn’t its own"],
  },
  advanced: {
    summary: server.summary,
    howItWorks:
      "It answers commands for the slots it holds, and replies MOVED for any other slot. The servers also talk to each other all the time, so they notice when one disappears.",
    responsibilities: [
      "Hold the keys of its slots",
      "Redirect clients to the right server",
      "Help decide when another server is down",
    ],
    inputs: ["Commands from the app servers: GET, SET, DEL"],
    outputs: ["Values, nil (a miss), or a MOVED redirect"],
    technologies: [
      "Redis Cluster",
      "Valkey Cluster",
      "Memcached",
      "Amazon ElastiCache",
      "Azure Managed Redis",
    ],
    examples: server.examples,
    advantages: ["Holds only a share of the keys, and takes only a share of the traffic"],
    limitations: [
      "All the traffic for one key lands on one server",
      "Without a replica, its keys are gone when it stops",
    ],
  },
  talksTo: server.talksTo ?? ["App server"],
});

export const en: LocaleText = {
  chapters: {
    splitting: "Splitting the fridge",
    "redis-cluster": "How Redis Cluster does it",
    breaking: "When a fridge breaks",
  },
  scenarios: {
    "hot-key": {
      title: "The hot key",
      summary:
        "Everyone wants the same thing, so one cache server is swamped while the others sit idle.",
    },
    "no-spare": {
      title: "No spare fridge",
      summary: "One server with no replica dies, and the whole cluster stops answering.",
    },
  },
  steps: enSteps,
  messages: {
    "get-kettle": "Get the Kettle’s page",
    "get-mug": "Get the Mug’s page",
    "get-toaster": "Get the Toaster’s page",
    "get-three": "Compare three products",
    "ok-kettle": "The Kettle’s page, at 100",
    "ok-mug": "The Mug’s page",
    "ok-toaster": "The Toaster’s page",
    "ok-three": "The comparison page",
    "read-42": "Read the Kettle from the database",
    "row-42": "The Kettle, price 100",
    "read-44": "Read the Toaster from the database",
    "row-44": "The Toaster, price 60",
    "get-42": "Is the Kettle in this cache?",
    "hit-42": "The Kettle, from the cache (HIT)",
    "get-43": "Is the Mug in this cache?",
    "hit-43": "The Mug, from the cache (HIT)",
    "get-44": "Is the Toaster in this cache?",
    "hit-44": "The Toaster, from the cache (HIT)",
    "get-50": "Is product 50 in this cache?",
    "hit-50": "Product 50, from the cache (HIT)",
    nil: "Not in this cache (MISS)",
    "set-key": "Keep a copy on Cache D",
    "moved-43": "That slot is on Cache D now",
    "mget-three": "Get three products in one command",
    crossslot: "Refused: the keys are in different slots",
    "mget-tag": "Get two keys with the same tag",
    "hit-tag": "Both values, in one reply",
    "copy-42": "A copy of the Kettle, for the replica",
    "patch-price": "Set the Kettle’s price to 80",
    "update-price": "Write the new price",
    updated: "Price written",
    "del-42": "Delete the Kettle from the cache",
    "del-1": "Deleted: one key",
    "ok-updated": "Price changed",
    clusterdown: "Refused: the cluster is down",
    "err-500": "The page failed: no cache server would answer",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, ordering the Kettle soup.",
        analogy: "Like a customer who only sees the soup, never the fridges.",
        jobs: ["Orders pages"],
      },
      advanced: {
        summary:
          "A shopper. It talks to the app server, and never knows how many caches there are.",
        howItWorks: "It asks for a page, and the app server gathers what the page needs.",
        responsibilities: ["Send requests to the shop"],
        inputs: ["Pages from the app server"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["the Kettle’s on TV!", "page loads ✓"],
        advantages: ["Nothing changes for it when the cache grows"],
        limitations: ["Can’t tell an old copy from a new one"],
      },
      talksTo: ["App server"],
    },
    app: {
      name: "App server",
      kind: "App server",
      beginner: {
        summary: "A cook, with the chart of fridges on the wall.",
        analogy: "Like a cook who reads the label, checks the chart, and opens the right fridge.",
        jobs: ["Works out which fridge to open", "Fixes the chart when a shelf moves"],
      },
      advanced: {
        summary:
          "The shop’s app, standing for all of its copies. Its cluster client works out each key’s slot, keeps the map of slots to servers, and follows redirects.",
        howItWorks:
          "For each key it calculates the slot, looks up which server holds it, and asks that server directly. If the answer is MOVED, it asks again in the right place and refreshes its map.",
        responsibilities: [
          "Pick the right cache server for each key",
          "Keep the slot map up to date",
          "Fall back to the database when a cache server fails",
        ],
        inputs: ["Requests from browsers", "Values and redirects from the caches"],
        outputs: ["Commands to the cache servers", "Queries for what they missed"],
        technologies: [
          "Node.js with node-redis’s createCluster",
          "Cluster clients in most languages",
        ],
        examples: ["hash(product:42) → C", "map updated"],
        advantages: ["Goes straight to the right server, with no proxy in between"],
        limitations: [
          "Its map can be out of date for a moment",
          "Can’t use one command across slots",
        ],
      },
      talksTo: ["Kai’s browser", "Cache A", "Cache B", "Cache C", "Cache D", "Products DB"],
    },
    "cache-a": cacheServer({
      name: "Cache A",
      kind: "Cache server",
      simple: "The first walk-in fridge.",
      analogy: "Like one fridge in a row, with its own share of the shelves.",
      summary:
        "A primary with slots 0–5460, about a third of the keys. It also votes when another primary disappears.",
      examples: ["1/3 of the keys", "C is gone: agreed"],
    }),
    "cache-b": cacheServer({
      name: "Cache B",
      kind: "Cache server",
      simple: "The second walk-in fridge.",
      analogy: "Like the middle fridge in the row, which hands some shelves to the new one.",
      summary: "A primary with slots 5461–10922, until some of them move to Cache D.",
      examples: ["another 1/3", "MOVED 8329 → D"],
    }),
    "cache-c": cacheServer({
      name: "Cache C",
      kind: "Cache server",
      simple: "The third walk-in fridge, where the Kettle lives.",
      analogy: "Like the fridge with everyone’s favourite soup in it.",
      summary:
        "A primary with slots 10923–16383, including the Kettle’s. It’s the one that gets the rush, and the one that breaks.",
      examples: ["the Kettle: HIT", "all for product:42"],
      talksTo: ["App server", "Cache C replica"],
    }),
    "cache-d": cacheServer({
      name: "Cache D",
      kind: "Cache server",
      simple: "The new fridge.",
      analogy: "Like a new fridge that takes over a few shelves from each of the others.",
      summary:
        "A primary added later. It starts empty, and takes a quarter of the slots from the others.",
      examples: ["new, and empty", "slot 8329 lives here"],
    }),
    replica: {
      name: "Cache C replica",
      kind: "Replica",
      beginner: {
        summary: "The spare fridge that copies fridge C.",
        analogy: "Like an understudy who learns every line, ready to step in.",
        jobs: ["Copies every box in fridge C", "Takes over when fridge C breaks"],
      },
      advanced: {
        summary:
          "A replica of Cache C. It copies every change a moment later, can answer reads, and takes over if Cache C disappears.",
        howItWorks:
          "Cache C sends it every change after answering the client. If most primaries agree that Cache C is gone, the replica is elected and takes over its slots.",
        responsibilities: ["Stay up to date with Cache C", "Take over its slots in a failover"],
        inputs: ["Changes from Cache C"],
        outputs: ["Reads, if clients allow slightly old data", "Everything, once it’s in charge"],
        technologies: [
          "Redis Cluster",
          "Valkey Cluster",
          "Amazon ElastiCache",
          "Azure Managed Redis",
        ],
        examples: ["copies Cache C", "in charge now ✓"],
        advantages: ["The cache survives losing a server", "Can share the reading"],
        limitations: [
          "Always slightly behind, so a failover can lose the newest changes",
          "Another server to pay for",
        ],
      },
      talksTo: ["Cache C", "App server"],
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
          "Where the products really live. It gets the misses when keys move, and the share of reads a broken server used to answer.",
        howItWorks: "The app servers query it on a cache miss, and write to it on a change.",
        responsibilities: ["Store the products", "Answer the app’s queries", "Take the writes"],
        inputs: ["Queries and updates from the app servers"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["a flood of misses", "1/3 of the reads"],
        advantages: ["Always has the real value"],
        limitations: ["Can be swamped when many keys miss at once"],
      },
      talksTo: ["App server"],
    },
  },
  badges: {
    "full-busy": "full, and busy",
    "third-a": "1/3 of the keys",
    "third-b": "another 1/3",
    "third-c": "the last 1/3",
    "hash-c": "hash(product:42) → C",
    "kettle-hit": "the Kettle: HIT",
    "toaster-hit": "the Toaster: HIT",
    "new-empty": "new, and empty",
    "mod-4": "% 4: 75% of keys move",
    flood: "a flood of misses",
    better: "better: only 25% move",
    takes: "takes its 1/4",
    "slots-a": "slots 0–5460",
    "slots-b": "slots 5461–10922",
    "slots-c": "slots 10923–16383",
    "slot-42": "product:42 → slot 12456",
    "slot-moved": "slot 8329 lives here",
    moved: "MOVED 8329 → D",
    map: "map updated",
    "mug-hit": "the Mug: HIT",
    mget: "MGET 42, 43, 44",
    crossslot: "CROSSSLOT ✗",
    "three-gets": "3 GETs, side by side",
    tag: "{42}: one slot ✓",
    copies: "copies Cache C",
    stopped: "stopped ✗",
    agreed: "C is gone: agreed",
    "in-charge": "in charge now ✓",
    "price-80": "price = 80",
    "del-ok": "DEL: OK",
    "old-100": "still has 100",
    "until-ttl": "100, until TTL ends",
    "on-tv": "the Kettle’s on TV!",
    "all-42": "all for product:42",
    idle: "idle",
    "idle-too": "idle too",
    "own-copy": "own copy, for 1 s",
    calm: "calm again ✓",
    "reads-too": "answers reads too",
    "stopped-none": "stopped, no replica",
    "down-a": "CLUSTERDOWN ✗",
    "down-b": "CLUSTERDOWN too ✗",
    failed: "page failed ✗",
    answering: "still answering ✓",
    "here-too": "here too ✓",
    "third-reads": "1/3 of the reads",
    loads: "page loads ✓",
  },
  glossary: {
    "distributed-cache": {
      term: "Distributed cache",
      definition: "One cache spread over several servers, which the app uses as if it were one.",
    },
    sharding: {
      term: "Sharding",
      definition: "Splitting data over several servers, so each one holds only a part of it.",
    },
    "hash-function": {
      term: "Hash function",
      definition:
        "A sum that turns a key into a number. The same key always gives the same number.",
    },
    "consistent-hashing": {
      term: "Consistent hashing",
      definition:
        "A way to pick a server for each key that moves only a small share of the keys when a server joins or leaves.",
    },
    "hash-slot": {
      term: "Hash slot",
      definition:
        "One of Redis Cluster’s 16,384 numbered places for keys. A key never changes slot, but a slot can change server.",
    },
    "redis-cluster": {
      term: "Redis Cluster",
      definition:
        "Redis’s way of running as many servers: it splits the keys into slots, and replaces servers that fail.",
    },
    resharding: {
      term: "Resharding",
      definition: "Moving slots, and the keys in them, from one cache server to another.",
    },
    "moved-redirect": {
      term: "MOVED redirect",
      definition:
        "A Redis Cluster server’s way of saying “not here”, with the address of the server that has the key.",
    },
    "hash-tag": {
      term: "Hash tag",
      definition:
        "The part of a key inside {…}. Only that part is hashed, so keys with the same tag share a slot.",
    },
    replica: {
      term: "Replica",
      definition: "A server that keeps a copy of another one, ready to take over from it.",
    },
    failover: {
      term: "Failover",
      definition: "Replacing a server that has failed with its replica, automatically.",
    },
    "async-replication": {
      term: "Asynchronous replication",
      definition:
        "Confirming a change first and copying it to the replicas afterwards. Fast, but the newest changes can be lost.",
    },
    "hot-key": {
      term: "Hot key",
      definition: "One key that gets so much traffic that it overloads the server it lives on.",
    },
    "local-cache": {
      term: "Local cache",
      definition:
        "A cache inside one app instance’s memory. Each instance has its own, and they can disagree.",
    },
    "full-coverage": {
      term: "Full coverage",
      definition:
        "When every slot has a server. By default, a Redis Cluster without it stops answering altogether.",
    },
    fallback: {
      term: "Fallback",
      definition:
        "What the app does when something fails, like reading the database when the cache doesn’t answer.",
    },
  },
};
