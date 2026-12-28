import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Distributed Tracing module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/distributed-tracing.md (approved 2026-12-28).
 *
 * The shop and its values are illustrative. What's marked "tried out" was run with Node 22
 * (.playwright-mcp/dt-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the shop
  order: http(
    "POST /orders HTTP/1.1",
    "traceparent: 00-4bf9…-00f0…-01",
    "",
    '{ "flower": "rose", "count": 12 }',
  ),
  ordered: http("HTTP/1.1 201 Created", "", '{ "order": 48213 }'),
  "ask-stock": http("GET /stock/rose HTTP/1.1", "traceparent: 00-4bf9…-b7ad…-01"),
  "in-stock": http("HTTP/1.1 200 OK", "", '{ "flower": "rose", "left": 57 }'),
  "ask-payment": http("POST /payments HTTP/1.1", "traceparent: 00-4bf9…-c3e1…-01"),
  paid: http("HTTP/1.1 200 OK", "", '{ "paid": true }'),
  "no-answer": http("HTTP/1.1 503 Service Unavailable"),
  // Strips on their way to Mia's desk
  "strip-order": text('name: "take an order"', "length: 723 ms"),
  "strip-stock": text('name: "check the stock"', "length: 307 ms"),
  "strip-pay": text('name: "take the money"', "length: 410 ms"),
  "who-asked-order": text('name: "take an order"', 'parent: "click on Order"'),
  "who-asked-stock": text('name: "check the stock"', 'parent: "take an order"'),
  "who-asked-pay": text('name: "take the money"', 'parent: "take an order"'),
  "strip-red": text('name: "take the money"', "length: 58 ms", "status: error"),
  "strip-early": text('name: "check the stock"', "start: 4.8 s", "length: 307 ms"),
  "strip-leaf": text('name: "look at a leaf"', "length: 0.1 ms"),
  "strip-number": text('name: "order 48213"', "length: 307 ms"),
  "strip-tidy": text('name: "check the stock"', "length: 307 ms", "order: 48213"),
  "strip-rose": text('name: "check one rose"', "length: 14 ms"),
  "strip-roses": text('name: "check the stock"', "length: 19 ms", "roses: 40"),
  // Work for later
  slip: text("deliver order 48213", "traceparent: 00-4bf9…-d2a8…-01"),
  "three-slips": text(
    "order 48213, trace 4bf9…",
    "order 48214, trace c07e…",
    "order 48215, trace a911…",
  ),
  "strip-trip-alone": text('name: "deliver"', "orders: 3"),
  "strip-trip": text('name: "deliver"', "links: 4bf9…, c07e…, a911…"),
  // One rose, or all of them
  "one-rose": http("GET /stock/rose/1 HTTP/1.1"),
  "one-yes": http("HTTP/1.1 200 OK", "", '{ "left": true }'),
  "all-roses": http("POST /stock/check HTTP/1.1", "", '{ "flower": "rose", "count": 40 }'),
  "all-yes": http("HTTP/1.1 200 OK", "", '{ "left": 57, "enough": true }'),
};

export const exampleCode = {
  // <examples>
  onePerJob: [
    "const strip = {",
    '  name: "check the stock",',
    "  start: 120, // ms",
    "  end: 427,",
    '  details: { flower: "rose" },',
    "};",
    "",
    "strip.end - strip.start; // 307",
  ],
  whoAsked: [
    "const strips = [",
    '  { id: 1, by: null, name: "page" },',
    '  { id: 2, by: 1, name: "order" },',
    '  { id: 3, by: 2, name: "stock" },',
    '  { id: 4, by: 2, name: "payment" },',
    "];",
    "const askedBy = (id) => strips",
    "  .filter((s) => s.by === id)",
    "  .map((s) => s.name);",
    "",
    'askedBy(null); // ["page"], the root',
    'askedBy(2); // ["stock", "payment"]',
  ],
  onKaisPhone: [
    "const page = { ask: 862, draw: 81 };",
    "const orderService = 723;",
    "",
    "page.ask + page.draw; // 943",
    "// on the way, there and back:",
    "page.ask - orderService; // 139",
  ],
  whoseTime: [
    "const own = (strip, inside) => {",
    "  let at = strip.from, free = 0;",
    "  for (const s of inside) {",
    "    free += Math.max(0, s.from - at);",
    "    at = Math.max(at, s.to);",
    "  }",
    "  return free + strip.to - at;",
    "};",
    "const order = { from: 0, to: 723 };",
    "const stock = { from: 0, to: 307 };",
    "const pay = { from: 307, to: 722 };",
    "",
    "own(order, [stock, pay]); // 1",
    "own(order, [stock]); // 416, a gap",
  ],
  oneOrTogether: [
    "const stock = 300, payment = 400;",
    "",
    "stock + payment; // 700, in a row",
    "Math.max(stock, payment); // 400",
    "",
    "// the Stock service twice as fast:",
    "Math.max(stock / 2, payment); // 400",
    "// the Payment service instead:",
    "Math.max(stock, payment / 2); // 300",
  ],
  whatWentWrong: [
    "const tries = [",
    '  { ok: false, note: "bank silent" },',
    "  { ok: true },",
    "];",
    "const order = { ok: tries[1].ok };",
    "",
    "order.ok; // true",
    "tries.filter((t) => !t.ok).length;",
    "// 1, and worth a look",
  ],
  doneLater: [
    "const box = [",
    '  { order: 1, trace: "4bf9" },',
    '  { order: 2, trace: "c07e" },',
    '  { order: 3, trace: "a911" },',
    "];",
    "const trip = {",
    '  name: "deliver",',
    "  links: box.map((o) => o.trace),",
    "};",
    "",
    "trip.links.length; // 3",
    'trip.links.includes("4bf9"); // true',
  ],
  goodNames: [
    "const paths = [",
    '  "/orders/48213",',
    '  "/orders/48214",',
    '  "/orders/48215" ];',
    "const name = (path) =>",
    '  path.replace(/\\d+/g, "{id}");',
    "",
    "new Set(paths).size; // 3",
    "new Set(paths.map(name)).size; // 1",
    "name(paths[0]); // /orders/{id}",
  ],
  answeredBefore: [
    "const wrongBy = {",
    "  order: 0, stock: -200 }; // ms",
    "const now = 5000;",
    "const asked = now + wrongBy.order;",
    "const start = now + wrongBy.stock;",
    "const end = start + 307;",
    "",
    "start - asked; // -200, impossible",
    "end - start; // 307, still right",
  ],
  trustLengths: [
    "const order = { start: 5000,",
    "  ms: 311 };",
    "const stock = { start: 4800,",
    "  ms: 307 };",
    "",
    "// half the rest before it",
    "const rest = order.ms - stock.ms;",
    "const start = order.start + rest / 2;",
    "",
    "start; // 5002",
    "start + stock.ms",
    "  <= order.start + order.ms; // true",
  ],
  fortyQuestions: [
    "const strips = Array(40).fill(14);",
    "",
    "Math.max(...strips); // 14, harmless",
    "strips.reduce((a, b) => a + b);",
    "// 560, not harmless at all",
  ],
  oneQuestion: [
    "const names = [",
    '  "take the money",',
    '  ...Array(40).fill("rose there?"),',
    "];",
    "const count = {};",
    "names.forEach((n) => {",
    "  count[n] = (count[n] ?? 0) + 1;",
    "});",
    "",
    "const often = Object.keys(count)",
    "  .filter((n) => count[n] > 10);",
    'often; // ["rose there?"]',
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "one-per-job": { terms: ["span", "trace", "attribute"], message: "strip-stock" },
  "who-asked": {
    terms: ["parent-span", "root-span", "waterfall-diagram"],
    message: "who-asked-stock",
  },
  "on-kais-phone": {
    terms: ["root-span", "network-time", "real-user-monitoring"],
    message: "order",
  },
  "whose-time": { terms: ["self-time", "gap", "profiler"], message: "strip-order" },
  "one-or-together": {
    terms: ["critical-path", "parallel-requests", "bottleneck"],
    message: "ask-payment",
  },
  "what-went-wrong": { terms: ["span-status", "span-event", "retry"], message: "strip-red" },
  "done-later": { terms: ["span-link", "context-propagation", "batch"], message: "strip-trip" },
  "good-names": {
    terms: ["span-name", "attribute", "automatic-instrumentation", "sampling"],
    message: "strip-tidy",
  },
  // Scenario: two clocks
  "answered-before": { terms: ["clock-skew", "span"], message: "strip-early" },
  "trust-lengths": { terms: ["clock-skew", "ntp", "monotonic-clock"], message: "strip-early" },
  // Scenario: a staircase of small strips
  "forty-questions": { terms: ["n-plus-one", "span"], message: "one-rose" },
  "one-question": { terms: ["n-plus-one", "batching"], message: "all-roses" },
};
