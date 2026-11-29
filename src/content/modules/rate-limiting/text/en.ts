import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** Rate Limiting module, English. SERVER ONLY. */
export const en: LocaleText = {
  chapters: {
    "why-limit": "Why limit",
    counting: "How to count",
    "in-practice": "In practice",
  },
  scenarios: {
    "ignores-429": {
      title: "The client ignores 429",
      summary:
        "The app retries the moment each 429 arrives and gets nothing sooner. Then it waits as told, and one request does the job.",
    },
    "each-copy-alone": {
      title: "Each copy counts alone",
      summary:
        "Without a shared store, each gateway copy allows the bot five requests, so ten get through: the limit times the number of copies.",
    },
  },
  steps: enSteps,
  messages: {
    "get-products-shopper": "The Shopper asks for a page of products",
    "get-products-app": "The Shopper app asks for a page of products",
    "get-products-bot": "The Scraper bot asks for a page of products",
    "load-more": "The app loads more products",
    "products-ok": "A page of products",
    "too-many-window": "429: over the limit for this window",
    "too-many": "429: no token left, with when to try again",
    "take-token": "The gateway asks the Counter store for a token",
    "token-ok": "A token was taken: allow",
    "token-none": "No token left: reject",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "A person looking at things in the shop, now and then.",
        analogy: "Like a child who takes a turn on the slide every so often.",
        jobs: ["Asks for a page of products when the person scrolls"],
      },
      advanced: {
        summary: "A browser session making occasional requests, far below any limit.",
        howItWorks:
          "Sends GET /products with its API key. It never notices the limit, which is what a good limit looks like to a normal user.",
        responsibilities: ["Browse the catalogue"],
        inputs: ["Pages of products"],
        outputs: ["GET /products?page=…"],
        technologies: ["A web browser", "fetch"],
        examples: ["One request every few seconds"],
        advantages: ["Unaffected by the limit"],
        limitations: ["Slowed down for everyone when there is no limit (step 1)"],
      },
      talksTo: ["API gateway"],
    },
    app: {
      name: "Shopper app",
      kind: "Client",
      beginner: {
        summary: "The shop’s app on a phone. One screen asks for several things at once.",
        analogy: "Like a child who saves tickets and then takes a few slides in a row.",
        jobs: ["Loads a screen with four requests", "Waits when it is told to"],
      },
      advanced: {
        summary:
          "Sends short bursts (four requests per screen), honours Retry-After and shows a calm notice while it waits.",
        howItWorks:
          "Each screen loads its parts in parallel. The token bucket’s capacity lets that burst through. On a 429 it reads Retry-After, waits with a little jitter, and tries once more.",
        responsibilities: [
          "Keep its own bursts small",
          "Wait as long as Retry-After says",
          "Tell the user calmly while it waits",
        ],
        inputs: ["Pages of products", "429 answers with Retry-After"],
        outputs: ["GET /products?page=…"],
        technologies: ["fetch", "TanStack Query", "A request queue"],
        examples: ["Busy, trying again in 2 s"],
        advantages: ["Gets its data with the fewest requests"],
        limitations: ["Can still hit the limit if a screen asks for too much at once"],
      },
      talksTo: ["API gateway"],
    },
    bot: {
      name: "Scraper bot",
      kind: "Client",
      beginner: {
        summary: "A robot that grabs everything as fast as it can.",
        analogy: "Like the big kid who wants to go down the slide again and again.",
        jobs: ["Asks for page after page, without stopping"],
      },
      advanced: {
        summary: "A script copying the catalogue: the noisy neighbour the limit exists for.",
        howItWorks:
          "Requests pages as fast as the network allows, about 20 a second, with its own API key. With a limit, it gets 5 requests per 10 seconds and 429 for the rest.",
        responsibilities: ["Copy every product page"],
        inputs: ["Pages of products", "429 answers"],
        outputs: ["GET /products?page=…, many times a second"],
        technologies: ["A script with an HTTP client"],
        examples: ["400 requests a second without a limit"],
        advantages: ["None for the shop: it only adds load"],
        limitations: ["Held to its share by the limit"],
      },
      talksTo: ["API gateway", "Gateway copy"],
    },
    gateway: {
      name: "API gateway",
      kind: "Edge component",
      beginner: {
        summary: "The grown-up at the slide who counts turns.",
        analogy: "Like a helper who says “five turns each, then wait”.",
        jobs: [
          "Works out who is asking",
          "Counts their requests",
          "Says “wait” when it’s too many",
        ],
      },
      advanced: {
        summary:
          "Identifies the caller, checks the limit at its Rate limit station, answers 429 with Retry-After, and routes allowed requests at its Route station.",
        howItWorks:
          "For each request it builds a rate-limit key (here the API key), counts or takes a token for that key, and either forwards the request to Products or answers 429 itself. Rejecting here costs Products nothing.",
        responsibilities: [
          "Identify the caller",
          "Count requests per caller (fixed window or token bucket)",
          "Answer 429 with Retry-After",
          "Forward allowed requests",
        ],
        inputs: ["Requests from every caller"],
        outputs: ["Allowed requests to Products", "429 Too Many Requests"],
        technologies: ["Kong", "Envoy", "NGINX", "AWS API Gateway", "Cloudflare"],
        examples: ["key_bot_7f3a: 5 of 5 → 429"],
        advantages: ["Protects every service behind it in one place", "Rejects cheaply, early"],
        limitations: ["Needs a shared store to keep one limit across copies"],
      },
      talksTo: [
        "Shopper",
        "Shopper app",
        "Scraper bot",
        "Products",
        "Token bucket",
        "Counter store",
      ],
    },
    "gateway-b": {
      name: "Gateway copy",
      kind: "Edge component",
      beginner: {
        summary: "A second grown-up doing the same job at the other end of the slide.",
        analogy: "Like a second cashier checking the same “one per customer” rule.",
        jobs: ["Counts turns too", "Shares the list with the first grown-up"],
      },
      advanced: {
        summary:
          "Another copy of the gateway behind the load balancer. It must share its counters with the first copy, or the limit doubles.",
        howItWorks:
          "Runs the same code as the API gateway. In step 7 both copies take tokens from one bucket in the Counter store; in the scenario each copy counts alone.",
        responsibilities: ["The same as the API gateway"],
        inputs: ["Requests the load balancer sends it"],
        outputs: ["Allowed requests to Products", "429 Too Many Requests"],
        technologies: ["Kong", "Envoy", "NGINX"],
        examples: ["Two copies, one shared bucket"],
        advantages: ["More capacity and no single point of failure"],
        limitations: ["Counting in its own memory multiplies the limit"],
      },
      talksTo: ["Scraper bot", "Products", "Counter store"],
    },
    bucket: {
      name: "Token bucket",
      kind: "Rate-limit state",
      beginner: {
        summary: "A jar that holds five tickets and slowly fills up again.",
        analogy: "Like a jar of slide tickets: one slide costs one ticket.",
        jobs: ["Holds up to five tickets", "Gets a new ticket every two seconds"],
      },
      advanced: {
        summary:
          "One caller’s allowance: a token count and the time it was last updated. Capacity 5, one token back every 2 seconds.",
        howItWorks:
          "On each request the limiter adds the tokens earned since the last update (never more than 5), then takes one if there is one. No token means 429. Nothing ticks in the background.",
        responsibilities: ["Allow bursts up to its capacity", "Cap the long-run rate"],
        inputs: ["“Take a token” for each request"],
        outputs: ["Allow, or 429 with the time until the next token"],
        technologies: ["In-memory in the gateway", "A hash in Redis"],
        examples: ["app: tokens × 1", "bot: empty"],
        advantages: ["Lets normal bursts through", "Two numbers per caller"],
        limitations: ["Capacity and rate need tuning per API"],
      },
      talksTo: ["API gateway", "Counter store"],
    },
    "counter-store": {
      name: "Counter store",
      kind: "Shared store",
      beginner: {
        summary: "The shared list on the board that both grown-ups write on.",
        analogy: "Like one notebook at the door that both cashiers write in.",
        jobs: ["Keeps one count for each caller", "Lets only one grown-up write at a time"],
      },
      advanced: {
        summary:
          "An in-memory store (Redis-style) holding the counters and buckets for every gateway copy, updated atomically.",
        howItWorks:
          "Each gateway copy runs one Lua script per request that refills, checks and takes a token in one go, so two copies can’t both take the last token. Keys expire when a caller goes quiet.",
        responsibilities: [
          "Keep one bucket per caller for all copies",
          "Update it atomically",
          "Forget idle callers",
        ],
        inputs: ["“Take a token” from each gateway copy"],
        outputs: ["1 (allowed) or 0 (rejected)"],
        technologies: ["Redis", "Memcached", "A rate-limit service"],
        examples: ["rl:key_bot_7f3a → 3 tokens"],
        advantages: ["One limit, however many copies"],
        limitations: [
          "An extra round trip per request",
          "The gateways must decide what to do when it is down",
        ],
      },
      talksTo: ["API gateway", "Gateway copy"],
    },
    products: {
      name: "Products",
      kind: "Backend service",
      beginner: {
        summary: "The slide everyone wants a turn on.",
        analogy: "Like the one slide in the playground.",
        jobs: ["Answers with pages of products"],
      },
      advanced: {
        summary:
          "The backend service the limit protects. It handles about 200 requests a second comfortably.",
        howItWorks:
          "Reads products from its database and answers. Above its capacity, every answer slows down, for every caller.",
        responsibilities: ["Serve product pages"],
        inputs: ["Allowed requests"],
        outputs: ["Pages of products"],
        technologies: ["Any web framework", "A database"],
        examples: ["GET /products?page=3 → 200"],
        advantages: ["Never sees the requests the gateway rejects"],
        limitations: ["Has a fixed capacity"],
      },
      talksTo: ["API gateway", "Gateway copy"],
    },
  },
  // Short texts shown in the scene next to a component’s name; `{count}` is replaced.
  // Counters read "× n", so they are right for 1 as well.
  badges: {
    flooded: "400 req/s · slow",
    "slow-answer": "slow · 2.4 s",
    steady: "steady",
    "fast-answer": "200 OK · 90 ms",
    "bot-count": "bot: {count} of 5",
    rejected: "429 × {count}",
    "window-count": "bot: {count} of 5 this window",
    "new-window": "new window · bot: {count} of 5",
    "last-second": "last second · bot: {count} of 5",
    "in-a-second": "{count} in about 1 s",
    "twice-the-limit": "10 in 1 s · 2× the limit",
    "app-tokens": "app: tokens × {count}",
    "app-empty": "app: empty",
    "bot-tokens": "bot: tokens × {count}",
    "bot-empty": "bot: empty",
    "retry-in": "429 · Retry-After: 2",
    shared: "one bucket · both copies",
    "bot-requests": "from the bot × {count}",
    notice: "Busy, trying again in 2 s",
    loaded: "200 OK · loaded",
    "wasted-checks": "wasted checks × {count}",
    "loaded-after": "loaded after 429 × {count}",
    allowed: "allowed × {count}",
  },
  glossary: {
    capacity: {
      term: "Capacity",
      definition:
        "How much work a service can do at once before it slows down: threads, connections, CPU.",
    },
    "noisy-neighbour": {
      term: "Noisy neighbour",
      definition: "One caller using so much of a shared service that everyone else slows down.",
    },
    "rate-limit": {
      term: "Rate limit",
      definition: "A cap on how many requests a caller may make in a period of time.",
    },
    "rate-limit-key": {
      term: "Rate-limit key",
      definition:
        "What the limiter counts by: an API key, a user ID or an IP address, or a mix of them.",
    },
    "too-many-requests": {
      term: "429 Too Many Requests",
      definition: "The HTTP status for “this caller sent too many requests”; try again later.",
    },
    "fixed-window": {
      term: "Fixed window",
      definition:
        "Counting requests per caller in fixed periods (say 10 seconds); the count starts again at zero when a new period begins.",
    },
    counter: {
      term: "Counter",
      definition: "One number per caller (and window) that goes up with every request.",
    },
    "window-boundary-burst": {
      term: "Window boundary burst",
      definition:
        "The full limit at the end of one window and again at the start of the next: twice the limit in a moment.",
    },
    "sliding-window-log": {
      term: "Sliding window log",
      definition:
        "Keeping each request’s time and counting those in the last window’s length. Exact, but stores one entry per request.",
    },
    "sliding-window-counter": {
      term: "Sliding window counter",
      definition:
        "Estimating the last window’s count from the current and previous windows, weighting the previous one by how much still overlaps.",
    },
    "token-bucket": {
      term: "Token bucket",
      definition:
        "A bucket of tokens per caller: each request takes one, tokens come back at a fixed rate, and the bucket holds only so many.",
    },
    "burst-capacity": {
      term: "Burst capacity",
      definition: "How many requests a token bucket lets through at once: its size.",
    },
    "refill-rate": {
      term: "Refill rate",
      definition: "How fast tokens come back: the long-run rate a caller can keep up.",
    },
    "leaky-bucket": {
      term: "Leaky bucket",
      definition:
        "Requests queue and leave at a fixed rate, like water from a hole in a bucket; it smooths traffic instead of allowing bursts.",
    },
    "retry-after": {
      term: "Retry-After",
      definition: "A response header saying how long to wait (seconds, or an HTTP date).",
    },
    "ratelimit-headers": {
      term: "RateLimit headers",
      definition:
        "Response headers that tell a client its limit and what is left, so it can slow down before hitting the limit.",
    },
    "problem-details": {
      term: "Problem details",
      definition:
        "A standard JSON shape for HTTP errors (application/problem+json): a title, the status and a detail a person can read.",
    },
    "shared-counter-store": {
      term: "Shared counter store",
      definition:
        "One store (often Redis) where every copy of the gateway keeps its counters, so the limit holds across all of them.",
    },
    "atomic-update": {
      term: "Atomic update",
      definition:
        "A read-and-change that happens as one step, so nothing else can happen in between.",
    },
    "fail-open": {
      term: "Fail open",
      definition: "When the limiter’s store is down, allow every request.",
    },
    "fail-closed": {
      term: "Fail closed",
      definition: "When the limiter’s store is down, reject every request.",
    },
    "client-side-throttling": {
      term: "Client-side throttling",
      definition:
        "The client limiting its own requests: batching, caching, debouncing and capping how many run at once.",
    },
    jitter: {
      term: "Jitter",
      definition:
        "A small random extra wait, so many clients don’t all come back at the same moment.",
    },
  },
};
