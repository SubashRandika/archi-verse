import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Server-Sent Events module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/server-sent-events.md (approved 2026-11-30).
 */

const HOST = "Host: shop.example";
const ORDER = "7731";
const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const STREAM_URL = `GET /orders/${ORDER}/events HTTP/1.1`;
const statusData = (status: string) => `data: {"order":"${ORDER}","status":"${status}"}`;
/** One event on the stream, ending with its blank line. */
const statusEvent = (id: number, status: string): string[] => [
  `id: ${id}`,
  "event: status",
  statusData(status),
  "",
];
const courierPost = (status: string): MessageCode =>
  http(
    `POST /orders/${ORDER}/status HTTP/1.1`,
    HOST,
    "Content-Type: application/json",
    "",
    `{"status":"${status}"}`,
  );
const logged = (id: number, status: string): MessageCode =>
  text(`append to order:${ORDER} · id ${id} · {"status":"${status}"}`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: one request, an answer that never ends
  open: http(STREAM_URL, HOST, "Accept: text/event-stream"),
  opened: http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/event-stream",
    "Cache-Control: no-store",
    "",
    "retry: 5000",
    "",
  ),
  packed: text(...statusEvent(41, "packed")),
  // Step 2: events on the wire
  "post-shipped": courierPost("shipped"),
  "courier-ok": http("HTTP/1.1 200 OK"),
  "log-42": logged(42, "shipped"),
  shipped: text(...statusEvent(42, "shipped")),
  eta: text("event: eta", `data: {"order":"${ORDER}","eta":"14:30"}`, ""),
  // Step 3: reconnecting by itself
  "stream-ends": text("The response ends: Order updates is restarting for a deploy"),
  reconnect: http(STREAM_URL, HOST, "Accept: text/event-stream", "Last-Event-ID: 42"),
  reopened: http("HTTP/1.1 200 OK", "Content-Type: text/event-stream", ""),
  // Step 4: picking up where you left off
  "post-out": courierPost("out-for-delivery"),
  "log-43": logged(43, "out-for-delivery"),
  "read-log": text(`read order:${ORDER} after id 42`),
  "log-after-42": text(`id 43 · {"status":"out-for-delivery"}`),
  "replay-43": text(...statusEvent(43, "out-for-delivery")),
  // Step 5: keeping the line alive, and ending it
  ping: text(": ping", ""),
  "post-delivered": courierPost("delivered"),
  "log-44": logged(44, "delivered"),
  delivered: text(...statusEvent(44, "delivered")),
  // Step 6: through a proxy
  "shipped-unbuffered": text(
    "(the stream's 200 response carried X-Accel-Buffering: no)",
    "",
    ...statusEvent(42, "shipped"),
  ),
  // Step 7: many tabs, one site
  "tab-open": http(STREAM_URL, HOST, "Accept: text/event-stream"),
  "tab-waiting": text(
    `Tab 7: ${STREAM_URL}`,
    "waiting: all 6 HTTP/1.1 connections to shop.example are in use",
  ),
  http2: text(
    "HTTP/2: one connection to shop.example",
    "7 streams, one per tab (the server allows 100 at a time)",
  ),
  // Step 8: the front end's side
  ask: http(
    "POST /assistant/answers HTTP/1.1",
    HOST,
    "Content-Type: application/json",
    "Accept: text/event-stream",
    "",
    `{"order":"${ORDER}","question":"Where is my parcel?"}`,
  ),
  piece: text("event: delta", 'data: {"text":"Your parcel is "}', ""),
  "answer-done": text(
    "event: done",
    "data: {}",
    "",
    "(the response ends; fetch doesn't reconnect)",
  ),
  "eta-today": text("event: eta", `data: {"order":"${ORDER}","eta":"16:10"}`, ""),
  // Scenario: no event ids
  "reconnect-no-id": http(STREAM_URL, HOST, "Accept: text/event-stream"),
  // Scenario: a proxy buffers the stream
  "shipped-buffered": text("(held in the proxy's buffer)", "", ...statusEvent(42, "shipped")),
  "out-buffered": text("(held in the proxy's buffer)", "", ...statusEvent(43, "out-for-delivery")),
  "late-pair": text(
    ...statusEvent(42, "shipped"),
    ...statusEvent(43, "out-for-delivery"),
    "(both at once, long after they were sent)",
  ),
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  openStream: [
    `const source = new EventSource("/orders/${ORDER}/events");`,
    "source.onmessage = (event) => console.log(event.data);",
  ],
  eventFormat: [
    ...statusEvent(42, "shipped"),
    "event: eta",
    `data: {"order":"${ORDER}","eta":"14:30"}`,
    "",
    'source.addEventListener("status", (e) => setStatus(JSON.parse(e.data).status));',
    'source.addEventListener("eta", (e) => setEta(JSON.parse(e.data).eta));',
  ],
  reconnect: [
    "0 s   stream ends (deploy)         → error event, readyState CONNECTING",
    `5 s   GET /orders/${ORDER}/events      → 200 text/event-stream → open again`,
    "",
    "if instead → 503 Service Unavailable → readyState CLOSED, no more retries",
  ],
  resume: [
    `GET /orders/${ORDER}/events HTTP/1.1`,
    "Last-Event-ID: 42",
    "",
    ...statusEvent(43, "out-for-delivery"),
  ],
  heartbeat: [
    ": ping            ← every 15 s; ignored by EventSource",
    "",
    ...statusEvent(44, "delivered"),
    'source.addEventListener("status", (e) => {',
    '  if (JSON.parse(e.data).status === "delivered") source.close();',
    "});",
  ],
  nginx: [
    "location /orders/ {",
    "    proxy_pass http://order-updates;",
    "    proxy_buffering off;",
    "    proxy_read_timeout 60s;   # heartbeats every 15 s keep it alive",
    "}",
  ],
  tabs: [
    'HTTP/1.1:  tabs 1–6 hold streams, tab 7 → waiting (and so is fetch("/cart"))',
    'HTTP/2:    1 connection · 7 streams · fetch("/cart") goes straight through',
  ],
  frontEnd: [
    "useEffect(() => {",
    "  const source = new EventSource(`/orders/${id}/events`);",
    '  source.addEventListener("status", onStatus);',
    "  return () => source.close();",
    "}, [id]);",
    "",
    'const res = await fetch("/assistant/answers", { method: "POST", body, signal });',
    "for await (const chunk of res.body!.pipeThrough(new TextDecoderStream())) {",
    "  parseEvents(chunk).forEach(appendText); // split on blank lines, read data:",
    "}",
  ],
  missed: [
    `GET /orders/${ORDER}/events      ← no Last-Event-ID`,
    '→ only new events from now; "out-for-delivery" never arrives',
  ],
  late: [
    "14:02  event 42 (shipped)           → held in the proxy's buffer",
    "14:20  event 43 (out-for-delivery)  → held in the proxy's buffer",
    "14:41  buffer flushed               → both arrive at once",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "open-stream": {
    terms: ["server-sent-events", "event-source", "event-stream"],
    message: "opened",
  },
  "event-format": { terms: ["event", "named-event", "event-id"], message: "shipped" },
  reconnect: { terms: ["reconnection-time", "ready-state"], message: "reconnect" },
  resume: { terms: ["last-event-id", "resume", "snapshot"], message: "replay-43" },
  heartbeat: { terms: ["heartbeat", "idle-timeout", "comment-line"], message: "ping" },
  proxies: { terms: ["reverse-proxy", "buffering"], message: "shipped-unbuffered" },
  "many-tabs": {
    terms: ["connection-limit", "http2-multiplexing", "shared-worker"],
    message: "tab-waiting",
  },
  "front-end": {
    terms: ["fetch-streaming", "abort-controller", "with-credentials"],
    message: "ask",
  },
  // Scenario: no event ids
  "missed-update": { terms: ["last-event-id", "snapshot"], message: "reconnect-no-id" },
  // Scenario: a proxy buffers the stream
  "arrives-late": { terms: ["buffering", "reverse-proxy"], message: "late-pair" },
};
