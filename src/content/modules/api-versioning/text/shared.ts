import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the API Versioning module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/api-versioning.md (approved 2026-12-01).
 */

const HOST = "Host: api.shop.example";
const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);
const ok = (headers: string[], body: string) =>
  http("HTTP/1.1 200 OK", "Content-Type: application/json", ...headers, "", body);

const V1 = '{"id":1042,"status":"shipped","price":89.00}';
const V2 = '{"id":1042,"status":"shipped","price":{"amount":8900,"currency":"USD"}}';
const OLD = "Api-Version: 2025-01-15";
const NEW = "Api-Version: 2026-06-01";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Chapter 1: what breaks a client
  "get-order": get("/orders/1042"),
  "load-order": text("Orders.get(1042)"),
  "order-row": text('{ id: 1042, status: "shipped", price: { amount: 8900, currency: "USD" } }'),
  "order-v1": ok([], V1),
  "order-added": ok(
    [],
    '{"id":1042,"status":"shipped","price":89.00,"estimatedDelivery":"2026-12-04"}',
  ),
  "order-v2": ok([], V2),
  // Chapter 2: ways to version
  "v1-get": get("/v1/orders/1042"),
  "v2-get": get("/v2/orders/1042"),
  "v1-row": text('{ id: 1042, status: "shipped", price: 89.00 }   (the old code)'),
  "header-get-old": get("/orders/1042", OLD),
  "header-get-new": get("/orders/1042", NEW),
  "order-v1-vary": ok(["Vary: Api-Version"], V1),
  "order-v2-vary": ok(["Vary: Api-Version"], V2),
  "order-transformed": ok(["Vary: Api-Version"], V1),
  // Chapter 3: retiring a version
  "deprecated-response": ok(
    [
      "Vary: Api-Version",
      "Deprecation: @1780272000",
      "Sunset: Wed, 30 Jun 2027 23:59:59 GMT",
      'Link: <https://api.shop.example/docs/v2-migration>; rel="deprecation"',
    ],
    V1,
  ),
  "order-new-status": ok(
    [],
    '{"id":1042,"status":"out_for_delivery","price":{"amount":8900,"currency":"USD"}}',
  ),
  "config-get": get("/app-config", "App-Version: 2.0"),
  "config-get-old": get("/app-config", "App-Version: 1.0"),
  "app-config": ok([], '{"minimumVersion":"1.5"}'),
  // Scenario: the fix that only reached v2
  "v2-total": get("/v2/orders/1042"),
  "v1-total": get("/v1/orders/1042"),
  "total-row": text("total: 96.12   (rounding fixed)"),
  "total-row-bug": text("total: 96.11   (old rounding bug)"),
  "total-right": ok([], '{"id":1042,"total":{"amount":9612,"currency":"USD"}}'),
  "total-wrong": ok([], '{"id":1042,"total":96.11}'),
  // Scenario: sunset day
  "gone-410": http(
    "HTTP/1.1 410 Gone",
    "Content-Type: application/problem+json",
    "",
    '{"title":"API version 1 was retired on 30 June 2027","type":"https://api.shop.example/docs/v2-migration"}',
  ),
};

/** Code shown in the worked examples (both languages). */
export const exampleCode = {
  added: ['{ "id": 1042, "status": "shipped", "price": 89.00, "estimatedDelivery": "2026-12-04" }'],
  breaking: [
    'v1: "price": 89.00',
    'v2: "price": { "amount": 8900, "currency": "USD" }',
    'Mobile app 1.0: formatMoney({ amount: 8900, … }) → "$NaN"',
  ],
  url: [
    'GET /v1/orders/1042   → Orders v1 → "price": 89.00',
    'GET /v2/orders/1042   → Orders    → "price": { "amount": 8900, "currency": "USD" }',
  ],
  header: ["GET /orders/1042 HTTP/1.1", OLD, "", "HTTP/1.1 200 OK", "Vary: Api-Version"],
  transform: [
    'core answer (v2):        "price": { "amount": 8900, "currency": "USD" }',
    "transform → 2025-01-15:  price = amount / 100   (USD only in v1)",
    'sent to Mobile app 1.0:  "price": 89.00',
  ],
  deprecation: [
    "HTTP/1.1 200 OK",
    "Deprecation: @1780272000",
    "Sunset: Wed, 30 Jun 2027 23:59:59 GMT",
    'Link: <https://api.shop.example/docs/v2-migration>; rel="deprecation"',
  ],
  frontEnd: [
    "switch (order.status) {",
    '  case "shipped": …; case "delivered": …;',
    '  default: label = "On its way";   // a status this build doesn’t know',
    "}",
    'GET /app-config → { "minimumVersion": "1.5" }',
  ],
  twoCopies: [
    "Orders (v2):    total 96.12   ← fix shipped",
    "Orders v1:      total 96.11   ← same bug, not patched",
  ],
  gone: ["GET /v1/orders/1042 HTTP/1.1", "", "HTTP/1.1 410 Gone"],
  minimum: [
    'GET /app-config → { "minimumVersion": "1.5" }',
    'if (appVersion < minimumVersion) show("Please update", storeLink)',
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  clients: { terms: ["client-version", "contract"], message: "order-v1" },
  additive: { terms: ["additive-change", "tolerant-reader"], message: "order-added" },
  breaking: { terms: ["breaking-change"], message: "order-v2" },
  url: { terms: ["url-versioning", "major-version"], message: "v1-get" },
  header: {
    terms: ["header-versioning", "date-based-version", "vary"],
    message: "header-get-old",
  },
  transform: { terms: ["version-transform"], message: "order-transformed" },
  deprecate: { terms: ["deprecation", "sunset"], message: "deprecated-response" },
  "front-end": {
    terms: ["minimum-supported-version", "open-enum", "contract-test"],
    message: "app-config",
  },
  // Scenario: the fix that only reached v2
  "two-copies": { terms: ["major-version"], message: "total-wrong" },
  // Scenario: sunset day
  "no-check": { terms: ["sunset"], message: "gone-410" },
  "min-version": { terms: ["minimum-supported-version"], message: "app-config" },
};
