import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Stale-While-Revalidate module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/stale-while-revalidate.md (approved 2026-12-06).
 *
 * A message answered by a cache shows the stored response it hands back.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });

const HOST = "Host: shop.example";
const JSON_TYPE = "Content-Type: application/json";
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);
const ok = (...lines: string[]) => http("HTTP/1.1 200 OK", ...lines);
const notModified = (...lines: string[]) => http("HTTP/1.1 304 Not Modified", ...lines);

const OLD = '{"id":42,"name":"Kettle","price":"39.00"}';
const NEW = '{"id":42,"name":"Kettle","price":"35.00"}';
const MAX_AGE = "Cache-Control: max-age=60";
const SWR = "Cache-Control: max-age=60, stale-while-revalidate=300";
const SWR_SIE = "Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=3600";
const S_MAXAGE = "Cache-Control: s-maxage=60, stale-while-revalidate=300";
const LONG = "Cache-Control: max-age=3600, stale-while-revalidate=86400";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: the wait at expiry
  "get-product": get("/api/products/42"),
  "revalidate-v7": get("/api/products/42", 'If-None-Match: "v7"'),
  "not-modified-v7": notModified(MAX_AGE, 'ETag: "v7"'),
  "product-v7": ok(JSON_TYPE, MAX_AGE, 'ETag: "v7"', "", OLD),
  // Step 2: stale, but at once
  "product-stale-v7": ok(JSON_TYPE, SWR, 'ETag: "v7"', "", OLD),
  "product-v8": ok(JSON_TYPE, SWR, 'ETag: "v8"', "", NEW),
  // Step 3: past the window
  "revalidate-v8": get("/api/products/42", 'If-None-Match: "v8"'),
  "not-modified-v8": notModified(SWR, 'ETag: "v8"'),
  // Step 4: many shoppers, one refresh
  "product-cdn-stale": ok(JSON_TYPE, SWR, 'ETag: "v7"', "Age: 70", "", OLD),
  // Step 5: stale-if-error
  "error-500": http("HTTP/1.1 500 Internal Server Error"),
  "product-stale-900": ok(JSON_TYPE, SWR_SIE, 'ETag: "v8"', "Age: 900", "", NEW),
  // Step 6: the same idea in a data library
  "refetch-product": get("/api/products/42"),
  "product-v8-no-cache": ok(JSON_TYPE, "Cache-Control: no-cache", 'ETag: "v8"', "", NEW),
  // Step 7: two caches stacked
  "product-fresh-http": ok(JSON_TYPE, MAX_AGE, 'ETag: "v7"', "", OLD),
  // Step 8: choosing the windows
  "get-description": get("/api/products/42/description"),
  "description-stale": ok(
    JSON_TYPE,
    LONG,
    'ETag: "d3"',
    "",
    '{"text":"A 1.7-litre kettle with a steel body."}',
  ),
  "revalidate-description": get("/api/products/42/description", 'If-None-Match: "d3"'),
  "description-fresh": notModified(LONG, 'ETag: "d3"'),
  "get-price": get("/api/products/42/price"),
  "revalidate-price": get("/api/products/42/price", 'If-None-Match: "p12"'),
  "price-304": notModified("Cache-Control: no-cache", 'ETag: "p12"'),
  "price-from-cache": ok(
    JSON_TYPE,
    "Cache-Control: no-cache",
    'ETag: "p12"',
    "",
    '{"price":"35.00"}',
  ),
  // Scenario: s-maxage turns it off
  "not-modified-s-maxage": notModified(S_MAXAGE, 'ETag: "v7"'),
  "product-s-maxage": ok(JSON_TYPE, S_MAXAGE, 'ETag: "v7"', "", OLD),
  // Scenario: a price that's too stale
  "price-stale-39": ok(JSON_TYPE, LONG, 'ETag: "p12"', "", '{"price":"39.00"}'),
  "revalidate-price-old": get("/api/products/42/price", 'If-None-Match: "p12"'),
  "price-45": ok(JSON_TYPE, LONG, 'ETag: "p13"', "", '{"price":"45.00"}'),
  checkout: http(
    "POST /api/checkout HTTP/1.1",
    HOST,
    JSON_TYPE,
    "",
    '{"items":[{"id":42,"qty":1}]}',
  ),
  "charged-45": ok(JSON_TYPE, "Cache-Control: no-store", "", '{"orderId":7731,"charged":"45.00"}'),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  waitAtExpiry: [
    "0 s     200, Cache-Control: max-age=60        stored, fresh",
    '70 s    stale → If-None-Match: "v7"           the page waits…',
    "870 ms  304 Not Modified                      …800 ms for nothing new",
  ],
  swrHeader: [
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "Cache-Control: max-age=60, stale-while-revalidate=300",
    'ETag: "v7"',
  ],
  swrTimeline: [
    "70 s   stale, inside the window → the page gets 39.00 at once",
    '       in the background: If-None-Match: "v7" → 200, ETag "v8", price 35.00 (stored)',
    "90 s   the next visit gets 35.00, fresh",
  ],
  window: [
    "Cache-Control: max-age=60, stale-while-revalidate=300",
    "",
    "0–60 s      fresh                  no request",
    "60–360 s    stale, in the window   at once + background refresh",
    "420 s       past the window        wait for the server",
  ],
  cdn: [
    "CDN copy: Cache-Control: max-age=60, stale-while-revalidate=300",
    "",
    "70 s   laptop → CDN   200, Age: 70   (stale, at once)",
    "70 s   phone  → CDN   200, Age: 70   (stale, at once)",
    '       CDN → Shop server: If-None-Match: "v7"   (one request, in the background)',
    "72 s   anyone → CDN   200, Age: 1    (refreshed)",
  ],
  staleIfError: [
    "Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=3600",
    "",
    "GET /api/products/42           (from the CDN to the Shop server, 900 s later)",
    "HTTP/1.1 500 Internal Server Error",
    "",
    "HTTP/1.1 200 OK                (from the CDN to the phone)",
    "Age: 900",
  ],
  libraries: [
    "// SWR",
    'const { data } = useSWR("/api/products/42", fetcher);',
    "",
    "// TanStack Query",
    "const { data } = useQuery({",
    '  queryKey: ["product", 42],',
    '  queryFn: () => fetch("/api/products/42").then((r) => r.json()),',
    "  staleTime: 0, // the default: stale at once, refetched on focus",
    "});",
  ],
  twoCaches: [
    "// The server: Cache-Control: max-age=60",
    "// The app:    staleTime: 0 → a refetch on focus…",
    "// …answered from the HTTP cache for up to 60 s, so nothing new appears.",
    "",
    'queryFn: () => fetch("/api/products/42", { cache: "no-cache" }).then((r) => r.json()),',
  ],
  windows: [
    "GET /api/products/42/description",
    "Cache-Control: max-age=3600, stale-while-revalidate=86400",
    "",
    "GET /api/products/42/price",
    "Cache-Control: no-cache",
    'ETag: "p12"',
  ],
  sMaxage: [
    "Cache-Control: s-maxage=60, stale-while-revalidate=300   ← stale serving off at the CDN",
    "Cache-Control: max-age=60, stale-while-revalidate=300    ← works",
  ],
  priceMismatch: [
    "price: Cache-Control: max-age=3600, stale-while-revalidate=86400",
    "",
    "the page (stale copy, at once)      39.00",
    "POST /api/checkout (never cached)   charged 45.00",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "wait-at-expiry": { terms: ["stale", "revalidation"], message: "not-modified-v7" },
  "stale-at-once": {
    terms: ["stale-while-revalidate", "background-revalidation", "staleness-budget"],
    message: "product-stale-v7",
  },
  "past-the-window": { terms: ["staleness-budget"], message: "not-modified-v8" },
  "many-shoppers": { terms: ["background-revalidation", "age"], message: "product-cdn-stale" },
  "stale-if-error": { terms: ["stale-if-error"], message: "product-stale-900" },
  "data-library": {
    terms: ["data-library", "stale-time", "refetch-on-focus"],
    message: "product-v8-no-cache",
  },
  "two-caches": { terms: ["cache-layers"], message: "product-fresh-http" },
  "choosing-windows": {
    terms: ["staleness-budget", "stale-while-revalidate"],
    message: "description-stale",
  },
  // Scenario: s-maxage turns it off
  "everyone-waits": { terms: ["stale-while-revalidate", "stale"], message: "product-s-maxage" },
  // Scenario: a price that's too stale
  "price-mismatch": { terms: ["staleness-budget"], message: "charged-45" },
};
