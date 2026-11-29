import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Rate Limiting module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/rate-limiting.md (approved 2026-11-29).
 */

const KEYS = { shopper: "key_shop_19c2", app: "key_app_52d8", bot: "key_bot_7f3a" } as const;

const get = (page: number, key: string): MessageCode => ({
  language: "http",
  lines: [`GET /products?page=${page} HTTP/1.1`, "Host: api.shop.example", `X-Api-Key: ${key}`],
});

export const messages: Readonly<Record<string, MessageCode>> = {
  "get-products-shopper": get(1, KEYS.shopper),
  "get-products-app": get(2, KEYS.app),
  "get-products-bot": get(3, KEYS.bot),
  "load-more": get(4, KEYS.app),
  "products-ok": {
    language: "http",
    lines: [
      "HTTP/1.1 200 OK",
      "Content-Type: application/json",
      "",
      '{"page":3,"items":[{"id":42,"name":"Tea kettle","price":"4990.00"},…]}',
    ],
  },
  "too-many-window": {
    language: "http",
    lines: [
      "HTTP/1.1 429 Too Many Requests",
      "Retry-After: 7",
      "Content-Type: application/problem+json",
      "",
      '{"title":"Too many requests","status":429,',
      ' "detail":"The limit is 5 requests per 10 seconds. Try again in 7 seconds."}',
    ],
  },
  "too-many": {
    language: "http",
    lines: [
      "HTTP/1.1 429 Too Many Requests",
      "Retry-After: 2",
      'RateLimit-Policy: "per-key";q=5;w=10',
      'RateLimit: "per-key";a=0;w=2',
      "Content-Type: application/problem+json",
      "",
      '{"title":"Too many requests","status":429,',
      ' "detail":"The limit is 5 requests per 10 seconds. Try again in 2 seconds."}',
    ],
  },
  "take-token": {
    language: "text",
    lines: [
      `EVALSHA <take_token> 1 rl:${KEYS.bot} 5 2000 <now>`,
      "-- one Lua script: refill, check and take, with nothing in between",
    ],
  },
  "token-ok": { language: "text", lines: ["1  -- a token was taken: allow"] },
  "token-none": { language: "text", lines: ["0  -- no token left: answer 429, next token in 2 s"] },
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  latency: [
    "caller        requests/s   p95 latency",
    "scraper bot   400          2.4 s",
    "shopper       0.2          2.4 s   ← pays for the bot's traffic",
  ],
  perKey: [
    `${KEYS.bot}   requests 1–5 → 200   requests 6–40 → 429`,
    `${KEYS.shopper}  request  1   → 200`,
  ],
  fixedWindow: [
    "const window = Math.floor(Date.now() / 10_000); // the current 10-second window",
    "const key = `rl:${apiKey}:${window}`;",
    "// INCR is atomic; MULTI/EXEC runs it with EXPIRE, so no key is left without an expiry",
    "const [count] = await redis.multi().incr(key).expire(key, 10).exec();",
    "if (count > 5) return tooManyRequests({ retryAfter: secondsLeftInWindow() });",
  ],
  slidingWindow: [
    "previous window: 5 requests   current window: 2 requests",
    "at 10:00:12 the previous window still covers 8 of the last 10 seconds",
    "estimate = 5 × 0.8 + 2 = 6   > 5 → 429",
  ],
  tokenBucket: [
    "function take(bucket: { tokens: number; updated: number }, now: number): boolean {",
    "  const refill = (now - bucket.updated) / 2000; // one token every 2 s",
    "  bucket.tokens = Math.min(5, bucket.tokens + refill);",
    "  bucket.updated = now;",
    "  if (bucket.tokens < 1) return false; // → 429",
    "  bucket.tokens -= 1;",
    "  return true;",
    "}",
  ],
  race: [
    "copy A: read tokens = 1          copy B: read tokens = 1",
    "copy A: write 0, allow           copy B: write 0, allow",
    "→ 2 requests on 1 token",
  ],
  frontEnd: [
    "async function getProducts(page: number): Promise<Products> {",
    "  const response = await fetch(`/products?page=${page}`);",
    "  if (response.status !== 429) return response.json();",
    '  const wait = Number(response.headers.get("Retry-After")) || 5; // seconds',
    "  notify(`Busy right now, trying again in ${wait} s`);",
    "  await sleep(wait * 1000 + Math.random() * 500); // + jitter",
    "  return getProducts(page); // a real client also caps the retries",
    "}",
  ],
  retryLoop: [
    "0.0 s  GET /products?page=4  → 429",
    "0.3 s  GET /products?page=4  → 429",
    "0.6 s  GET /products?page=4  → 429",
    "…      (6 requests, 6 × 429)",
    "2.0 s  GET /products?page=4  → 200",
  ],
  waited: [
    "0.0 s  GET /products?page=4  → 429  Retry-After: 2",
    "       wait 2 s + up to 0.5 s of jitter",
    "2.3 s  GET /products?page=4  → 200",
  ],
  perCopy: [
    "copy A: bot 5 of 5 → allow      copy B: bot 5 of 5 → allow",
    "Products gets 10 of the bot's requests: the limit × 2 copies",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "no-limit": { terms: ["capacity", "noisy-neighbour"], message: "get-products-bot" },
  "per-caller": {
    terms: ["rate-limit", "rate-limit-key", "too-many-requests"],
    message: "too-many",
  },
  "fixed-window": { terms: ["fixed-window", "counter"], message: "too-many-window" },
  "window-edge": {
    terms: ["window-boundary-burst", "sliding-window-log", "sliding-window-counter"],
    message: "get-products-bot",
  },
  "token-bucket": {
    terms: ["token-bucket", "burst-capacity", "refill-rate", "leaky-bucket"],
    message: "get-products-app",
  },
  "telling-the-client": {
    terms: ["retry-after", "ratelimit-headers", "problem-details"],
    message: "too-many",
  },
  "many-copies": {
    terms: ["shared-counter-store", "atomic-update", "fail-open", "fail-closed"],
    message: "take-token",
  },
  "front-end": { terms: ["client-side-throttling", "jitter"], message: "too-many" },
  // Scenario: the client ignores 429
  "retry-at-once": { terms: ["too-many-requests", "retry-after"], message: "too-many" },
  "wait-as-told": { terms: ["retry-after", "jitter"], message: "too-many" },
  // Scenario: each copy counts alone
  "twice-the-limit": { terms: ["rate-limit", "shared-counter-store"], message: "get-products-bot" },
};
