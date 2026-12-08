import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Cross-Origin Resource Sharing module, English. SERVER ONLY.
 * Source: docs/modules/cross-origin-resource-sharing.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    "why-no": "Why the browser says no",
    asking: "Asking first",
    "real-app": "In a real app",
  },
  scenarios: {
    "mixed-up-copy": {
      title: "The mixed-up copy",
      summary:
        "The CDN keeps a copy of an answer, with one page’s name on it. The next page gets it, and a CORS error.",
    },
    "everyone-may-read": {
      title: "Everyone may read it",
      summary:
        "To get rid of an error, the API allows any origin, with cookies. Now any site can read Ana’s orders.",
    },
  },
  steps: enSteps,
  messages: {
    "lamp-fetch": "The page wants the lamp’s price",
    "lamp-request": "GET the price, for shop.example",
    "lamp-request-other": "GET the price, for other.example",
    "lamp-plain": "The price, without CORS headers",
    "lamp-allowed": "The price: shop.example may read it",
    "cors-failed": "All that the page is told",
    "review-fetch": "The page wants to send a review, as JSON",
    preflight: "The browser asks: may shop.example send this?",
    "preflight-yes": "Yes, it may, for the next 600 seconds",
    "review-post": "POST the review",
    "review-created": "The review is saved",
    "orders-fetch": "The page wants Ana’s orders",
    "orders-request": "GET the orders, without a cookie",
    "orders-401": "401: who are you?",
    "orders-fetch-cookie": "The page wants Ana’s orders, with her cookie",
    "orders-request-cookie": "GET the orders, with the cookie",
    "orders-star": "The orders: everyone may read them",
    "orders-allowed": "The orders: shop.example may read them",
    "lamp-500": "500: the API has crashed",
    "own-fetch": "The page asks its own address",
    "own-request": "GET the price from shop.example",
    "passed-request": "The CDN passes it on to the API",
    "lamp-for-shop": "The price: shop.example may read it (cached)",
    "lamp-for-other": "The price: other.example may read it",
    "orders-other": "Another site’s page wants Ana’s orders",
    "orders-request-other": "GET the orders, for other.example, with the cookie",
    "orders-any-name": "The orders: other.example may read them",
  },
  components: {
    "shop-page": {
      name: "Shop’s page",
      kind: "Document (shop.example)",
      beginner: {
        summary: "Ana, who writes the letters.",
        analogy: "Like a child who asks for something, and waits for the answer.",
        jobs: ["Asks for things", "Gets only what Mum hands over"],
      },
      advanced: {
        summary:
          "A page from https://shop.example. Its scripts may read the API’s answers if the API allows that origin.",
        howItWorks:
          "Its scripts call fetch(). The browser adds the page’s origin to the request, and the page can’t change that. If permission is missing, the script gets an error without a reason.",
        responsibilities: ["Ask for cookies only when they’re needed", "Handle a failed fetch"],
        inputs: ["Answers that the browser hands over"],
        outputs: ["Requests to the API"],
        technologies: ["fetch()", "React", "TanStack Query"],
        examples: ["price: 25 ✓", "CORS error"],
        advantages: ["Needs no CORS settings of its own"],
        limitations: ["Can’t give itself permission"],
      },
      talksTo: ["Ana’s browser"],
    },
    "other-page": {
      name: "Another site’s page",
      kind: "Document (other.example)",
      beginner: {
        summary: "Someone else’s child. Perhaps nice, perhaps not.",
        analogy: "Like the boy from across the road, who’d like to read your letter.",
        jobs: ["Asks for things too", "Mustn’t read what isn’t for them"],
      },
      advanced: {
        summary:
          "A page from any other origin. It may send requests, but reads only what the API allows.",
        howItWorks:
          "It calls the same API with the same fetch(). Only the Origin header differs, so the API can decide whether to allow it: a partner’s page perhaps, an unknown one not.",
        responsibilities: ["None: it doesn’t belong to the shop"],
        inputs: ["Answers, if the API allows its origin"],
        outputs: ["Requests to the API"],
        technologies: ["Any web page"],
        examples: ["CORS error", "reads Ana’s orders!"],
        advantages: ["With permission, partners can build on the API"],
        limitations: ["Without permission, it can send but not read"],
      },
      talksTo: ["Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Mum, who opens the letters.",
        analogy: "Like a customs officer, who looks before handing over a parcel.",
        jobs: ["Opens every letter", "Looks for the name on it", "Phones first for a parcel"],
      },
      advanced: {
        summary:
          "Sends each request with its Origin, asks first when needed, and gives the answer to the page only if the headers allow it.",
        howItWorks:
          "It compares the page’s origin with the address. If they differ, it needs Access-Control-Allow-Origin in the answer. For anything a form couldn’t send, it asks first, with a preflight, and remembers the answer for a while.",
        responsibilities: [
          "Add the Origin header",
          "Send preflights",
          "Keep back answers without permission",
        ],
        inputs: ["Requests from pages", "Answers and their headers"],
        outputs: ["Preflights and requests", "Answers that a page may read"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["keeps it back", "asks first", "same origin ✓"],
        advantages: ["Protects Ana on every site, without her doing anything"],
        limitations: ["Only browsers do this: other programs read everything"],
      },
      talksTo: ["Shop’s page", "Another site’s page", "Shop API", "CDN"],
    },
    api: {
      name: "Shop API",
      kind: "Service (api.shop.example)",
      beginner: {
        summary: "The neighbours, who write the names on the envelopes.",
        analogy: "Like a school that writes down who may pick you up.",
        jobs: ["Answers the letters", "Writes down who may read them"],
      },
      advanced: {
        summary:
          "Decides which origins may read its answers, and says so in its headers. It must still check who’s asking.",
        howItWorks:
          "It looks up the request’s Origin in its list, and repeats it in Access-Control-Allow-Origin. It answers OPTIONS without a sign-in. CORS doesn’t protect it: for that it needs sign-in, permission checks and CSRF protection.",
        responsibilities: [
          "Keep a short list of origins",
          "Answer preflights",
          "Send the headers with errors too",
        ],
        inputs: ["Requests with an Origin", "Preflights (OPTIONS)"],
        outputs: ["Answers with CORS headers"],
        technologies: ["Express with cors", "Spring", "Next.js Route Handlers", "An API gateway"],
        examples: ["shop.example may read", "JSON: yes"],
        advantages: ["Can open itself to exactly the pages it wants"],
        limitations: ["Can’t stop programs that aren’t browsers with this"],
      },
      talksTo: ["Ana’s browser", "CDN"],
    },
    cdn: {
      name: "CDN",
      kind: "Cache and reverse proxy",
      beginner: {
        summary: "The post office, which sometimes keeps a copy.",
        analogy: "Like a little door in the wall, when it stands between two houses.",
        jobs: ["Passes letters on", "Keeps copies, so it’s quicker"],
      },
      advanced: {
        summary:
          "Stands in front of the API. It can cache answers, and put the page and the API under one origin.",
        howItWorks:
          "It passes on whatever starts with /api to the API, so the browser sees just one origin. If it caches answers that differ for each origin, it needs Vary: Origin to keep them apart.",
        responsibilities: ["Pass on requests", "Keep one copy for each origin"],
        inputs: ["Requests from the browser"],
        outputs: ["Copies, or the API’s own answers"],
        technologies: ["Cloudflare", "CloudFront", "Fastly", "Vercel"],
        examples: ["/api → API", "one copy for each"],
        advantages: ["One origin: no CORS headers and no preflights"],
        limitations: ["One more hop, and one more thing to set up"],
      },
      talksTo: ["Ana’s browser", "Shop API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "at-shop": "shop.example",
    "at-api": "api.shop.example",
    "at-other": "other.example",
    "two-origins": "two different origins",
    answered: "answered: 200",
    "keeps-back": "keeps it back",
    "cors-error": "CORS error",
    "may-read": "shop.example may read",
    price: "price: 25 ✓",
    "asks-first": "asks first",
    "json-yes": "JSON: yes",
    "review-saved": "review saved ✓",
    "remembers-yes": "remembers: yes",
    "asks-again": "asks again",
    who: "who is this?",
    "not-everyone": "‘everyone’ won’t do",
    named: "shop.example + cookie",
    orders: "Ana’s orders ✓",
    crashed: "500: crashed",
    network: "Network: 500",
    "slip-always": "slip on errors too",
    "same-origin": "same origin ✓",
    "passes-on": "/api → API",
    "copy-shop": "copy: for shop.example",
    "copy-each": "one copy for each",
    "any-name": "any name + cookie",
    "reads-orders": "reads Ana’s orders!",
    "only-shop": "only shop.example",
  },
  glossary: {
    origin: {
      term: "Origin",
      definition: "The scheme, host and port of an address, such as https://shop.example.",
    },
    "same-origin-policy": {
      term: "Same-origin policy",
      definition: "The browser’s rule: a page’s scripts may read answers only from its own origin.",
    },
    "cross-origin-request": {
      term: "Cross-origin request",
      definition: "A request from a page to an address with another origin.",
    },
    "cors-error": {
      term: "CORS error",
      definition: "What a page gets when the browser doesn’t let it read an answer.",
    },
    "allow-origin": {
      term: "Access-Control-Allow-Origin",
      definition: "The response header that says which origin may read the answer.",
    },
    preflight: {
      term: "Preflight request",
      definition: "The browser’s question (OPTIONS) before a request that a form couldn’t send.",
    },
    "simple-request": {
      term: "Simple request",
      definition: "One that a form could send too, so the browser doesn’t ask first.",
    },
    "max-age": {
      term: "Access-Control-Max-Age",
      definition: "For how many seconds the browser may remember a preflight’s answer.",
    },
    "credentialed-request": {
      term: "Credentialed request",
      definition: "A request that takes cookies along. For those, the rules are stricter.",
    },
    "opaque-response": {
      term: "Opaque response",
      definition: "What no-cors gives you: an answer that the page can’t look into.",
    },
    "reverse-proxy": {
      term: "Reverse proxy",
      definition: "A server in front of others that passes requests on to the right one.",
    },
  },
};
