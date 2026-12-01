import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the HTTP Protocol module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/http-protocol.md (approved 2026-11-30).
 */

const HOST = "Host: shop.example";
const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: what's in a request and a response
  "get-page": get("/products/42", "Accept: text/html"),
  "page-200": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html; charset=utf-8",
    "Content-Length: 18432",
    "",
    "<!doctype html>…",
  ),
  // Step 2: methods and status codes
  "get-product": get("/api/products/42", "Accept: application/json"),
  "product-200": http(
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "",
    '{"id":42,"name":"Trail shoes","price":89}',
  ),
  "post-cart": http(
    "POST /api/cart/items HTTP/1.1",
    HOST,
    "Content-Type: application/json",
    "",
    '{"productId":42,"quantity":1}',
  ),
  "created-201": http("HTTP/1.1 201 Created", "Location: /api/cart/items/9"),
  "get-missing": get("/api/products/999", "Accept: application/json"),
  "not-found-404": http("HTTP/1.1 404 Not Found"),
  "post-cart-again": http(
    "POST /api/cart/items HTTP/1.1",
    HOST,
    "",
    '{"productId":42,"quantity":1}   (the 20th time in a second)',
  ),
  "too-many-429": http("HTTP/1.1 429 Too Many Requests", "Retry-After: 2"),
  // Step 3: headers a front end relies on
  "conditional-get": get("/api/products/42", "Accept: application/json", 'If-None-Match: "v7"'),
  "not-modified-304": http("HTTP/1.1 304 Not Modified", 'ETag: "v7"'),
  // Step 4: a connection costs round trips
  syn: text("TCP SYN: “can we talk?”"),
  "syn-ack": text("TCP SYN-ACK: “yes, can we?” (one round trip so far)"),
  "client-hello": text("TLS 1.3 ClientHello: ciphers and a key share"),
  "server-hello": text("TLS 1.3 ServerHello … Finished: keys agreed (two round trips so far)"),
  "get-css": get("/app.css", "Accept: text/css"),
  "css-200": http("HTTP/1.1 200 OK", "Content-Type: text/css"),
  // Step 5: HTTP/1.1, one request at a time
  "get-hero": get("/images/hero.jpg"),
  "hero-slow": http("HTTP/1.1 200 OK", "Content-Type: image/jpeg", "Content-Length: 2400000"),
  "get-file": get("/app.js"),
  "file-200": http("HTTP/1.1 200 OK", "Content-Type: text/javascript"),
  // Step 6: HTTP/2
  "h2-headers": text("HEADERS frame · stream 5 · :method GET · :path /images/photo-2.jpg"),
  "h2-data": text("DATA frame · stream 5 · 16 KB of photo-2.jpg"),
  // Step 7: HTTP/3 over QUIC
  "alt-svc": http("HTTP/2 200", 'alt-svc: h3=":443"'),
  "quic-initial": text("QUIC Initial packet (UDP) carrying the TLS 1.3 ClientHello"),
  "quic-handshake": text("QUIC Handshake: keys agreed in one round trip"),
  "h3-request": text("HTTP/3 HEADERS frame · :method GET · :path /images/photo-3.jpg"),
  "h3-data": text("HTTP/3 DATA frame · 16 KB of photo-3.jpg"),
  // Step 8: the front end's side
  "hero-first": text('HTTP/3 DATA frame · hero.jpg (<img fetchpriority="high">), sent first'),
  // Scenario: one lost packet
  "lost-packet": text("A packet carrying part of stream 7, lost on the Wi-Fi"),
  retransmit: text("The lost packet, sent again"),
  // Scenario: switching networks
  resend: get("/products/42", "(sent again: the old connection died with it in flight)"),
  migrate: text("QUIC packet from the new address · same connection ID"),
  "path-ok": text("QUIC PATH_RESPONSE: the new path works · the connection carries on"),
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  requestResponse: [
    "GET /products/42 HTTP/1.1",
    "Host: shop.example",
    "Accept: text/html",
    "",
    "HTTP/1.1 200 OK",
    "Content-Type: text/html; charset=utf-8",
    "Content-Length: 18432",
    "",
    "<!doctype html>…",
  ],
  statusCodes: [
    "GET  /api/products/42    → 200 OK",
    "POST /api/cart/items     → 201 Created   Location: /api/cart/items/9",
    "GET  /api/products/999   → 404 Not Found",
    "POST /api/cart/items ×20 → 429 Too Many Requests   Retry-After: 2",
  ],
  conditional: [
    "GET /api/products/42 HTTP/1.1",
    "Accept: application/json",
    'If-None-Match: "v7"',
    "",
    "HTTP/1.1 304 Not Modified",
    'ETag: "v7"',
  ],
  roundTrips: [
    "0 ms     SYN →                     ← SYN-ACK                50 ms",
    "50 ms    TLS ClientHello →         ← ServerHello…Finished   100 ms",
    "100 ms   GET /products/42 →        ← 200 OK                 150 ms",
    "150 ms   GET /app.css (same connection) → ← 200 OK           200 ms",
  ],
  http1: [
    "conn 1: index.html → app.css → hero.jpg (big, slow) ……… → (waiting)",
    "conn 2: app.js → vendor.js → photo-1.jpg",
    "conn 3: photo-2.jpg → photo-3.jpg → /api/products/42",
  ],
  http2: [
    "→ HEADERS stream 1 (GET /products/42)   → HEADERS stream 3 (GET /app.css) …",
    "← DATA stream 3   ← DATA stream 1   ← DATA stream 5   ← DATA stream 1 …",
  ],
  http3: [
    'HTTP/2 response:   alt-svc: h3=":443"',
    "next connection:   QUIC Initial (with TLS ClientHello) → ← Handshake → requests",
    "repeat visit:      0-RTT: GET /products/42 in the very first flight",
  ],
  frontEnd: [
    '<link rel="preconnect" href="https://images.cdn.example" />',
    '<img src="/hero.jpg" fetchpriority="high" alt="Product 42" />',
  ],
  h2Stall: [
    "stream 3 ✓ arrived · held     stream 7 ✗ lost",
    "stream 5 ✓ arrived · held     stream 9 ✓ arrived · held",
    "→ TCP hands nothing over until stream 7's packet is sent again",
  ],
  h3CarriesOn: [
    "stream 3 ✓ delivered   stream 5 ✓ delivered   stream 9 ✓ delivered",
    "stream 7 … waits for its own lost packet",
  ],
  tcpRestarts: [
    "Wi-Fi 192.0.2.10 → mobile 198.51.100.7: the TCP connection is gone",
    "SYN … SYN-ACK … ClientHello … ServerHello → GET /products/42 again",
  ],
  quicMigrates: [
    "packet from 198.51.100.7 · connection ID 4f8a… → same connection",
    "PATH_CHALLENGE → ← PATH_RESPONSE → streams carry on",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "request-response": { terms: ["request", "response", "header"], message: "page-200" },
  "methods-status": {
    terms: ["method", "status-code", "safe-method", "idempotent-method"],
    message: "too-many-429",
  },
  headers: { terms: ["etag", "conditional-request"], message: "conditional-get" },
  connecting: {
    terms: ["round-trip", "tcp-handshake", "tls-handshake", "persistent-connection"],
    message: "server-hello",
  },
  http1: {
    terms: ["head-of-line-blocking", "pipelining", "domain-sharding"],
    message: "hero-slow",
  },
  http2: { terms: ["multiplexing", "stream", "header-compression"], message: "h2-data" },
  http3: { terms: ["quic", "zero-rtt", "alt-svc", "connection-id"], message: "quic-handshake" },
  "front-end": { terms: ["preconnect", "fetchpriority"], message: "hero-first" },
  // Scenario: one lost packet
  "h2-stalls": { terms: ["head-of-line-blocking", "stream"], message: "lost-packet" },
  "h3-carries-on": { terms: ["quic", "stream"], message: "retransmit" },
  // Scenario: switching networks
  "tcp-restarts": { terms: ["tcp-handshake", "tls-handshake"], message: "resend" },
  "quic-migrates": { terms: ["connection-id", "quic"], message: "migrate" },
};
