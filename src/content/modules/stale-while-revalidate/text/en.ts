import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Stale-While-Revalidate module, English. SERVER ONLY.
 * Source: docs/modules/stale-while-revalidate.md (approved 2026-12-06).
 */
export const en: LocaleText = {
  chapters: {
    browser: "In the browser",
    cdn: "At the CDN",
    app: "In the app",
  },
  scenarios: {
    "s-maxage-off": {
      title: "s-maxage turns it off",
      summary:
        "The server adds s-maxage for the CDN. Shared caches may then no longer serve stale, so at expiry every shopper waits again.",
    },
    "price-too-stale": {
      title: "A price that’s too stale",
      summary:
        "A day-long window on the price. The price goes up, the page still shows the old one, and checkout charges the new one.",
    },
  },
  steps: enSteps,
  messages: {
    "get-product": "GET product 42",
    "revalidate-v7": "Is version v7 still current?",
    "not-modified-v7": "304 Not Modified, 800 ms later",
    "product-v7": "Product 42, after the wait",
    "product-stale-v7": "Product 42, stale, at once: 39.00",
    "product-v8": "Product 42, version v8: 35.00",
    "revalidate-v8": "Is version v8 still current?",
    "not-modified-v8": "304 Not Modified, 800 ms later",
    "product-cdn-stale": "Product 42 from the CDN, stale: Age 70",
    "error-500": "500 Internal Server Error",
    "product-stale-900": "Product 42, stale-if-error: Age 900",
    "refetch-product": "Refetch product 42",
    "product-v8-no-cache": "Product 42, no-cache: 35.00",
    "product-fresh-http": "Product 42 from the HTTP cache: 39.00",
    "get-description": "GET the description",
    "description-stale": "The description, stale, at once",
    "revalidate-description": "Is description d3 still current?",
    "description-fresh": "304 Not Modified: still d3",
    "get-price": "GET the price",
    "revalidate-price": "Is price p12 still current?",
    "price-304": "304 Not Modified: still p12",
    "price-from-cache": "The price, checked: 35.00",
    "not-modified-s-maxage": "304 Not Modified, 800 ms later",
    "product-s-maxage": "Product 42, after the wait",
    "price-stale-39": "The price, stale, at once: 39.00",
    "revalidate-price-old": "Is price p12 still current?",
    "price-45": "The new price: 45.00",
    checkout: "POST checkout",
    "charged-45": "Order placed: charged 45.00",
  },
  components: {
    laptop: {
      name: "Laptop",
      kind: "Client",
      beginner: {
        summary: "A shopper using the shop’s website on a laptop.",
        analogy: "Like you at home, opening the shop’s catalogue.",
        jobs: ["Opens the product page", "Checks out"],
      },
      advanced: {
        summary:
          "The browser; its requests go through the HTTP cache, which may answer with a stale copy and refresh it in the background.",
        howItWorks:
          "Each request first meets the browser’s HTTP cache. Inside a stale-while-revalidate window the page gets the stale copy at once; the refreshed copy is used on the next request.",
        responsibilities: ["Load pages and data", "Send checkout requests, which are never cached"],
        inputs: ["Answers from the browser cache or the network"],
        outputs: ["Requests, through the browser cache"],
        technologies: ["Chrome 75+, Firefox 68+ and Safari 14+ support stale-while-revalidate"],
        examples: ["stale · shown at once", "waited 800 ms for a 304"],
        advantages: ["No wait inside the window"],
        limitations: ["Sees the old copy on this visit; the new one only next time"],
      },
      talksTo: ["Browser cache"],
    },
    card: {
      name: "Product card",
      kind: "Data hook",
      beginner: {
        summary: "The box on the page that shows the kettle and its price.",
        analogy: "Like a scoreboard that shows the last score, then updates when a new one comes.",
        jobs: ["Shows what it had last time, at once", "Asks again and updates itself"],
      },
      advanced: {
        summary:
          "A component using a data library: it shows cached data at once, refetches stale data in the background, and re-renders with the result.",
        howItWorks:
          "The library keeps answers in memory by key. Stale queries refetch on mount, window focus and reconnect (TanStack Query) or on focus (SWR); the component re-renders when new data arrives. Its fetch() still goes through the HTTP cache.",
        responsibilities: [
          "Show cached data without a spinner",
          "Refetch stale data in the background",
          "Re-render when the data changes",
        ],
        inputs: ["The library’s memory cache", "Answers to fetch()"],
        outputs: ["Refetches, through the browser cache", "A re-rendered card"],
        technologies: ["SWR (useSWR)", "TanStack Query (useQuery)"],
        examples: ["cached 39.00 · shown at once", "re-rendered · 35.00"],
        advantages: ["Updates the page on the same visit", "No loading spinner for known data"],
        limitations: ["A fresh HTTP copy can answer its refetch, so nothing new appears"],
      },
      talksTo: ["Browser cache"],
    },
    "browser-cache": {
      name: "Browser cache",
      kind: "Private cache",
      beginner: {
        summary: "The browser’s own cupboard of copies.",
        analogy: "Like a cupboard at home where you keep yesterday’s newspaper.",
        jobs: ["Hands over a slightly old copy at once", "Fetches a new one while you read"],
      },
      advanced: {
        summary:
          "A private HTTP cache that honours stale-while-revalidate: stale copies inside the window are served at once and refreshed in the background, for next time.",
        howItWorks:
          "Fresh: answered at once. Stale inside the window: answered at once plus a background revalidation. Stale past the window: the request waits for the network.",
        responsibilities: [
          "Serve fresh and in-window stale copies",
          "Revalidate in the background",
          "Wait for the network past the window",
        ],
        inputs: ["Requests from the page and the data library", "Responses with Cache-Control"],
        outputs: ["Stored copies", "Background revalidations"],
        technologies: ["The HTTP cache built into every browser"],
        examples: ["refreshed · v8 for next time", "answered by the HTTP cache"],
        advantages: ["Hides the server’s latency inside the window"],
        limitations: [
          "Only helps this one browser",
          "Ignores the window in browsers without support",
        ],
      },
      talksTo: ["Laptop", "Product card", "CDN", "Shop server"],
    },
    cdn: {
      name: "CDN",
      kind: "Shared cache",
      beginner: {
        summary: "The kiosk that keeps copies for everyone.",
        analogy: "Like a café that keeps pouring from the pot while a fresh one brews.",
        jobs: ["Answers every shopper at once", "Sends one helper for a fresh copy"],
      },
      advanced: {
        summary:
          "A shared cache that serves many shoppers stale while one revalidation runs, and can serve stale on origin errors (stale-if-error).",
        howItWorks:
          "Inside the window, requests get the stale copy at once while one request goes to the origin (Cloudflare marks them UPDATING, then HIT). On a 500–504 within stale-if-error, it serves the old copy instead of the error.",
        responsibilities: [
          "Serve stale inside the window",
          "Revalidate once for all shoppers",
          "Serve stale on origin errors, within stale-if-error",
        ],
        inputs: ["Requests from many shoppers", "Responses and errors from the Shop server"],
        outputs: ["Stale or fresh copies with Age", "Background revalidations"],
        technologies: [
          "Cloudflare",
          "Fastly",
          "Akamai",
          "Amazon CloudFront",
          "NGINX or Varnish as a reverse proxy",
        ],
        examples: ["stale · 2 shoppers at once", "stale-if-error · Age: 900"],
        advantages: ["Nobody waits inside the window", "Keeps the site up through short outages"],
        limitations: [
          "s-maxage, must-revalidate or no-cache turn stale serving off",
          "Can hide an outage from you",
        ],
      },
      talksTo: ["Browser cache", "Phone", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "The shop, which is sometimes slow and sometimes closed.",
        analogy: "Like the dairy that delivers fresh milk, when it can.",
        jobs: ["Says how old a copy may be", "Answers checks, often with “still the same”"],
      },
      advanced: {
        summary:
          "The origin: sets max-age, stale-while-revalidate and stale-if-error per resource, and answers revalidations (often with 304).",
        howItWorks:
          "Chooses each resource’s staleness budget (max-age plus the window), keeps checkout and other writes uncached, and always uses its own current data when it acts.",
        responsibilities: [
          "Choose a staleness budget per resource",
          "Answer revalidations, ideally with 304",
          "Never trust a price the page showed",
        ],
        inputs: ["Requests and revalidations"],
        outputs: ["Responses with Cache-Control and ETag", "304 Not Modified", "Errors when down"],
        technologies: ["Any web framework or host"],
        examples: ["1 refresh in the background", "charged 45.00"],
        advantages: ["Decides how stale each resource may be"],
        limitations: ["Gets fewer requests, so sees fewer chances to send new data"],
      },
      talksTo: ["Browser cache", "CDN"],
    },
    phone: {
      name: "Phone",
      kind: "Client",
      beginner: {
        summary: "Another shopper, on a phone.",
        analogy: "Like your neighbour in the same queue at the kiosk.",
        jobs: ["Asks for the same product"],
      },
      advanced: {
        summary: "A second browser that shares the CDN’s copy with the laptop.",
        howItWorks:
          "Its requests reach the CDN, which answers from the shared copy: fresh, stale inside the window, or stale on an origin error.",
        responsibilities: ["Load the same pages as any other shopper"],
        inputs: ["Answers from the CDN"],
        outputs: ["Requests to the CDN"],
        technologies: ["A mobile browser"],
        examples: ["product shown · not an error", "waited 800 ms"],
        advantages: ["Benefits from other shoppers’ requests"],
        limitations: ["Gets whatever the CDN may serve"],
      },
      talksTo: ["CDN"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "stale-70": "70 s later · stale",
    "waited-304": "waited 800 ms for a 304",
    "shown-at-once": "stale · shown at once",
    "refreshed-v8": "refreshed · v8 for next time",
    "past-window": "7 min later · past the window",
    waited: "waited 800 ms",
    "first-visit": "empty · first visit",
    "stale-two": "stale · 2 shoppers at once",
    "one-refresh": "1 refresh in the background",
    "server-500": "500 · server error",
    "stale-if-error": "stale-if-error · Age: 900",
    "shown-not-error": "product shown · not an error",
    "cached-shown": "cached 39.00 · shown at once",
    "re-rendered": "re-rendered · 35.00",
    "answered-http": "answered by the HTTP cache",
    "same-old": "refetch · same old 39.00",
    "description-ok": "description · stale is fine",
    "price-checked": "price · checked · 304",
    expired: "EXPIRED · everyone waits",
    "price-raised": "price now 45.00",
    "page-39": "page shows 39.00",
    "charged-45": "charged 45.00",
  },
  glossary: {
    stale: {
      term: "Stale",
      definition: "A stored copy older than its max-age.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "Asking the server whether a stored copy is still current; a 304 means yes.",
    },
    "stale-while-revalidate": {
      term: "stale-while-revalidate",
      definition:
        "A Cache-Control directive: for N seconds after expiry, serve the stale copy at once and refresh it in the background.",
    },
    "background-revalidation": {
      term: "Background revalidation",
      definition: "A check with the server that runs without making anyone wait for it.",
    },
    "staleness-budget": {
      term: "Staleness budget",
      definition:
        "The oldest a copy may be when someone sees it: max-age plus stale-while-revalidate.",
    },
    age: {
      term: "Age",
      definition: "A header from shared caches: how many seconds the copy has been stored.",
    },
    "stale-if-error": {
      term: "stale-if-error",
      definition:
        "A Cache-Control directive: for N seconds after expiry, serve the stale copy if the server fails.",
    },
    "data-library": {
      term: "Data library",
      definition:
        "A front-end library, such as SWR or TanStack Query, that fetches, caches and refreshes data for components.",
    },
    "stale-time": {
      term: "staleTime",
      definition:
        "TanStack Query’s setting for how long data counts as fresh; 0 by default, so it’s stale at once.",
    },
    "refetch-on-focus": {
      term: "Refetch on focus",
      definition: "Fetching stale data again when the user comes back to the tab.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition:
        "Caches stacked on each other, such as a data library’s memory cache over the HTTP cache.",
    },
  },
};
