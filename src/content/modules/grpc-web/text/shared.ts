import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the gRPC-Web module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/grpc-web.md (approved 2026-12-04).
 *
 * The bytes are real: computed from shop.proto with the protobuf encoding rules (a tag is
 * `field_number << 3 | wire_type`, then the value) and gRPC's 5-byte prefix (flag, length).
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const GET_ORDER = "/shop.v1.OrderService/GetOrder";
const WATCH_ORDER = "/shop.v1.OrderService/WatchOrder";
const GET_PAYMENT = "/shop.v1.PaymentService/GetPayment";
const API = "Host: api.shop.example";
const ORIGIN = "Origin: https://shop.example";
const GRPC = "content-type: application/grpc+proto";
const WEB = "Content-Type: application/grpc-web+proto";
const WEB_TEXT = "Content-Type: application/grpc-web-text+proto";

/** gRPC over HTTP/2 (curl -v style start lines), between the proxy, the mobile app and services. */
const grpcCall = (path: string, body: string, timeout?: string) =>
  http(
    `POST ${path} HTTP/2`,
    GRPC,
    "te: trailers",
    ...(timeout ? [`grpc-timeout: ${timeout}`] : []),
    "",
    body,
  );
const grpcAnswer = (...body: string[]) => http("HTTP/2 200", GRPC, "", ...body);

/** gRPC-Web from the browser, through the proxy. */
const webCall = (path: string, body: string, headers: string[] = []) =>
  http(`POST ${path} HTTP/1.1`, API, ...headers, WEB, "X-Grpc-Web: 1", "", body);
const webAnswer = (headers: string[], ...body: string[]) =>
  http("HTTP/1.1 200 OK", ...headers, WEB, "", ...body);

const ASK_1042 = "00 00 00 00 03  08 92 08          ← order_id = 1042 (3 bytes)";
const ORDER_1042 =
  "00 00 00 00 17  08 92 08 10 01 1a 0d 52 69 6e 67 20 74 68 65 20 62 65 6c 6c 20 c4 45   ← Order 1042 (23 bytes)";
const TRAILERS_IN_BODY =
  "80 00 00 00 1e  grpc-status:0␍␊grpc-message:␍␊   ← the trailers, in the body";
const EXPOSE = [
  "Access-Control-Allow-Origin: https://shop.example",
  "Access-Control-Expose-Headers: grpc-status,grpc-message",
];

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 2: gRPC on the wire (and every native gRPC call after it)
  "get-order-grpc": grpcCall(GET_ORDER, ASK_1042),
  "order-grpc": grpcAnswer(ORDER_1042),
  "trailers-grpc": text(
    "HTTP/2 trailers (the last HEADERS frame, ending the stream)",
    "grpc-status: 0",
    "grpc-message:",
  ),
  // Step 3: through a proxy
  "get-order-web": webCall(GET_ORDER, ASK_1042),
  "order-web": webAnswer([], ORDER_1042, TRAILERS_IN_BODY),
  // Step 4: CORS and headers
  preflight: http(
    `OPTIONS ${GET_ORDER} HTTP/1.1`,
    API,
    ORIGIN,
    "Access-Control-Request-Method: POST",
    "Access-Control-Request-Headers: content-type,x-grpc-web,x-user-agent",
  ),
  "preflight-ok": http(
    "HTTP/1.1 200 OK",
    "Access-Control-Allow-Origin: https://shop.example",
    "Access-Control-Allow-Methods: GET, PUT, DELETE, POST, OPTIONS",
    "Access-Control-Allow-Headers: content-type,x-grpc-web,x-user-agent,grpc-timeout",
    "Access-Control-Max-Age: 1728000",
  ),
  "get-order-cors": webCall(GET_ORDER, ASK_1042, [ORIGIN]),
  "order-cors": webAnswer(EXPOSE, ORDER_1042, TRAILERS_IN_BODY),
  // Step 5: errors and deadlines
  "get-9999-web": webCall(GET_ORDER, "00 00 00 00 03  08 8f 4e          ← order_id = 9999", [
    ORIGIN,
  ]),
  "get-9999-grpc": grpcCall(GET_ORDER, "00 00 00 00 03  08 8f 4e          ← order_id = 9999"),
  "not-found-grpc": http(
    "HTTP/2 200",
    GRPC,
    "grpc-status: 5",
    "grpc-message: order 9999 not found",
    "",
    "(no body: a trailers-only answer)",
  ),
  "not-found-web": http(
    "HTTP/1.1 200 OK",
    ...EXPOSE,
    WEB,
    "grpc-status: 5",
    "grpc-message: order 9999 not found",
    "",
    "(no body: the status came as headers)",
  ),
  "get-deadline-web": webCall(GET_ORDER, ASK_1042, [ORIGIN, "grpc-timeout: 500m"]),
  "get-deadline-grpc": grpcCall(GET_ORDER, ASK_1042, "500m"),
  // Step 6: server streaming
  "watch-order-web": http(
    `POST ${WATCH_ORDER} HTTP/1.1`,
    API,
    ORIGIN,
    WEB_TEXT,
    "Accept: application/grpc-web-text",
    "X-Grpc-Web: 1",
    "",
    "AAAAAAMIkgg=          ← base64 of 00 00 00 00 03 08 92 08",
  ),
  "watch-order-grpc": grpcCall(WATCH_ORDER, ASK_1042),
  "update-shipped": text("00 00 00 00 05  08 92 08 10 02   ← OrderUpdate: order 1042 · SHIPPED"),
  "update-delivered": text(
    "00 00 00 00 05  08 92 08 10 03   ← OrderUpdate: order 1042 · DELIVERED",
  ),
  "update-shipped-text": text(
    "AAAAAAUIkggQAg==   ← base64 of 00 00 00 00 05 08 92 08 10 02 (SHIPPED)",
  ),
  "update-delivered-text": text(
    "AAAAAAUIkggQAw==   ← base64 of 00 00 00 00 05 08 92 08 10 03 (DELIVERED)",
  ),
  "stream-end-text": text(
    "gAAAAB5ncnBjLXN0YXR1czowDQpncnBjLW1lc3NhZ2U6DQo=",
    "← base64 of 80 00 00 00 1e grpc-status:0␍␊grpc-message:␍␊ (the end of the stream)",
  ),
  // Step 7: inside the backend
  "get-order-500": grpcCall(GET_ORDER, ASK_1042, "500m"),
  "get-payment": grpcCall(
    GET_PAYMENT,
    "00 00 00 00 03  08 92 08          ← order_id = 1042",
    "420m",
  ),
  payment: grpcAnswer("Payment for order 1042   (protobuf bytes, decoded here)"),
  "stream-3": text(`HEADERS frame · stream 3 · :path ${GET_PAYMENT}`),
  "stream-5": text(`HEADERS frame · stream 5 · :path ${GET_PAYMENT}`),
  "stream-7": text(`HEADERS frame · stream 7 · :path ${GET_PAYMENT}`),
  // Scenario: no proxy in between
  "preflight-direct": http(
    `OPTIONS ${GET_ORDER} HTTP/1.1`,
    "Host: orders.shop.example",
    ORIGIN,
    "Access-Control-Request-Method: POST",
    "Access-Control-Request-Headers: content-type,x-grpc-web,x-user-agent",
  ),
  "preflight-blocked": text(
    "Browser console:",
    "Access to fetch at 'https://orders.shop.example/shop.v1.OrderService/GetOrder'",
    "from origin 'https://shop.example' has been blocked by CORS policy:",
    "No 'Access-Control-Allow-Origin' header is present on the requested resource.",
    "(the POST is never sent)",
  ),
  // Scenario: a field number reused
  "get-1043": grpcCall(GET_ORDER, "00 00 00 00 03  08 93 08          ← order_id = 1043"),
  "order-1043-field-3": grpcAnswer(
    "00 00 00 00 10  08 93 08 10 01 1a 06 53 41 56 45 31 30 20 b0 09",
    "                field 3 (string) = “SAVE10”   ← the new contract: coupon_code",
  ),
  "order-1043-field-5": grpcAnswer(
    "00 00 00 00 10  08 93 08 10 01 20 b0 09 2a 06 53 41 56 45 31 30",
    "                field 5 (string) = “SAVE10”   ← coupon_code; old apps skip field 5",
  ),
};

/** Worked examples (Advanced), the same in every language. */
export const exampleCode = {
  contract: [
    "service OrderService {",
    "  rpc GetOrder(GetOrderRequest) returns (Order);",
    "  rpc WatchOrder(WatchOrderRequest) returns (stream OrderUpdate);",
    "}",
    "message Order { int64 id = 1; Status status = 2; string note = 3; int64 total_cents = 4; }",
  ],
  wire: [
    "POST /shop.v1.OrderService/GetOrder        (HTTP/2)",
    "content-type: application/grpc+proto",
    "te: trailers",
    "grpc-timeout: 500m",
    "",
    "00 | 00 00 00 03 | 08 92 08          ← not compressed · 3 bytes · order_id = 1042",
    "",
    ":status 200   content-type: application/grpc+proto",
    "00 | 00 00 00 17 | 08 92 08 10 01 1a 0d …   ← 23 bytes · Order 1042",
    "grpc-status: 0                       ← trailers",
  ],
  proxy: [
    "POST /shop.v1.OrderService/GetOrder HTTP/1.1",
    "content-type: application/grpc-web+proto",
    "x-grpc-web: 1",
    "",
    "HTTP/1.1 200 OK",
    "content-type: application/grpc-web+proto",
    "",
    "00 | 00 00 00 17 | 08 92 08 10 01 …       ← the Order, 23 bytes",
    "80 | 00 00 00 1e | grpc-status:0␍␊grpc-message:␍␊   ← trailers, in the body",
  ],
  cors: [
    "# Envoy (from the grpc-web example configuration)",
    "cors:",
    "  allow_methods: GET, PUT, DELETE, POST, OPTIONS",
    "  allow_headers: content-type, x-grpc-web, x-user-agent, grpc-timeout, …",
    "  expose_headers: grpc-status, grpc-message",
    '  max_age: "1728000"',
  ],
  errors: [
    "const order = await client.getOrder({ orderId: 9999n }, { timeoutMs: 500 });",
    "// ✗ ConnectError: [not_found] order 9999 not found",
    "",
    "HTTP/1.1 200 OK",
    "grpc-status: 5",
    "grpc-message: order 9999 not found      ← trailers-only: no message, just the status",
  ],
  streaming: [
    "const stream = client.watchOrder({ orderId: 1042n });",
    "for await (const update of stream) render(update.status);   // SHIPPED, DELIVERED",
    "",
    "00 | 00 00 00 05 | 08 92 08 10 02     ← order 1042 · SHIPPED",
    "00 | 00 00 00 05 | 08 92 08 10 03     ← order 1042 · DELIVERED",
    "80 | … grpc-status:0                   ← end of stream",
  ],
  backend: [
    "mobile app ──grpc-timeout: 500m──► Orders ──grpc-timeout: 420m──► Payments",
    "                                     (80 ms already spent)",
  ],
  frontEnd: [
    'import { createGrpcWebTransport } from "@connectrpc/connect-web";',
    'const transport = createGrpcWebTransport({ baseUrl: "https://api.shop.example" });',
    "const client = createClient(OrderService, transport);",
    "const order = await client.getOrder({ orderId: 1042n });   // typed: order.status, order.note",
  ],
  noProxy: [
    "browser ──OPTIONS──► Orders service (gRPC only)",
    "         ◄── no Access-Control-Allow-Origin",
    "✗ blocked by CORS: the POST is never sent",
    "",
    "Same origin or not: a gRPC server SHOULD answer application/grpc-web+proto with 415",
  ],
  numberReused: [
    "message Order {",
    "  int64 id = 1;",
    "  Status status = 2;",
    "  string coupon_code = 3;   // ✗ was: string note = 3;",
    "  int64 total_cents = 4;",
    "}",
  ],
  reservedInstead: [
    "message Order {",
    "  reserved 3;",
    '  reserved "note";',
    "  int64 id = 1;",
    "  Status status = 2;",
    "  int64 total_cents = 4;",
    "  string coupon_code = 5;",
    "}",
  ],
} as const satisfies Record<string, readonly string[]>;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  contract: {
    terms: ["protocol-buffers", "field-number", "code-generation"],
  },
  "on-the-wire": {
    terms: ["length-prefixed-message", "trailers", "grpc-status"],
    message: "order-grpc",
  },
  "through-a-proxy": { terms: ["grpc-web", "proxy", "trailers-frame"], message: "order-web" },
  cors: { terms: ["cors-preflight", "exposed-headers"], message: "preflight-ok" },
  "errors-deadlines": { terms: ["status-code", "deadline"], message: "not-found-web" },
  "server-streaming": { terms: ["server-streaming"], message: "update-shipped-text" },
  "inside-backend": {
    terms: ["deadline-propagation", "multiplexing"],
    message: "get-payment",
  },
  "front-end": { terms: ["typed-client", "connect-protocol"], message: "order-web" },
  // Scenario: no proxy in between
  "straight-to-server": { terms: ["cors-preflight", "proxy"], message: "preflight-blocked" },
  // Scenario: a field number reused
  "number-reused": { terms: ["field-number"], message: "order-1043-field-3" },
  "reserved-instead": {
    terms: ["field-number", "protocol-buffers"],
    message: "order-1043-field-5",
  },
};
