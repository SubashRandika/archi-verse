import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Timeout Handling module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/timeout-handling.md (approved 2026-12-25).
 *
 * The orders and limits are illustrative. What's marked "tried out" was run in Node.js and
 * Chromium (.playwright-mcp/th-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const json = (body: string, line = "HTTP/1.1 200 OK") =>
  http(line, "Content-Type: application/json", "", body);

const TOO_SLOW = "HTTP/1.1 504 Gateway Timeout";

export const messages: Readonly<Record<string, MessageCode>> = {
  // From Kai's page
  buy: http("POST /orders HTTP/1.1", "Host: shop.example", "", '{"item":"kettle"}'),
  find: http("GET /orders?find=lamp HTTP/1.1", "Host: shop.example"),
  gone: text("(the connection closes)"),
  // From the Shop API to the others
  "ask-stock": http("GET /stock/kettle HTTP/1.1", "Host: stock.internal"),
  pay: http("POST /payments/42 HTTP/1.1", "Host: payments.example"),
  "ask-42": http("GET /payments/42 HTTP/1.1", "Host: payments.example"),
  "save-order": sql("INSERT INTO orders (id, state)", "VALUES (42, 'paying');"),
  search: sql("SELECT * FROM orders", "WHERE notes LIKE '%lamp%';"),
  cancel: text("cancel this query"),
  // Answers
  "ok-stock": json('{"left":7}'),
  "ok-saved": text("INSERT 0 1"),
  "ok-paid": json('{"state":"paid"}'),
  "ok-42": json('{"id":42,"state":"paid"}'),
  "ok-bought": json('{"order":42,"state":"paid"}'),
  "a-bit": text("(a bit of the answer)"),
  sorry: json('{"error":"Try again later"}', "HTTP/1.1 503 Service Unavailable"),
  "gateway-timeout": json('{"error":"Out of time"}', TOO_SLOW),
  "still-checking": json('{"order":42,"state":"checking"}', "HTTP/1.1 202 Accepted"),
  accepted: http("HTTP/1.1 202 Accepted", "Location: /orders/42"),
  "bad-gateway": http("HTTP/1.1 502 Bad Gateway"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  waitingForEver: [
    "// waits for ever",
    'await fetch("/stock/kettle");',
    "",
    "// waits for two seconds",
    'await fetch("/stock/kettle", {',
    "  signal: AbortSignal.timeout(2000),",
    "});",
  ],
  whichWait: [
    "# nginx, in front of the Shop API",
    "",
    "# to connect",
    "proxy_connect_timeout 1s;",
    "",
    "# between two reads,",
    "# not for the whole answer",
    "proxy_read_timeout 8s;",
  ],
  notTooShort: [
    "100,000 made-up answer times",
    "",
    "p50          120 ms",
    "average      160 ms",
    "p99          689 ms",
    "p99.9      1,200 ms  ← the limit",
    "",
    "limit at the average:",
    "  1 in 3 good answers lost",
  ],
  oneBudget: [
    "const end = Date.now() + 8000;",
    "",
    "const left = () =>",
    "  AbortSignal.timeout(",
    "    Math.max(0, end - Date.now()));",
    "",
    "await checkStock({ signal: left() });",
    "await saveOrder({ signal: left() });",
    "await pay({ signal: left() });",
  ],
  outsideLongest: [
    "✓  Kai’s page       10 s",
    "     Proxy           8 s",
    "       Shop API      6 s",
    "",
    "✗  Kai’s page        5 s",
    "     Shop API       10 s",
  ],
  reallyStop: [
    "-- SQL, for this connection only",
    "SET statement_timeout = '3s';",
    "SET lock_timeout = '1s';",
    "",
    "// Node.js: has the caller gone?",
    'res.on("close", () => {',
    "  if (!res.writableFinished) stop();",
    "});",
  ],
  tooLate: [
    "try {",
    "  await pay(id, { signal });",
    "} catch (e) {",
    '  if (e.name !== "TimeoutError")',
    "    throw e;",
    "",
    "  // not “failed”: find out",
    "  showChecking();",
    "  await askUntilKnown(id);",
    "}",
  ],
  whatKaiSees: [
    "POST /orders",
    "  202 Accepted",
    "  Location: /orders/42",
    "",
    "GET /orders/42",
    '  { "state": "paying" }',
    "",
    "GET /orders/42",
    '  { "state": "paid" }',
  ],
  nowAndThen: [
    "0.0 s  a request, and its answer",
    "5.0 s  Shop API: quiet. I’ll shut it",
    "5.0 s  Proxy: here’s another one!",
    "       → 502",
    "",
    "Shop API   5 s  (Node.js default)",
    "Proxy     60 s  (AWS default)",
  ],
  callerShuts: [
    "const server =",
    "  http.createServer(app);",
    "",
    "// longer than the Proxy’s 60 s",
    "server.keepAliveTimeout = 65_000;",
  ],
  everyAnswerLate: [
    "10 workers, 100 orders a second,",
    "limit 1 s, 2,000 orders",
    "",
    "               in time",
    "80 ms each       1,990",
    "125 ms each        267",
  ],
  skipLate: [
    "const age = Date.now() - order.at;",
    "",
    "if (age + usualTime > limit) {",
    "  skip(order); // nobody’s waiting",
    "} else {",
    "  await handle(order);",
    "}",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "waiting-for-ever": { terms: ["timeout"], message: "ask-stock" },
  "which-wait": { terms: ["connect-timeout", "idle-timeout"], message: "a-bit" },
  "not-too-short": { terms: ["percentile", "false-timeout"], message: "ok-stock" },
  "one-budget": { terms: ["deadline", "time-budget"], message: "gateway-timeout" },
  "outside-longest": { terms: ["gateway-timeout"], message: "gateway-timeout" },
  "really-stop": { terms: ["statement-timeout"], message: "search" },
  "too-late": { terms: ["unknown-outcome"], message: "ok-42" },
  "what-kai-sees": { terms: ["accepted"], message: "accepted" },
  // Scenario: the door that shut too soon
  "now-and-then": { terms: ["keep-alive", "bad-gateway"], message: "bad-gateway" },
  "caller-shuts": { terms: ["keep-alive"], message: "buy" },
  // Scenario: the day everything was a bit slow
  "every-answer-late": { terms: ["goodput"], message: "ok-bought" },
  "skip-late": { terms: ["load-shedding"], message: "buy" },
};
