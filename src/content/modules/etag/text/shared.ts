import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the ETag module text: each step's terms and message, the code of every
 * message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/etag.md (approved 2026-12-09).
 *
 * The values are illustrative: the versions "v7" to "v10", the prices, "3f9a", "v8-br", and the
 * file labels "5f2-a1" and "5f2-c7" (0x5f2 = 1522 bytes). The browser behaviour in step 6 was
 * tried out in Chromium (.playwright-mcp/etag-verify.mjs). Example lines stay under about 36
 * characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const PRODUCT = "/api/products/42";
const HOST = "Host: shop.example";
const JSON_TYPE = "Content-Type: application/json";
const PROBLEM = "Content-Type: application/problem+json";

const get = (...headers: string[]) => http(`GET ${PRODUCT} HTTP/1.1`, HOST, ...headers);
const put = (headers: string[], ...body: string[]) =>
  http(`PUT ${PRODUCT} HTTP/1.1`, HOST, JSON_TYPE, ...headers, "", ...body);
const ok = (etag: string, ...body: string[]) =>
  http("HTTP/1.1 200 OK", JSON_TYPE, "Cache-Control: max-age=600", `ETag: ${etag}`, "", ...body);
const notModified = (etag: string, cacheControl = "max-age=600") =>
  http("HTTP/1.1 304 Not Modified", `ETag: ${etag}`, `Cache-Control: ${cacheControl}`);

const IMG = "GET /img/kettle.jpg HTTP/1.1";
const okImg = (etag: string) =>
  http("HTTP/1.1 200 OK", "Content-Type: image/jpeg", `ETag: ${etag}`, "", "…1522 bytes…");

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: a sticker on every version
  "get-42": get(),
  "read-row": sql("SELECT name, price, version", "FROM products WHERE id = 42"),
  "row-v7": text("Kettle · 3900 · version 7"),
  "ok-v7": ok('"v7"', '{"id":42,"name":"Kettle",', ' "price":3900}'),
  // Step 2: still the same?
  "inm-v7": get('If-None-Match: "v7"'),
  "not-modified-v7": notModified('"v7"'),
  "read-version": sql("SELECT version FROM products", "WHERE id = 42"),
  "version-8": text("version 8"),
  "ok-v8": ok('"v8"', '{"id":42,"name":"Kettle",', ' "price":3700}'),
  // Step 4: compressed copies
  "get-br": get("Accept-Encoding: br, gzip"),
  "ok-br": http(
    "HTTP/1.1 200 OK",
    JSON_TYPE,
    "Content-Encoding: br",
    'ETag: "v8-br"',
    "Vary: Accept-Encoding",
    "",
    "…brotli bytes…",
  ),
  // Step 5: the CDN checks too
  "inm-v8": get('If-None-Match: "v8"'),
  "not-modified-v8": notModified('"v8"', "max-age=60, s-maxage=600"),
  // Step 6: what the front end sees
  "fetch-plain": text(`fetch("${PRODUCT}")`),
  "seen-200": text("r.status → 200", "body: the stored copy"),
  "fetch-own-inm": text(
    `fetch("${PRODUCT}", {`,
    '  headers: { "If-None-Match":',
    "    '\"v8\"' } })",
  ),
  "seen-304": text("r.status → 304", "body: empty"),
  "x-origin-get": http(
    `GET ${PRODUCT} HTTP/1.1`,
    "Host: api.shop.example",
    "Origin: https://shop.example",
  ),
  "x-origin-hidden": http(
    "HTTP/1.1 200 OK",
    "Access-Control-Allow-Origin:",
    "  https://shop.example",
    'ETag: "v8"',
  ),
  "x-origin-exposed": http(
    "HTTP/1.1 200 OK",
    "Access-Control-Allow-Origin:",
    "  https://shop.example",
    "Access-Control-Expose-Headers: ETag",
    'ETag: "v8"',
  ),
  // Step 7: two editors
  "put-kai": put(['If-Match: "v8"'], '{"name":"Kettle",', ' "price":3500}'),
  "update-v9": sql(
    "UPDATE products",
    "SET price = 3500, version = 9",
    "WHERE id = 42 AND version = 8",
  ),
  "updated-v9": text("1 row updated · version 9"),
  "ok-v9": ok('"v9"', '{"id":42,"name":"Kettle",', ' "price":3500}'),
  "put-mia": put(['If-Match: "v8"'], '{"name":"Steel kettle",', ' "price":3700}'),
  "failed-412": http(
    "HTTP/1.1 412 Precondition Failed",
    PROBLEM,
    "",
    '{"title":"Changed since',
    ' you loaded it"}',
  ),
  // Step 8: rules for writers
  "put-no-check": put([], '{"name":"Kettle",', ' "price":3900}'),
  "required-428": http(
    "HTTP/1.1 428 Precondition Required",
    PROBLEM,
    "",
    '{"title":"Send If-Match with',
    ' the ETag you loaded"}',
  ),
  "row-v9": text("Kettle · 3500 · version 9"),
  "put-mia-v9": put(['If-Match: "v9"'], '{"name":"Steel kettle",', ' "price":3500}'),
  "update-v10": sql(
    "UPDATE products",
    "SET name = 'Steel kettle',",
    "  version = 10",
    "WHERE id = 42 AND version = 9",
  ),
  "updated-v10": text("1 row updated · version 10"),
  "ok-v10": ok('"v10"', '{"id":42,"name":"Steel kettle",', ' "price":3500}'),
  // Scenario: two servers, two labels
  "get-img": http(IMG, HOST),
  "ok-img-a1": okImg('"5f2-a1"'),
  "ok-img-c7": okImg('"5f2-c7"'),
  "inm-a1": http(IMG, HOST, 'If-None-Match: "5f2-a1"'),
  "inm-c7": http(IMG, HOST, 'If-None-Match: "5f2-c7"'),
  "inm-hash": http(IMG, HOST, 'If-None-Match: "3f9a"'),
  "not-modified-img": http("HTTP/1.1 304 Not Modified", 'ETag: "3f9a"'),
  "img-from-cache": text("kettle.jpg from the browser cache"),
  // Scenario: last write wins
  "put-kai-no-check": put([], '{"name":"Kettle",', ' "price":3500}'),
  "update-blind-kai": sql("UPDATE products", "SET price = 3500", "WHERE id = 42"),
  updated: text("1 row updated"),
  "ok-saved": http("HTTP/1.1 200 OK"),
  "put-mia-no-check": put([], '{"name":"Steel kettle",', ' "price":3700}'),
  "update-blind-mia": sql(
    "UPDATE products",
    "SET name = 'Steel kettle',",
    "  price = 3700",
    "WHERE id = 42",
  ),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  stickerOnEveryVersion: [
    '"v7"   vs "v7"     strong ✓ weak ✓',
    'W/"v7" vs "v7"     strong ✗ weak ✓',
    'W/"v7" vs W/"v7"   strong ✗ weak ✓',
    'W/"v7" vs W/"v8"   strong ✗ weak ✗',
  ],
  stillTheSame: [
    "GET /api/products/42 HTTP/1.1",
    'If-None-Match: "v7"',
    "",
    "HTTP/1.1 304 Not Modified",
    'ETag: "v7"',
    "Cache-Control: max-age=600",
  ],
  makingTheLabel: [
    "// version column",
    'etag = `"v${row.version}"`  // "v8"',
    "// hash of the body",
    'etag = `"${sha1(body)}"`    // "3f9a…"',
    "// Apache, a file on disk",
    'ETag: "5f2-a1"   (size-time)',
  ],
  compressedCopies: [
    "GET /api/products/42 HTTP/1.1",
    "Accept-Encoding: br, gzip",
    "",
    "HTTP/1.1 200 OK",
    "Content-Encoding: br",
    'ETag: "v8-br"',
    "Vary: Accept-Encoding",
  ],
  cdnChecksToo: [
    "Mia → CDN    GET",
    'CDN → shop   If-None-Match: "v8"',
    "shop → CDN   304",
    "CDN → Mia    200 + body",
    'Kai → CDN    If-None-Match: "v8"',
    "CDN → Kai    304, no trip",
  ],
  whatTheFrontEndSees: [
    "const r = await fetch(url);",
    "r.status  // 200, even after",
    "          // a 304 on the wire",
    "const r2 = await fetch(url, {",
    '  headers: { "If-None-Match": tag },',
    "});",
    "r2.status // 304, empty body",
  ],
  twoEditors: ['Kai  PUT If-Match "v8" → 200 "v9"', 'Mia  PUT If-Match "v8" → 412'],
  rulesForWriters: [
    "const res = await fetch(url, {",
    '  method: "PUT",',
    '  headers: { "If-Match": etag },',
    "  body,",
    "});",
    "// 412 → reload, show the diff",
    "// 428 → If-Match is missing",
  ],
  differentLabels: [
    'server 1  "5f2-a1"  (copied 10:00)',
    'server 2  "5f2-c7"  (copied 10:02)',
    'If-None-Match "5f2-a1" → server 2',
    "→ 200, full download",
  ],
  labelByContent: [
    'server 1  "3f9a"',
    'server 2  "3f9a"',
    'If-None-Match "3f9a" → server 2',
    "→ 304",
  ],
  nobodyChecks: [
    "Kai  PUT {price: 3500}         ✓",
    'Mia  PUT {name: "Steel kettle",',
    "          price: 3700}         ✓",
    "→ price 3700, Kai’s change lost",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "sticker-on-every-version": {
    terms: ["etag", "strong-validator", "weak-validator"],
    message: "ok-v7",
  },
  "still-the-same": {
    terms: ["conditional-request", "not-modified", "last-modified"],
    message: "inm-v7",
  },
  "making-the-label": { terms: ["hash", "version-column"], message: "read-version" },
  "compressed-copies": { terms: ["content-coding", "vary"], message: "ok-br" },
  "cdn-checks-too": { terms: ["shared-cache", "revalidation"], message: "not-modified-v8" },
  "what-the-front-end-sees": {
    terms: ["exposed-header", "cache-mode"],
    message: "x-origin-exposed",
  },
  "two-editors": {
    terms: ["lost-update", "optimistic-concurrency", "precondition-failed"],
    message: "failed-412",
  },
  "rules-for-writers": {
    terms: ["precondition-required", "conflict-resolution"],
    message: "required-428",
  },
  // Scenario: two servers, two labels
  "different-labels": { terms: ["file-etag"], message: "inm-a1" },
  "label-by-content": { terms: ["hash"], message: "inm-hash" },
  // Scenario: last write wins
  "nobody-checks": { terms: ["lost-update"], message: "put-mia-no-check" },
};
