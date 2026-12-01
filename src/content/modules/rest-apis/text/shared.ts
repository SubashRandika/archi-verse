import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the REST APIs module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/rest-apis.md (approved 2026-12-01).
 */

const HOST = "Host: api.shop.example";
const TOKEN = "Authorization: Bearer eyJhbGciOi…";
const JSON_BODY = "Content-Type: application/json";
const MERGE = "Content-Type: application/merge-patch+json";
const PROBLEM = "Content-Type: application/problem+json";

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const call = (method: string, path: string, headers: string[] = [], body?: string) =>
  http(`${method} ${path} HTTP/1.1`, HOST, ...headers, ...(body ? ["", body] : []));
const answer = (status: string, headers: string[] = [], body?: string) =>
  http(`HTTP/1.1 ${status}`, ...headers, ...(body ? ["", body] : []));
const ok = (headers: string[], body: string) => answer("200 OK", [JSON_BODY, ...headers], body);

const ORDER = (street: string, note: string) =>
  `{"id":1042,"status":"paid","total":{"amount":8900,"currency":"USD"},"address":{"street":"${street}","postcode":"10115"},"note":${note}}`;
const SLIM =
  '[{"id":1042,"total":{"amount":8900,"currency":"USD"}},{"id":1038,"total":{"amount":2450,"currency":"USD"}},{"id":1031,"total":{"amount":5600,"currency":"USD"}}]';
const NOTE = '{"note":"Leave at the door"}';

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: things with addresses
  "rpc-get-order": call("POST", "/api/getOrder", [JSON_BODY], '{"id":1042}'),
  "rpc-get-items": call("POST", "/api/getOrderItems", [JSON_BODY], '{"id":1042}'),
  "rpc-update-note": call(
    "POST",
    "/api/updateOrderNote",
    [JSON_BODY],
    '{"id":1042,"note":"Leave at the door"}',
  ),
  "rpc-ok": ok([], '{"ok":true,"data":{…}}'),
  "get-order": call("GET", "/orders/1042", [TOKEN, "Accept: application/json"]),
  "get-items": call("GET", "/orders/1042/items", [TOKEN]),
  "patch-note": call("PATCH", "/orders/1042", [TOKEN, MERGE], NOTE),
  "load-order": sql("SELECT * FROM orders WHERE id = 1042;"),
  "order-row": text("1 row: id 1042, status paid, total_cents 8900, version 3, …"),
  "order-v3": ok(['ETag: "v3"'], ORDER("12 Lake Rd", "null")),
  items: ok([], '[{"sku":"MUG-01","qty":2},{"sku":"TEA-04","qty":1}]'),
  "note-saved": ok([], ORDER("12 Lake Rd", '"Leave at the door"')),
  // Step 2: the same few words everywhere
  "post-order": call("POST", "/orders", [TOKEN, JSON_BODY], '{"items":[{"sku":"MUG-01","qty":2}]}'),
  "insert-order": sql("INSERT INTO orders (…) VALUES (…) RETURNING id;   -- 1043"),
  inserted: text("1 row inserted: id 1043"),
  "created-201": answer(
    "201 Created",
    ["Location: /orders/1043", JSON_BODY],
    '{"id":1043,"status":"new"}',
  ),
  "get-1043": call("GET", "/orders/1043", [TOKEN]),
  "order-1043": ok(
    ['ETag: "v1"'],
    '{"id":1043,"status":"new","items":[{"sku":"MUG-01","qty":2},{"sku":"TEA-04","qty":1}]}',
  ),
  "delete-item": call("DELETE", "/orders/1043/items/2", [TOKEN]),
  "delete-row": sql("DELETE FROM order_items WHERE order_id = 1043 AND id = 2;"),
  deleted: text("1 row deleted"),
  "no-content": answer("204 No Content"),
  // Step 3: what you get is a representation
  "list-shipped": call("GET", "/orders?status=shipped&sort=-createdAt&fields=id,total", [
    TOKEN,
    "Accept: application/json",
  ]),
  "select-shipped": sql(
    "SELECT * FROM orders",
    "WHERE status = 'shipped'",
    "ORDER BY created_at DESC LIMIT 20;",
  ),
  "shipped-rows": text(
    "3 rows × 14 columns: id, status, total_cents, currency, address_id, internal_flags, …",
  ),
  "slim-list": ok([], SLIM),
  // Step 4: every request stands alone
  "get-with-token": call("GET", "/orders/1042", [TOKEN]),
  // Step 5: PUT, PATCH and If-Match
  "patch-address-v3": call(
    "PATCH",
    "/orders/1042",
    [TOKEN, 'If-Match: "v3"', MERGE],
    '{"address":{"street":"14 Lake Rd"}}',
  ),
  "update-v3": sql(
    "UPDATE orders SET street = '14 Lake Rd', version = 4",
    "WHERE id = 1042 AND version = 3;",
  ),
  updated: text("1 row updated"),
  "patched-v4": ok(['ETag: "v4"'], ORDER("14 Lake Rd", "null")),
  "patch-note-v3": call("PATCH", "/orders/1042", [TOKEN, 'If-Match: "v3"', MERGE], NOTE),
  "precondition-412": answer(
    "412 Precondition Failed",
    [PROBLEM],
    '{"title":"The order changed since you read it.","status":412}',
  ),
  "order-v4": ok(['ETag: "v4"'], ORDER("14 Lake Rd", "null")),
  "patch-note-v4": call("PATCH", "/orders/1042", [TOKEN, 'If-Match: "v4"', MERGE], NOTE),
  "update-v4": sql(
    "UPDATE orders SET note = 'Leave at the door', version = 5",
    "WHERE id = 1042 AND version = 4;",
  ),
  "patched-v5": ok(['ETag: "v5"'], ORDER("14 Lake Rd", '"Leave at the door"')),
  // Step 6: errors a client can act on
  "post-invalid": call(
    "POST",
    "/orders",
    [TOKEN, JSON_BODY],
    '{"items":[{"sku":"MUG-01","qty":0}],"address":{"street":"12 Lake Rd","postcode":"1011"}}',
  ),
  "problem-422": answer(
    "422 Unprocessable Content",
    [PROBLEM],
    '{"type":"https://api.shop.example/problems/validation","title":"Your order isn’t valid.","status":422,"errors":[{"pointer":"#/items/0/qty","detail":"must be at least 1"},{"pointer":"#/address/postcode","detail":"must have 5 digits"}]}',
  ),
  // Step 7: actions and long jobs
  "post-cancel": call("POST", "/orders/1043/cancel", [TOKEN]),
  "cancel-row": sql("UPDATE orders SET status = 'cancelled' WHERE id = 1043;"),
  cancelled: ok([], '{"id":1043,"status":"cancelled","refund":"started"}'),
  "post-export": call(
    "POST",
    "/exports",
    [TOKEN, JSON_BODY],
    '{"format":"csv","from":"2026-01-01"}',
  ),
  "accepted-202": answer(
    "202 Accepted",
    ["Location: /exports/7", "Retry-After: 2", JSON_BODY],
    '{"id":7,"status":"running"}',
  ),
  "start-job": text("queue.add(“export”, { jobId: 7, format: “csv”, from: “2026-01-01” })"),
  "read-all": sql("SELECT … FROM orders WHERE created_at >= '2026-01-01';"),
  "all-rows": text("12,480 rows → orders-2026.csv"),
  "get-job": call("GET", "/exports/7", [TOKEN]),
  "job-running": ok(["Retry-After: 2"], '{"id":7,"status":"running"}'),
  "job-done": text("job 7: succeeded · file stored"),
  "job-succeeded": ok([], '{"id":7,"status":"succeeded","file":"/exports/7/file"}'),
  // Step 8: links, and the front end's side
  "row-shipped": text("1 row: id 1042, status shipped, version 6, …"),
  "order-links": ok(
    ['ETag: "v6"'],
    '{"id":1042,"status":"shipped","links":{"self":"/orders/1042","items":"/orders/1042/items"}}',
  ),
  "patch-note-shipped": call(
    "PATCH",
    "/orders/1042",
    [TOKEN, 'If-Match: "v6"', MERGE],
    '{"note":"Ring the bell"}',
  ),
  "update-shipped": sql(
    "UPDATE orders SET note = 'Ring the bell', version = 7",
    "WHERE id = 1042 AND version = 6;",
  ),
  "patched-shipped": ok(['ETag: "v7"'], '{"id":1042,"status":"shipped","note":"Ring the bell"}'),
  // Scenario: the server remembers you
  login: call("POST", "/login", [JSON_BODY], '{"email":"sam@example.com","password":"…"}'),
  "logged-in": answer("200 OK", ["Set-Cookie: session=abc123; HttpOnly; Secure"]),
  "get-my-orders": call("GET", "/orders?mine=true", ["Cookie: session=abc123"]),
  "my-orders": ok([], SLIM),
  "unauthorized-401": answer(
    "401 Unauthorized",
    [PROBLEM],
    '{"title":"You’re not signed in.","status":401}',
  ),
  // Scenario: without If-Match
  "patch-address": call(
    "PATCH",
    "/orders/1042",
    [TOKEN, MERGE],
    '{"address":{"street":"14 Lake Rd"}}',
  ),
  "update-address": sql("UPDATE orders SET street = '14 Lake Rd' WHERE id = 1042;"),
  "put-old": call(
    "PUT",
    "/orders/1042",
    [TOKEN, JSON_BODY],
    ORDER("12 Lake Rd", '"Leave at the door"'),
  ),
  "overwrite-row": sql(
    "UPDATE orders SET street = '12 Lake Rd', note = 'Leave at the door', …",
    "WHERE id = 1042;",
  ),
  "put-ok": ok([], ORDER("12 Lake Rd", '"Leave at the door"')),
};

/** Code shown in the worked examples (both languages). */
export const exampleCode = {
  addresses: [
    "Action style (a URL per job)          Resource style",
    "POST /api/getOrder      {id: 1042}    GET   /orders/1042",
    "POST /api/getOrderItems {id: 1042}    GET   /orders/1042/items",
    "POST /api/updateOrderNote {…}         PATCH /orders/1042",
  ],
  uniform: [
    "          /orders (collection)     /orders/1043 (one order)",
    "GET       list orders              read the order",
    "POST      create an order          —",
    "PUT       —                        replace the order",
    "PATCH     —                        change some fields",
    "DELETE    —                        delete the order",
    "",
    "POST /orders → 201 Created, Location: /orders/1043",
  ],
  representation: [
    "GET /orders?status=shipped&sort=-createdAt&fields=id,total HTTP/1.1",
    "Accept: application/json",
    "",
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "",
    '[{ "id": 1042, "total": { "amount": 8900, "currency": "USD" } }, …]',
  ],
  stateless: [
    "GET /orders/1042 HTTP/1.1",
    TOKEN,
    "",
    "→ Load balancer → Orders API copy → 200 OK   (either copy can answer)",
  ],
  ifMatch: [
    "PATCH /orders/1042 HTTP/1.1",
    'If-Match: "v3"',
    MERGE,
    "",
    NOTE,
    "",
    "HTTP/1.1 412 Precondition Failed",
  ],
  problem: [
    "HTTP/1.1 422 Unprocessable Content",
    PROBLEM,
    "",
    "{",
    '  "type": "https://api.shop.example/problems/validation",',
    '  "title": "Your order isn’t valid.",',
    '  "status": 422,',
    '  "errors": [',
    '    { "pointer": "#/items/0/qty", "detail": "must be at least 1" },',
    '    { "pointer": "#/address/postcode", "detail": "must have 5 digits" }',
    "  ]",
    "}",
  ],
  longJob: [
    "POST /exports HTTP/1.1",
    JSON_BODY,
    "",
    '{ "format": "csv", "from": "2026-01-01" }',
    "",
    "HTTP/1.1 202 Accepted",
    "Location: /exports/7",
    "Retry-After: 2",
    "",
    '{ "id": 7, "status": "running" }',
    "",
    'GET /exports/7 → 200 { "id": 7, "status": "succeeded", "file": "/exports/7/file" }',
  ],
  frontEnd: [
    'GET /orders/1042 → { "id": 1042, "status": "shipped",',
    '                     "links": { "items": "/orders/1042/items" } }   // no "cancel"',
    "",
    "await api.patch(`/orders/${id}`, { note }, { ifMatch: order.etag });",
    'queryClient.invalidateQueries({ queryKey: ["orders"] });',
  ],
  otherCopy: [
    "POST /login → Orders API:       sessions[abc123] = Sam   (in memory)",
    "GET /orders?mine=true → copy:   sessions[abc123] = ?     → 401",
  ],
  sticky: [
    "Load balancer: session=abc123 → always Orders API",
    "deploy → Orders API restarts → sessions = {}",
    "GET /orders?mine=true → 401",
  ],
  lastWrite: [
    'Staff app:    PATCH { "address": { "street": "14 Lake Rd" } }   → 200',
    'Shop web app: PUT { …, "street": "12 Lake Rd", "note": "…" }  → 200',
    "Orders DB:    street = 12 Lake Rd   ← the fix is gone",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  addresses: { terms: ["resource", "url", "collection"], message: "get-order" },
  uniform: { terms: ["uniform-interface", "location-header"], message: "created-201" },
  representation: {
    terms: ["representation", "content-negotiation", "sparse-fieldset"],
    message: "slim-list",
  },
  stateless: {
    terms: ["stateless", "session-state", "horizontal-scaling"],
    message: "get-with-token",
  },
  "if-match": {
    terms: ["json-merge-patch", "if-match", "lost-update"],
    message: "precondition-412",
  },
  errors: {
    terms: ["problem-details", "validation-error", "json-pointer"],
    message: "problem-422",
  },
  "long-jobs": {
    terms: ["action-resource", "accepted-202", "status-monitor"],
    message: "accepted-202",
  },
  links: {
    terms: ["hypermedia", "richardson-maturity-model", "query-invalidation"],
    message: "order-links",
  },
  // Scenario: the server remembers you
  "other-copy": { terms: ["session-state"], message: "unauthorized-401" },
  sticky: { terms: ["session-state", "stateless"], message: "unauthorized-401" },
  // Scenario: without If-Match
  "last-write": { terms: ["lost-update", "if-match"], message: "put-old" },
};
