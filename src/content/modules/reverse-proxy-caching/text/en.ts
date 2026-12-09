import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Reverse Proxy Caching module, English. SERVER ONLY.
 * Source: docs/modules/reverse-proxy-caching.md (approved 2026-12-09).
 */

const appServer = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App server ${n}`,
  kind: "App server",
  beginner: {
    summary: n === 1 ? "A cook in the kitchen." : "Another cook, making the same dishes.",
    analogy: "Like a cook who makes each dish from scratch, which takes a while.",
    jobs: ["Cooks every order the counter sends", "Says how long a dish may wait on the shelf"],
  },
  advanced: {
    summary:
      n === 1
        ? "The shop’s app. Builds pages and API answers, and should say how long each may be cached."
        : "A second copy of the app. Shares the proxy’s cache with App server 1.",
    howItWorks:
      "It gets only the requests the proxy couldn’t answer from its cache. Its Cache-Control, Expires and Set-Cookie headers decide what the proxy may keep.",
    responsibilities: [
      "Build pages and answers",
      "Send the right caching headers",
      "Mark personal answers private",
    ],
    inputs: ["Requests the cache missed or bypassed"],
    outputs: ["Answers with caching headers"],
    technologies: ["Node.js, Next.js, Spring, Django, Rails"],
    examples,
    advantages: ["Spared most of the traffic when the cache works"],
    limitations: ["Gets every request at once when a busy copy expires without a lock"],
  },
  talksTo: ["Reverse proxy", "Products DB"],
});

export const en: LocaleText = {
  chapters: {
    "in-front": "In front of your servers",
    rules: "Rules in your config",
    running: "Running it",
  },
  scenarios: {
    "unkeyed-header": {
      title: "An unkeyed header",
      summary: "One odd request header changes a cached page, and every visitor gets it.",
    },
    "rush-hour": {
      title: "Rush hour at expiry",
      summary: "A busy one-second copy expires, and fifty requests reach the app at once.",
    },
  },
  steps: enSteps,
  messages: {
    "get-page": "Get the Kettle’s page",
    "read-product": "Read product 42",
    "product-row": "The Kettle, 3900",
    "ok-page": "The page, with no caching headers",
    "ok-page-cacheable": "The page",
    "ok-page-miss": "The page, built by the app (MISS)",
    "ok-page-hit": "The page, from the proxy’s cache (HIT)",
    "lookup-page": "Is the page in the cache?",
    "store-page": "Keep the page",
    "not-found": "Not in the cache",
    "get-42": "Get product 42",
    "lookup-42": "Is product 42 in the cache?",
    "ok-42-app": "Product 42, keep for 60 s",
    "store-42": "Keep product 42 for 60 s",
    "ok-42-miss": "Product 42, from the app (MISS)",
    "ok-42-hit": "Product 42, from the proxy’s cache (HIT)",
    "get-42-via-cdn": "Product 42, after a CDN miss",
    "get-cart": "Get Kai’s cart",
    "ok-cart": "Kai’s cart, setting a cookie: not kept",
    "get-account": "Get Kai’s account page",
    "ok-account": "Kai’s account page, private: not kept",
    "post-order": "Place an order",
    "ok-order": "Order placed: never cached",
    "get-page-session": "Get the page, logged in",
    "ok-page-kai": "Kai’s own page, past the cache (BYPASS)",
    "get-shell": "Get the page shell",
    "lookup-shell": "Is the shell in the cache?",
    "ok-shell-hit": "The shell, the same for everyone (HIT)",
    "get-me": "Get Kai’s name",
    "ok-me": "Kai’s name, private",
    "ok-page-1s": "The page, kept for one second",
    "get-page-odd": "The page, with an odd X-Forwarded-Host",
    "ok-page-bad": "A page linking to other.example",
    "store-bad": "Keep the odd page under the normal key",
    "ok-page-bad-hit": "The odd page, for everyone (HIT)",
    "get-page-fixed": "The page, with the host set by the proxy",
    "ok-page-good": "A page linking to shop.example",
    "ok-page-slow": "The page, after waiting for a build (EXPIRED)",
    "ok-page-stale": "The one-second-old page, at once (UPDATING)",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, ordering at the counter.",
        analogy: "Like Kai at the restaurant counter, waiting for soup.",
        jobs: ["Orders pages", "Later logs in, and gets special orders"],
      },
      advanced: {
        summary:
          "A shopper, later logged in with a session cookie. Its DevTools show X-Cache-Status.",
        howItWorks:
          "Its requests reach the proxy’s public address. With a session cookie they bypass the cache.",
        responsibilities: ["Send requests to the shop’s address"],
        inputs: ["Answers from the proxy"],
        outputs: ["Requests, some with a session cookie"],
        technologies: ["Any modern browser"],
        examples: ["X-Cache-Status: MISS", "shell cached, name live"],
        advantages: ["Gets cached pages fast"],
        limitations: ["Gets whatever the cache holds, good or bad"],
      },
      talksTo: ["Reverse proxy"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "Mia, a guest, ordering the same soup.",
        analogy: "Like the next person in the queue, ordering what everyone orders.",
        jobs: ["Orders pages as a guest"],
      },
      advanced: {
        summary:
          "A guest who gets cached pages, and who sees whatever the cache holds, good or bad.",
        howItWorks:
          "Her requests have no session cookie, so the proxy answers them from its cache.",
        responsibilities: ["Send requests to the shop’s address"],
        inputs: ["Answers from the proxy"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["X-Cache-Status: HIT", "guest page: HIT"],
        advantages: ["Fast pages from the cache"],
        limitations: ["Sees a poisoned page if one was cached"],
      },
      talksTo: ["Reverse proxy"],
    },
    proxy: {
      name: "Reverse proxy",
      kind: "Reverse proxy",
      beginner: {
        summary: "The person at the restaurant counter.",
        analogy:
          "Like the counter person who takes every order and checks the warming shelf first.",
        jobs: ["Takes every order", "Checks the shelf first", "Sends the rest to a cook"],
      },
      advanced: {
        summary:
          "The shop’s one public address. Ends TLS, picks an app server, looks in its cache first, decides what may be cached, and sets the headers the app trusts.",
        howItWorks:
          "For each request it builds the cache key ($scheme$proxy_host$request_uri), checks its cache, and on a miss passes the request to an app server from its upstream group. It stores answers the rules allow.",
        responsibilities: [
          "Answer from the cache when it can",
          "Bypass the cache for logged-in users",
          "Set headers like X-Forwarded-Host itself",
          "Let one request refresh an expired copy",
        ],
        inputs: ["Requests from browsers (or the CDN)", "Answers from the app servers"],
        outputs: ["Answers with X-Cache-Status", "Requests to the app servers"],
        technologies: ["nginx", "Varnish", "HAProxy", "Apache HTTP Server (mod_cache)", "Envoy"],
        examples: ["key: scheme+host+URI", "session cookie → BYPASS"],
        advantages: ["One cache in front of every app server", "Rules you control in config"],
        limitations: ["Open-source nginx can’t purge single pages"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "Proxy cache", "App server 1", "App server 2"],
    },
    pcache: {
      name: "Proxy cache",
      kind: "Cache",
      beginner: {
        summary: "The warming shelf, with its notebook.",
        analogy: "Like a warming shelf with a notebook listing every bowl on it.",
        jobs: [
          "Keeps dishes warm",
          "Remembers what’s on the shelf",
          "Throws out what nobody wants",
        ],
      },
      advanced: {
        summary:
          "The proxy’s store: keys and metadata in shared memory (keys_zone), pages as files on disk, limited by max_size and inactive.",
        howItWorks:
          "The cache manager removes the least recently used pages when max_size is reached, and pages not requested within inactive (10 minutes by default).",
        responsibilities: ["Keep pages by key", "Evict the least used", "Forget unused pages"],
        inputs: ["Pages to store"],
        outputs: ["Pages for hits"],
        technologies: ["nginx proxy_cache_path", "Varnish memory or file storage"],
        examples: ["stored for 60 s", "full? least used goes"],
        advantages: ["Survives app restarts", "About 8,000 keys per megabyte of zone"],
        limitations: ["Holds whatever it’s given, including a poisoned page"],
      },
      talksTo: ["Reverse proxy"],
    },
    app1: appServer(1, ["builds the page: 300 ms", "1 build per second"]),
    app2: appServer(2, ["and again: 300 ms", "not asked ✓"]),
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The pantry the cooks take ingredients from.",
        analogy: "Like the pantry behind the kitchen.",
        jobs: ["Keeps the products"],
      },
      advanced: {
        summary: "The products the app reads. Every cache hit is a query it doesn’t have to run.",
        howItWorks: "The app servers query it when they build a page or an answer.",
        responsibilities: ["Store the products", "Answer the app’s queries"],
        inputs: ["Queries from the app servers"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["Kettle · 3900"],
        advantages: ["Quiet when the cache works"],
        limitations: ["Feels every stampede the cache lets through"],
      },
      talksTo: ["App server 1", "App server 2"],
    },
  },
  badges: {
    "one-address": "one address for the shop",
    "builds-300": "builds the page: 300 ms",
    "takes-turns": "sends to app 1, then 2",
    "and-again": "and again: 300 ms",
    empty: "empty for now",
    key: "key: scheme+host+URI",
    "miss-not-stored": "MISS · not stored yet",
    "stored-60": "stored for 60 s",
    "xcs-miss": "X-Cache-Status: MISS",
    "xcs-hit": "X-Cache-Status: HIT",
    "not-asked": "not asked ✓",
    "built-once-app2": "built once, by app 2",
    "hit-app1-not-asked": "HIT, app 1 not asked",
    restarting: "restarting for deploy",
    "hit-during-deploy": "HIT during the deploy",
    "set-cookie-not-kept": "Set-Cookie → not kept",
    "private-not-kept": "private → not kept",
    "post-never": "POST → never cached",
    "valid-10m": "proxy_cache_valid 10m",
    "kept-10-min": "kept 10 min by config",
    "session-bypass": "session cookie → BYPASS",
    "builds-kai-page": "builds Kai’s own page",
    "guest-hit": "guest page: HIT",
    "shell-name-live": "shell cached, name live",
    "cached-1s": "page cached for 1 s",
    "hits-second": "hits this second ×{count}",
    "one-build-per-sec": "1 build per second",
    "at-most-1s-old": "at most 1 s old",
    "ram-keys-disk-pages": "RAM: keys · disk: pages",
    "full-least-used": "full? least used goes",
    "unused-removed": "unused 10 min → removed",
    "purge-varnish-plus": "purge: Varnish or Plus",
    "browser-cache-60": "browser cache: 60 s",
    "via-cdn-miss": "via CDN: MISS",
    "cdn-miss-proxy-hit": "CDN miss → proxy HIT",
    "only-proxy-misses": "sees only proxy misses",
    "odd-request": "someone’s odd request",
    "odd-xfh": "odd X-Forwarded-Host",
    "links-other": "links to other.example",
    "stored-normal-key": "stored under normal key",
    "same-bad-page": "same bad page: HIT",
    "sets-xfh": "sets X-Forwarded-Host",
    "odd-no-effect": "odd header: no effect",
    "correct-links": "correct links ✓",
    expired: "EXPIRED ×{count}",
    "builds-25": "25 builds at once",
    "slow-waited": "slow: waited for a build",
    "lock-stale": "lock + serve stale",
    "stale-updating": "STALE ×1 · UPDATING ×49",
    "one-build": "1 build",
    "old-then-new": "old copy, then new",
  },
  glossary: {
    "reverse-proxy": {
      term: "Reverse proxy",
      definition:
        "A server in front of your app servers: clients talk only to it, and it forwards requests to them.",
    },
    upstream: {
      term: "Upstream",
      definition: "The group of app servers a proxy forwards requests to.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "What a cache files an answer under. In nginx, by default, the scheme, the host and the path with its query.",
    },
    "cache-status": {
      term: "Cache status",
      definition:
        "What the cache did with a request: MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING or REVALIDATED. nginx puts it in $upstream_cache_status.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "A cache whose copies serve many users, and here many app servers too.",
    },
    "proxy-cache-valid": {
      term: "proxy_cache_valid",
      definition:
        "An nginx setting that gives a lifetime to answers that don’t carry their own caching headers.",
    },
    "cache-bypass": {
      term: "Cache bypass",
      definition:
        "Sending a request straight to the app without using the cache, for example for logged-in users.",
    },
    "hole-punching": {
      term: "Hole-punching",
      definition:
        "Caching a page for everyone and filling in its personal part separately (ESI, or a browser fetch).",
    },
    microcaching: {
      term: "Microcaching",
      definition: "Caching dynamic, non-personal pages for a very short time, such as one second.",
    },
    "cache-zone": {
      term: "Cache zone",
      definition:
        "The shared memory where nginx keeps the cache’s keys and metadata (keys_zone). The pages are on disk.",
    },
    lru: {
      term: "LRU eviction",
      definition: "When the cache is full, removing the least recently used entries first.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition:
        "Caches one behind another, such as browser, CDN and reverse proxy. Each only sees the misses of the one before.",
    },
    "unkeyed-input": {
      term: "Unkeyed input",
      definition:
        "A part of a request, often a header, that changes the answer but isn’t part of the cache key.",
    },
    "cache-poisoning": {
      term: "Cache poisoning",
      definition:
        "Getting a harmful or wrong answer stored in a shared cache, so every visitor receives it.",
    },
    "cache-stampede": {
      term: "Cache stampede",
      definition:
        "Many requests reaching the app at once when a busy cached copy expires or is missing.",
    },
    "cache-lock": {
      term: "Cache lock",
      definition: "Letting only one request fetch a missing copy, while the others wait for it.",
    },
    "stale-while-updating": {
      term: "Stale while updating",
      definition: "Serving the old copy while one request fetches the new one in the background.",
    },
  },
};
