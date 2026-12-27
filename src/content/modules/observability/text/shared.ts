import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Observability module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/observability.md (approved 2026-12-27).
 *
 * The shop and its values are illustrative. What's marked "tried out" was run with Node 22
 * (.playwright-mcp/ob-tryout). The card number is a well-known test number. Example lines stay
 * under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const json = (status: string, body: string) =>
  http(`HTTP/1.1 ${status}`, "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the shop
  order: http("POST /orders HTTP/1.1", "", '{ "seat": "F12" }'),
  "order-voucher": http("POST /orders HTTP/1.1", "", '{ "seat": "F12", "voucher": "V7" }'),
  pay: http("POST /orders HTTP/1.1", "", '{ "seat": "F12",', '  "card": "4242 4242 4242 4242" }'),
  ticket: json("201 Created", '{ "ticket": 88, "seat": "F12" }'),
  failed: http("HTTP/1.1 500 Internal Server Error"),
  check: http("GET /vouchers/V7 HTTP/1.1"),
  valid: json("200 OK", '{ "voucher": "V7", "valid": true }'),
  // The number travels along (shortened)
  "traced-order": http("POST /orders HTTP/1.1", "traceparent: 00-4bf9…-00f0…-01"),
  "traced-check": http("GET /vouchers/V7 HTTP/1.1", "traceparent: 00-4bf9…-b7ad…-01"),
  "not-sampled": http("POST /orders HTTP/1.1", "traceparent: 00-4bf9…-00f0…-00"),
  // Prepared checks
  health: http("GET /health HTTP/1.1"),
  healthy: http("HTTP/1.1 200 OK", "", "ok"),
  // Clues
  metric: text("slow_orders_total  48"),
  errors: text("failed_orders  20%"),
  busy: text("cpu  92%", "waiting  0"),
  span: text("trace 4bf9…  parent 00f0…", "tickets  815 ms"),
  "other-trail": text("trace c07e…  parent: none", "vouchers  812 ms"),
  "whole-trail": text(
    "trace 4bf9…",
    "door        830 ms",
    "  tickets   825 ms",
    "    vouchers  812 ms",
  ),
  log: text("09:14:07  tickets", "loading an old plan, 815 ms"),
  "mixed-lines": text("start", "start", "done", "start", "…"),
  "six-lines": text("4bf9  door      start", "4bf9  tickets   start", "4bf9  vouchers  start", "…"),
  vague: text("something was slow"),
  details: text("trace=4bf9 app=2.3 cinema=14", "voucher=true ms=812"),
  "disk-full": text("09:52:31  tickets  trace=9e01", "ENOSPC: no space left on device"),
  "two-heaps": text("slow   48", "good   1,952"),
  // What doesn't belong in there
  secret: text("order: seat=F12", "card=4242 4242 4242 4242"),
  slipped: text("app=2.3 cinema=14", "password=…"),
  clean: text("app=2.3 cinema=14", "password=[removed]"),
  // The collector
  receipt: http("HTTP/1.1 200 OK"),
  batch: text("50 clues in one go"),
};

export const exampleCode = {
  // <examples>
  allGreen: [
    "const ms = [20, 20, 20, 20, 20,",
    "  20, 20, 20, 20, 830];",
    "let sum = ms.reduce((a, b) => a + b);",
    "",
    "sum / ms.length; // 101  the average",
    "ms.toSorted((a, b) => a - b)[5]; // 20",
    "Math.max(...ms); // 830  Kai's order",
  ],
  threeClues: [
    "metric  slow_orders_total  48",
    "",
    "trace   door     830 ms",
    "          tickets  825 ms",
    "",
    "log     09:14:07  tickets",
    '        "loading an old plan"',
    "        took 815 ms",
  ],
  oneNumber: [
    "const header = [",
    '  "00", // version',
    '  "4bf92f3577b34da6a3ce929d0e0e4736",',
    '  "00f067aa0ba902b7",',
    '  "01", // flags',
    '].join("-");',
    "",
    "const [, trace, parent, flags] =",
    '  header.split("-");',
    "",
    "trace.length;  // 32",
    "parent.length; // 16",
    "flags;         // 01, probably kept",
  ],
  whatMatters: [
    "const line = {",
    '  time: "09:14:07", part: "vouchers",',
    '  trace: "4bf9", ms: 812, ok: true,',
    '  app: "2.3", cinema: 14, card: true,',
    "};",
    "const other = { ...line,",
    '  trace: "77aa", ms: 12 };',
    "",
    "[line, other]",
    "  .filter((l) => l.ms > 500)",
    '  .map((l) => l.trace); // ["4bf9"]',
  ],
  notInThere: [
    'const allowed = ["cinema", "app"];',
    "const clean = (order) =>",
    "  Object.fromEntries(",
    "    Object.entries(order).filter(",
    "      ([k]) => allowed.includes(k)));",
    "",
    "const kept = clean({",
    '  cinema: 14, app: "2.3",',
    '  card: "4242 4242 4242 4242" });',
    "",
    'Object.keys(kept); // ["cinema","app"]',
  ],
  collectIt: [
    "const box = [];",
    "let lost = 0;",
    "const clue = (text) => {",
    "  if (box.length < 3) box.push(text);",
    "  else lost++; // never wait",
    "};",
    "",
    "[1, 2, 3, 4, 5].forEach(clue);",
    "box.length; // 3",
    "lost;       // 2",
  ],
  alarmToCause: [
    "const wakeUp = (now) =>",
    "  now.failed > 0.01 ||",
    "  now.slow > 0.05;",
    "",
    "// very busy, but nobody's waiting",
    "wakeUp({ failed: 0, slow: 0.01,",
    "  cpu: 0.92 }); // false",
    "",
    "// not busy at all, but broken",
    "wakeUp({ failed: 0.2, slow: 0,",
    "  cpu: 0.03 }); // true",
  ],
  goodAndBad: [
    "const orders = [",
    "  { app: 2, voucher: 1, slow: 1 },",
    "  { app: 3, voucher: 1, slow: 1 },",
    "  { app: 2, voucher: 0, slow: 0 },",
    "  { app: 3, voucher: 0, slow: 0 },",
    "];",
    "const slow = (key, value) => {",
    "  const some = orders.filter(",
    "    (o) => o[key] === value);",
    "  return some.filter((o) => o.slow)",
    "    .length / some.length;",
    "};",
    "",
    'slow("app", 2);     // 0.5',
    'slow("app", 3);     // 0.5',
    'slow("voucher", 1); // 1',
    'slow("voucher", 0); // 0',
  ],
  notPassedOn: [
    "trail 4bf9  door      830 ms",
    "              tickets   825 ms",
    "                ?  812 ms missing",
    "",
    "trail c07e  vouchers  812 ms",
    "            called by: nobody",
  ],
  passItOn: [
    "// shortened numbers",
    "const next = (header, mySpan) => {",
    "  const [v, trace, , flags] =",
    '    header.split("-");',
    "  return [v, trace, mySpan, flags]",
    '    .join("-");',
    "};",
    "",
    'next("00-4bf9-00f0-01", "b7ad");',
    "// 00-4bf9-b7ad-01",
  ],
  chosenAtStart: [
    "// chance that no slow one is kept",
    "const none = (keep, slow) =>",
    "  (1 - keep) ** slow;",
    "",
    "none(0.01, 10).toFixed(2);  // 0.90",
    "none(0.1, 10).toFixed(2);   // 0.35",
    "none(0.01, 500).toFixed(2); // 0.01",
  ],
  chosenAtEnd: [
    "const keep = (trip, dice) =>",
    "  trip.failed || trip.ms > 500 ||",
    "  dice < 0.01;",
    "",
    "keep({ ms: 830 }, 0.7);  // true",
    "keep({ ms: 20 }, 0.7);   // false",
    "keep({ ms: 20 }, 0.003); // true",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "all-green": { terms: ["observability", "monitoring", "instrumentation"], message: "healthy" },
  "three-clues": { terms: ["metric", "log", "trace", "span", "telemetry"], message: "log" },
  "one-number": { terms: ["trace-id", "trace-context", "span"], message: "traced-order" },
  "what-matters": { terms: ["structured-log", "attribute", "cardinality"], message: "details" },
  "not-in-there": { terms: ["redaction", "allow-list", "log-injection"], message: "secret" },
  "collect-it": { terms: ["collector", "opentelemetry", "buffer"], message: "batch" },
  "alarm-to-cause": { terms: ["symptom", "golden-signals", "alert"], message: "disk-full" },
  "good-and-bad": { terms: ["correlation", "unknown-unknowns", "attribute"], message: "two-heaps" },
  // Scenario: the trail breaks off
  "not-passed-on": { terms: ["context-propagation", "trace-context"], message: "other-trail" },
  "pass-it-on": {
    terms: ["context-propagation", "automatic-instrumentation"],
    message: "whole-trail",
  },
  // Scenario: one in a hundred
  "chosen-at-start": { terms: ["sampling", "head-sampling"], message: "not-sampled" },
  "chosen-at-end": { terms: ["tail-sampling", "sampling"], message: "whole-trail" },
};
