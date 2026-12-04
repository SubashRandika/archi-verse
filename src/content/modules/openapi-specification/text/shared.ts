import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the OpenAPI Specification module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/openapi-specification.md (approved 2026-12-04).
 */

const HOST = "Host: api.shop.example";
const TOKEN = "Authorization: Bearer eyJhbGciOi…";
const JSON_BODY = "Content-Type: application/json";
const MERGE = "Content-Type: application/merge-patch+json";
const PROBLEM = "Content-Type: application/problem+json";

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const call = (method: string, path: string, headers: string[] = [], body?: string) =>
  http(`${method} ${path} HTTP/1.1`, HOST, ...headers, ...(body ? ["", body] : []));
const answer = (status: string, headers: string[] = [], body?: string) =>
  http(`HTTP/1.1 ${status}`, ...headers, ...(body ? ["", body] : []));
const ok = (body: string) => answer("200 OK", [JSON_BODY], body);

const TOTAL = '{"amount":8900,"currency":"USD"}';
const ORDER = (status: string, note: string) =>
  `{"id":1042,"status":"${status}","total":${TOTAL},"note":${note}}`;
const NOTE = '"Leave at the door"';

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: one file describes the API
  "get-order": call("GET", "/orders/1042", [TOKEN, "Accept: application/json"]),
  "order-1042": ok(ORDER("paid", NOTE)),
  // Step 2: schemas and $ref
  "patch-note": call("PATCH", "/orders/1042", [TOKEN, MERGE], `{"note":${NOTE}}`),
  "order-patched": ok(ORDER("paid", NOTE)),
  "list-orders": call("GET", "/orders?status=paid", [TOKEN]),
  "order-list": ok(
    `[${ORDER("paid", NOTE)},{"id":1038,"status":"paid","total":{"amount":2450,"currency":"USD"},"note":null}]`,
  ),
  // Step 3: docs from the description
  "try-it": call("GET", "/orders/1042", [
    "Origin: https://docs.shop.example",
    TOKEN,
    "Accept: application/json",
  ]),
  // Step 5: a mock before the backend exists
  "mock-get": http("GET /orders/1042 HTTP/1.1", "Host: 127.0.0.1:4010", "Accept: application/json"),
  "mock-order": ok(ORDER("paid", NOTE)),
  // Step 6: validation at the edge
  "patch-lost": call("PATCH", "/orders/1042", [TOKEN, MERGE], '{"status":"lost"}'),
  "invalid-422": answer(
    "422 Unprocessable Content",
    [PROBLEM],
    '{"title":"Request doesn’t match the API description","status":422,"errors":[{"pointer":"#/status","detail":"must be one of paid, shipped, delivered"}]}',
  ),
  "patch-shipped": call("PATCH", "/orders/1042", [TOKEN, MERGE], '{"status":"shipped"}'),
  "order-shipped": ok(ORDER("shipped", NOTE)),
  // Step 7: design-first or code-first
  "generated-spec": text(
    "GET /openapi.json   (generated from the routes and types)",
    '{ "openapi": "3.1.0", "info": { "title": "Orders API", "version": "2.3.0" },',
    '  "paths": { "/orders/{orderId}": { "get": { "operationId": "getOrder", … } } } }',
  ),
  // Step 8: contract checks in CI
  "contract-get": call("GET", "/orders/1042", [TOKEN]),
  "contract-odd": call("GET", "/orders/-1", [TOKEN]),
  "contract-bad": call("PATCH", "/orders/1042", [TOKEN, MERGE], '{"status":""}'),
  "not-found-404": answer(
    "404 Not Found",
    [PROBLEM],
    '{"title":"No order with this id","status":404}',
  ),
  "invalid-status-422": answer(
    "422 Unprocessable Content",
    [PROBLEM],
    '{"title":"Request doesn’t match the API description","status":422,"errors":[{"pointer":"#/status","detail":"must be one of paid, shipped, delivered"}]}',
  ),
  // Scenario: mocks only show the happy path
  "get-1043": call("GET", "/orders/1043", [TOKEN, "Accept: application/json"]),
  "order-1043": ok(
    '{"id":1043,"status":"paid","total":{"amount":1200,"currency":"USD"},"note":null}',
  ),
  // Scenario: the docs drift from the API
  "order-grand": ok(`{"id":1042,"status":"paid","grandTotal":${TOTAL},"note":${NOTE}}`),
};

/** Worked examples (Advanced), the same in every language. */
export const exampleCode = {
  oneFile: [
    "paths:",
    "  /orders/{orderId}:",
    "    get:",
    "      operationId: getOrder",
    "      responses:",
    '        "200": { $ref: "#/components/responses/Order" }',
    '        "404": { $ref: "#/components/responses/NotFound" }',
  ],
  schema: [
    "Order:",
    "  type: object",
    "  required: [id, status, total]",
    "  properties:",
    "    id: { type: integer }",
    "    status: { type: string, enum: [paid, shipped, delivered] }",
    '    note: { type: [string, "null"] }',
  ],
  docs: ["openapi.yaml ──► Swagger UI / ReDoc ──► https://api.shop.example/docs"],
  typedClient: [
    "npx openapi-typescript openapi.yaml -o src/api/schema.d.ts",
    "",
    'const { data } = await client.GET("/orders/{orderId}", { params: { path: { orderId: 1042 } } });',
    "data.total   // ✗ after the rename: Property 'total' does not exist",
  ],
  mock: [
    "prism mock openapi.yaml",
    "GET http://127.0.0.1:4010/orders/1042 → 200 (the example from components/examples)",
  ],
  validation: [
    "PATCH /orders/1042 HTTP/1.1",
    MERGE,
    "",
    '{ "status": "lost" }',
    "",
    "HTTP/1.1 422 Unprocessable Content",
    PROBLEM,
    "",
    '{ "title": "Request doesn’t match the API description",',
    '  "errors": [{ "pointer": "#/status", "detail": "must be one of paid, shipped, delivered" }] }',
  ],
  designOrCode: [
    "design-first:  openapi.yaml ──review──► mock, types ──► code",
    "code-first:    code ──generate──► openapi.yaml ──► docs, types",
  ],
  contract: [
    "oasdiff breaking main.yaml pr.yaml",
    "error  [response-property-removed] GET /orders/{orderId}",
    "       removed the 'note' response property for the status '200'",
  ],
  happyPath: [
    'openapi.yaml:   note: { type: [string, "null"] }',
    'mock example:   "note": "Leave at the door"',
    'order 1043:     "note": null',
    "",
    "order.note.trim()   // TypeError: Cannot read properties of null",
  ],
  codeChanged: [
    'Orders API returns:   { "id": 1042, "grandTotal": { … } }',
    "openapi.yaml says:    total (required)",
    "Shop web app:         formatMoney(order.total) → $NaN",
  ],
  contractCatches: [
    "CI: contract tests against the Orders API",
    "✗ GET /orders/{orderId} → 200",
    "  response doesn’t match the schema: 'total' is a required property",
    "build blocked",
  ],
} as const satisfies Record<string, readonly string[]>;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "one-file": {
    terms: ["openapi-document", "operation", "operation-id"],
    message: "get-order",
  },
  schemas: { terms: ["schema", "ref", "json-schema"], message: "order-list" },
  docs: { terms: ["reference-docs"], message: "try-it" },
  "typed-client": { terms: ["code-generation", "typed-client"], message: "order-1042" },
  mock: { terms: ["mock-server", "example"], message: "mock-order" },
  validation: { terms: ["request-validation"], message: "invalid-422" },
  "design-or-code": {
    terms: ["design-first", "code-first", "api-linting"],
    message: "generated-spec",
  },
  "contract-ci": { terms: ["contract-test", "breaking-change-check"], message: "not-found-404" },
  // Scenario: mocks only show the happy path
  "first-real-order": { terms: ["example", "typed-client"], message: "order-1043" },
  // Scenario: the docs drift from the API
  "code-changed": { terms: ["design-first"], message: "order-grand" },
  "contract-catches": { terms: ["contract-test"], message: "order-grand" },
};
