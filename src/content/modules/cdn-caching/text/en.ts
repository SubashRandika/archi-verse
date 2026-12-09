import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * CDN Caching module, English. SERVER ONLY.
 * Source: docs/modules/cdn-caching.md (approved 2026-12-09).
 */

const edge = (town: string, user: string, examples: string[]): ComponentDoc => ({
  name: `${town} edge`,
  kind: "Edge cache",
  beginner: {
    summary: `The library branch in ${user}’s town.`,
    analogy: `Like the little library branch down the road from ${user}.`,
    jobs: [
      "Keeps copies on its own shelf",
      "Orders what it doesn’t have",
      "Never shelves your library card",
    ],
  },
  advanced: {
    summary: `One of the CDN’s locations, near ${user}. Answers from its cache when it has a fresh copy for the key, otherwise asks the origin (or, from step 5, the shield). Has its own copies, separate from every other edge.`,
    howItWorks:
      "It builds the cache key from the request (host, path, and by default at Cloudflare the query), looks it up, and answers HIT, or MISS and fetches. It follows the CDN’s lifetime (CDN-Cache-Control, s-maxage, or an edge rule) and bypasses answers that set cookies or are private.",
    responsibilities: [
      "Answer from its cache when it can",
      "Fetch on a miss, and keep the copy",
      "Pass personal answers straight through",
    ],
    inputs: ["Requests from nearby users", "Answers from the origin or the shield", "Purges"],
    outputs: ["Cached answers with Age", "Requests to the origin or the shield"],
    technologies: ["Cloudflare, Fastly, Amazon CloudFront, Akamai"],
    examples,
    advantages: ["Answers from nearby, so pages load faster", "Takes load off the origin"],
    limitations: ["Its copies don’t help any other edge", "A key that’s too big means more misses"],
  },
  talksTo: ["Shop server", "Origin shield"],
});

export const en: LocaleText = {
  chapters: {
    edges: "Edges and misses",
    rules: "Rules at the edge",
    practice: "In practice",
  },
  scenarios: {
    "every-link-is-new": {
      title: "Every link is new",
      summary: "A tracking code in every email link makes every click a cache miss.",
    },
    "purge-everything": {
      title: "Purge everything at noon",
      summary: "Purging the whole CDN at peak time sends all traffic to the origin at once.",
    },
  },
  steps: enSteps,
  messages: {
    "get-42": "Get product 42",
    "ok-42-origin": "The Kettle, with a CDN lifetime and a tag",
    "ok-42-miss": "The Kettle, fetched from the origin (MISS)",
    "ok-42-hit": "The Kettle, from the edge’s copy (HIT)",
    "get-q1": "Product 42, with ?lang=en&cur=lkr",
    "get-q2": "Product 42, with ?cur=lkr&lang=en",
    "get-42-cookie": "Product 42, with Kai’s cookie",
    "get-html": "Get the page",
    "ok-html-origin": "The page: browsers check, the CDN keeps it 1 hour",
    "ok-html": "The page, for the browser",
    "get-cart": "Get Kai’s cart",
    "ok-cart-origin": "Kai’s cart, setting a cookie",
    "ok-cart": "Kai’s cart, not stored (BYPASS)",
    "get-43": "Get product 43",
    "ok-43-origin": "Product 43, from the origin",
    "ok-43-miss": "Product 43: a miss at both tiers",
    "ok-43-shield-hit": "Product 43: a miss in London, a hit at the shield",
    "purge-tag-42": "Purge everything tagged product-42",
    "drop-tag-42": "Drop everything tagged product-42",
    "ok-42-new": "The Kettle, at its new price",
    "get-app": "Get the app file",
    "ok-app": "The app file, kept for a year",
    "ok-app-hit-hit": "The app file: a hit at both tiers",
    "get-44": "Get product 44",
    "ok-44-origin": "Product 44, from the origin",
    "ok-44-miss": "Product 44: fetched from the origin (MISS)",
    "purge-tag-html": "Purge everything tagged html",
    "drop-tag-html": "Drop everything tagged html",
    "get-app-new": "Get the new app file",
    "ok-app-new": "The new app file, kept for a year",
    "get-me": "Get Mia’s account",
    "ok-me": "Mia’s account, private",
    "get-img": "Get the Kettle’s photo, AVIF or WebP welcome",
    "ok-img": "The photo, as AVIF",
    "get-utm-a": "The home page, from email link 8121",
    "get-utm-b": "The home page, from email link 8122",
    "get-utm-c": "The home page, from email link 8123",
    "get-utm-d": "The home page, from email link 8124",
    "ok-home-origin": "The home page, from the origin",
    "ok-home-miss": "The home page, fetched again (MISS)",
    "ok-home-hit": "The home page, from the edge’s copy (HIT)",
    "purge-all": "Purge everything",
    "drop-all": "Drop everything",
    "get-home": "Get the home page",
    "unavailable-503": "503: the origin can’t keep up",
    "soft-purge-html": "Soft-purge everything tagged html",
    "mark-stale-html": "Mark everything tagged html as stale",
    "ok-html-stale": "The old page, while a new one is fetched",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, reading books from his town’s branch.",
        analogy: "Like Kai at the counter of his local library branch.",
        jobs: ["Asks for pages and files", "Shows where each answer came from"],
      },
      advanced: {
        summary:
          "A shopper near the Colombo edge. Its DevTools show the CDN’s headers: Age, CF-Cache-Status, X-Cache, Cache-Status.",
        howItWorks:
          "Its requests reach the nearest edge, not the origin. It keeps its own copies by Cache-Control, which a CDN purge can’t reach.",
        responsibilities: [
          "Send requests to the nearest edge",
          "Keep its own copies by Cache-Control",
        ],
        inputs: ["Answers from the Colombo edge"],
        outputs: ["Requests"],
        technologies: ["Any modern browser", "DevTools’ Network panel"],
        examples: ["x-cache: HIT, HIT", "cf-cache-status: MISS"],
        advantages: ["Fast answers from nearby"],
        limitations: ["Its own copies stay until they expire, purge or not"],
      },
      talksTo: ["Colombo edge"],
    },
    colombo: edge("Colombo", "Kai", ["MISS · asks the origin", "HIT · Age: 120"]),
    mia: {
      name: "Mia’s phone",
      kind: "Phone",
      beginner: {
        summary: "Mia, reading books from her town’s branch in London.",
        analogy: "Like Mia at her own library branch, far from Kai’s.",
        jobs: ["Asks for pages and files", "Gets pictures in a format it can show"],
      },
      advanced: {
        summary:
          "A shopper near the London edge. Shows that each edge fills its own cache, and gets images in the format her phone accepts.",
        howItWorks:
          "Its requests reach the London edge. Its Accept header says which image formats it reads.",
        responsibilities: ["Send requests to the nearest edge"],
        inputs: ["Answers from the London edge"],
        outputs: ["Requests"],
        technologies: ["Any mobile browser"],
        examples: ["/api/me → BYPASS", "kettle: avif or webp"],
        advantages: ["Fast answers from nearby"],
        limitations: ["The first visit to a quiet edge is a miss"],
      },
      talksTo: ["London edge"],
    },
    london: edge("London", "Mia", ["MISS · own shelf empty", "/api/me → BYPASS"]),
    shield: {
      name: "Origin shield",
      kind: "Upper tier",
      beginner: {
        summary: "The big depot between the branches and the main library.",
        analogy: "Like a regional warehouse that every shop orders from.",
        jobs: ["Answers the branches’ orders", "Is the only one that asks the main library"],
      },
      advanced: {
        summary:
          "An upper tier near the origin. Edges ask it on a miss, so the origin gets one fetch per file instead of one per edge. Called Tiered Cache, shielding or Origin Shield.",
        howItWorks:
          "A miss at an edge goes to the shield. A hit there is sent back to the edge, which keeps it too. A miss at the shield is the only request that reaches the origin, and requests for the same file are combined.",
        responsibilities: [
          "Answer the edges’ misses",
          "Make the one origin fetch per file",
          "Combine requests for the same file",
        ],
        inputs: ["Misses from every edge"],
        outputs: ["Copies for the edges", "Requests to the origin"],
        technologies: [
          "Cloudflare Tiered Cache",
          "Fastly shielding",
          "Amazon CloudFront Origin Shield",
        ],
        examples: ["MISS → 1 origin fetch", "HIT · origin not asked"],
        advantages: ["Much less load on the origin", "More hits for quiet edges"],
        limitations: ["One more hop on a miss at both tiers"],
      },
      talksTo: ["Colombo edge", "London edge", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "The main library, far away.",
        analogy: "Like the main library, where every book is first made.",
        jobs: [
          "Has every original",
          "Says how long branches may keep things",
          "Labels books for recalls",
        ],
      },
      advanced: {
        summary:
          "The origin. Decides what the CDN may keep and for how long (s-maxage, CDN-Cache-Control), labels answers with tags, and must cope with the traffic the CDN doesn’t absorb.",
        howItWorks:
          "It answers the CDN’s misses with headers that set the CDN’s lifetime and tags. Personal answers are marked private or set cookies, so the CDN passes them through.",
        responsibilities: [
          "Set lifetimes for browsers and for the CDN",
          "Tag answers for purging",
          "Keep personal answers out of shared caches",
        ],
        inputs: ["Misses from the edges or the shield"],
        outputs: ["Answers with Cache-Control, CDN-Cache-Control and Cache-Tag"],
        technologies: ["Any web server or framework", "Object storage for files"],
        examples: ["s-maxage=600 for CDNs", "CDN-Cache-Control: 3600"],
        advantages: ["Decides the caching rules for every file"],
        limitations: ["Gets the full load when the CDN can’t help"],
      },
      talksTo: ["Colombo edge", "London edge", "Origin shield"],
    },
    deploy: {
      name: "Deploy job",
      kind: "Deploy pipeline",
      beginner: {
        summary: "The person who sends recall notices.",
        analogy: "Like the librarian who sends a recall to every branch.",
        jobs: ["Puts new books out with new names", "Sends recalls for what changed"],
      },
      advanced: {
        summary:
          "The shop’s deploy pipeline. Uploads new files with new names and calls the CDN’s purge API for the tags that changed.",
        howItWorks:
          "After a deploy, it purges by tag (html), not everything. Hashed files need no purge. A soft purge keeps old copies usable while new ones are fetched.",
        responsibilities: ["Upload versioned files", "Purge only the tags that changed"],
        inputs: ["A new build"],
        outputs: ["Purge requests to the CDN"],
        technologies: ["GitHub Actions or another CI", "The CDN’s purge API"],
        examples: ["purge tag: product-42", "deploy: purge tag html"],
        advantages: ["Changes show up at once, everywhere"],
        limitations: ["A purge of everything can flood the origin"],
      },
      talksTo: ["Origin shield"],
    },
  },
  badges: {
    "miss-asks-origin": "MISS · asks the origin",
    "s-maxage-cdns": "s-maxage=600 for CDNs",
    "stored-600": "stored · 600 s",
    "two-min-later": "2 min later: asks again",
    "hit-age-120": "HIT · Age: 120",
    "served-from-colombo": "served from Colombo",
    "miss-own-shelf": "MISS · own shelf empty",
    "second-fetch": "2nd fetch of product 42",
    "hit-later-londoners": "HIT for later Londoners",
    "one-per-edge": "1 fetch per edge",
    "key-host-path-query": "key: host + path + query",
    "params-swapped-miss": "params swapped → MISS",
    "sorted-query-hit": "sorted query → HIT",
    "cookies-not-in-key": "cookies: not in the key",
    "cdn-cache-control-3600": "CDN-Cache-Control: 3600",
    "html-1h": "HTML kept 1 h at edge",
    "browser-checks": "browser checks each time",
    "set-cookie-cart": "Set-Cookie on /api/cart",
    "bypass-not-stored": "BYPASS · not stored",
    "miss-asks-shield": "MISS → asks the shield",
    "miss-one-fetch": "MISS → 1 origin fetch",
    "stored-for-all": "stored for all edges",
    "hit-origin-not-asked": "HIT · origin not asked",
    "one-request-two-edges": "1 request, 2 edges",
    "price-changed": "price changed → 3700",
    "purge-tag-42": "purge tag: product-42",
    "dropped-42": "product-42: dropped",
    "new-price": "new price at once",
    "no-purge-versioned": "app.9f2e.js: no purge",
    "x-cache-hit-hit": "x-cache: HIT, HIT",
    "cf-miss": "cf-cache-status: MISS",
    "cache-status-hit": "Cache-Status: CDN; hit",
    "origin-6": "origin gets 6% of reqs",
    "deploy-purge-html": "deploy: purge tag html",
    "app-1-year": "app.9f2e.js · 1 year",
    "html-purged-new": "index.html · purged, new",
    "me-bypass": "/api/me → BYPASS",
    "kettle-format": "kettle: avif or webp",
    "utm-8121-miss": "utm_id=8121 → MISS",
    "utm-8122-miss": "utm_id=8122 → MISS",
    "origin-requests": "origin requests ×{count}",
    "hit-ratio-0": "hit ratio: 0%",
    "key-ignores-utm": "key ignores utm_*",
    "hit-same-key": "HIT · same key",
    "origin-quiet": "origin quiet again",
    "purge-everything": "purge everything, 12:00",
    "all-dropped": "all dropped · MISS",
    "503": "503 Service Unavailable",
    "soft-purge-html": "soft purge: tag html",
    "stale-served": "stale copy served",
    "one-refresh": "1 refresh for all",
    "origin-calm": "origin calm",
  },
  glossary: {
    edge: {
      term: "Edge (PoP)",
      definition: "One of a CDN’s locations, close to users, with its own cache.",
    },
    "hit-miss": {
      term: "Cache hit and miss",
      definition:
        "A hit is answered from the cache’s copy. A miss has to be fetched from further up: the shield or the origin.",
    },
    age: {
      term: "Age",
      definition: "A response header: how many seconds the copy has been in the cache.",
    },
    "hit-ratio": {
      term: "Hit ratio",
      definition: "The share of requests a cache answers itself, without asking further up.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "What a cache files a copy under, usually the host, path and query, plus any Vary headers. Same key, same copy.",
    },
    "key-normalization": {
      term: "Cache key normalization",
      definition:
        "Making equal requests share a key: sorting the query, dropping parameters such as utm_* that don’t change the answer.",
    },
    "cdn-cache-control": {
      term: "CDN-Cache-Control",
      definition:
        "A header like Cache-Control that only CDNs follow (RFC 9213), so the CDN and the browser can keep a copy for different times.",
    },
    "edge-ttl": {
      term: "Edge TTL",
      definition: "A lifetime set in the CDN’s own rules, which can override the origin’s headers.",
    },
    bypass: {
      term: "Bypass",
      definition:
        "The CDN passes the answer through without keeping it, for example because it sets a cookie or is private.",
    },
    "origin-shield": {
      term: "Origin shield (tiered cache)",
      definition:
        "An extra cache layer near the origin. Edges ask it on a miss, so the origin gets one request instead of one per edge.",
    },
    "upper-tier": {
      term: "Upper tier",
      definition: "The cache layer that edges ask before the origin, such as the shield.",
    },
    purge: {
      term: "Purge",
      definition:
        "Telling the CDN to drop copies before they expire: by URL, by tag, or everything.",
    },
    "cache-tag": {
      term: "Cache tag (surrogate key)",
      definition:
        "A label the origin puts on answers (Cache-Tag, Surrogate-Key), so one purge can drop everything with that label.",
    },
    "soft-purge": {
      term: "Soft purge",
      definition:
        "Marking copies stale instead of deleting them, so they can still be served while a new copy is fetched.",
    },
    "cache-status": {
      term: "Cache-Status",
      definition:
        "A standard response header (RFC 9211) in which each cache on the way says whether it was a hit, and if not, why it went on.",
    },
    "versioned-url": {
      term: "Versioned URL",
      definition:
        "A file name that changes when the file does, such as app.9f2e.js, so it never needs a purge.",
    },
  },
};
