import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Health Checks module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/health-checks.md (approved 2026-12-27).
 *
 * The shop and its values are illustrative. What's marked "tried out" was run with Node 22
 * (.playwright-mcp/hc-tryout). The Kubernetes example follows its documentation, and wasn't run.
 * Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const json = (status: string, body: string) =>
  http(`HTTP/1.1 ${status}`, "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the shop
  look: http("GET /products/raincoat HTTP/1.1", "Host: shop.example"),
  price: json("200 OK", '{ "item": "raincoat", "price": 25 }'),
  order: http("POST /orders HTTP/1.1", "Idempotency-Key: kai-1", "", '{ "item": "raincoat" }'),
  ordered: json("201 Created", '{ "item": "raincoat" }'),
  "error-page": http("HTTP/1.1 500 Internal Server Error"),
  "try-later": http("HTTP/1.1 503 Service Unavailable", "Retry-After: 30"),
  // The checks
  "are-you-okay": http("GET /health HTTP/1.1"),
  yes: http("HTTP/1.1 200 OK"),
  no: http("HTTP/1.1 503 Service Unavailable"),
  awake: http("GET /live HTTP/1.1"),
  "awake-yes": http("HTTP/1.1 200 OK"),
  ready: http("GET /ready HTTP/1.1"),
  "not-yet": http("HTTP/1.1 503 Service Unavailable"),
  "cant-read": http("HTTP/1.1 503 Service Unavailable"),
  typo: http("GET /products/raincot HTTP/1.1", "Host: shop.example"),
  "dont-know": http("HTTP/1.1 404 Not Found"),
  restart: text("Stop the program, and start it again"),
  // The shops and the database
  "save-order": sql("INSERT INTO orders (item)", "VALUES ('raincoat');"),
  saved: text("INSERT 0 1"),
  "db-there": sql("SELECT 1;"),
  "old-password": text("password authentication failed"),
};

export const exampleCode = {
  // <examples>
  areYouOkay: [
    "// in the shop",
    'if (req.url === "/health")',
    '  return res.end("ok");',
    "",
    "// at the front door, every second",
    "async function check(shop) {",
    "  const ok =",
    '    await ask(shop, "/health");',
    "  if (ok) shop.misses = 0;",
    "  else shop.misses++;",
    "",
    "  shop.open = shop.misses < 2;",
    "}",
  ],
  aNod: [
    '// weak: only says "I\'m here"',
    "const nod = () => 200;",
    "",
    "// better: does a small piece of work",
    "async function health() {",
    "  try {",
    '    const p = await readPrice("coat");',
    "    return p > 0 ? 200 : 503;",
    "  } catch {",
    "    return 503;",
    "  }",
    "}",
  ],
  awakeOrReady: [
    "startupProbe:  # up to 5 minutes",
    "  httpGet: { path: /live, port: 80 }",
    "  periodSeconds: 10",
    "  failureThreshold: 30",
    "",
    "livenessProbe:  # no? restart",
    "  httpGet: { path: /live, port: 80 }",
    "  periodSeconds: 10",
    "",
    "readinessProbe: # no? no customers",
    "  httpGet: { path: /ready, port: 80 }",
    "  periodSeconds: 5",
  ],
  oneSneeze: [
    "// seconds until a stop is noticed",
    "const longest = (every, n, wait) =>",
    "  every * n + wait;",
    "",
    "longest(1, 1, 0.5); // 1.5  strict",
    "longest(1, 3, 0.5); // 3.5  calm",
    "longest(10, 3, 1);  // 31   Kubernetes",
    "longest(30, 2, 5);  // 65   Amazon",
  ],
  busIsLate: [
    "// for the Caretaker: is it stuck?",
    "const live = () => 200;",
    "",
    "// for the Front door: only about me",
    "const ready = () =>",
    "  pricesRead ? 200 : 503;",
    "",
    "// for Mia: everything, and an alarm",
    "const report = async () => ({",
    "  prices: pricesRead,",
    '  ordersDb: await reach("orders-db"),',
    "});",
  ],
  everybodyIll: [
    "function whoGetsWork(shops) {",
    "  const well =",
    "    shops.filter((s) => s.ok);",
    "  if (well.length > 0) return well;",
    "",
    '  callMia("Are all of them ill?");',
    "  return shops; // better than nobody",
    "}",
  ],
  tooBusy: [
    "let inLine = 0;",
    "",
    "async function handle(req, res) {",
    '  if (req.url === "/live")',
    '    return res.end("ok"); // first',
    "",
    "  if (inLine >= 20) {",
    "    res.statusCode = 503;",
    '    return res.end("try again later");',
    "  }",
    "  inLine++;",
    "  try {",
    "    await sell(req, res);",
    "  } finally {",
    "    inLine--;",
    "  }",
    "}",
  ],
  realCustomers: [
    "// after each real request",
    "function watch(shop, worked) {",
    "  if (worked) shop.errors = 0;",
    "  else shop.errors++;",
    "",
    "  if (shop.errors < 3) return;",
    "  shop.open = false;",
    "  setTimeout(() => {",
    "    shop.errors = 0;",
    "    shop.open = true; // another try",
    "  }, 10_000);",
    "}",
  ],
  errorsAreQuick: [
    "const leastBusy = (shops) =>",
    "  shops.reduce((a, b) =>",
    "    b.open < a.open ? b : a);",
    "",
    "// 50 ms for an answer: 4 are open",
    "// 1 ms for an error: none is open",
    "leastBusy([",
    '  { name: "well", open: 4 },',
    '  { name: "broken", open: 0 },',
    "]).name; // broken",
  ],
  quickIsntWell: [
    "const usual = 50; // ms for an answer",
    "",
    "async function fail(res, started) {",
    "  const took = Date.now() - started;",
    "  await wait(usual - took);",
    "  res.statusCode = 500;",
    '  res.end("error");',
    "}",
  ],
  justSwitchedOff: [
    "10:00:00.0  Kai's order arrives",
    "10:00:00.1  switched off    (lost!)",
    "10:00:00.2  the next one    (lost!)",
    "10:00:01.0  the door asks: no answer",
    "            now it knows",
  ],
  closeTheDoor: [
    'process.on("SIGTERM", async () => {',
    "  ready = false;    // 1. say so",
    "  await wait(5000); // 2. door asks",
    "  server.close(() => // 3. finish",
    "    process.exit(0)); // 4. goodbye",
    "});",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "are-you-okay": {
    terms: ["health-check", "health-endpoint", "load-balancer"],
    message: "are-you-okay",
  },
  "a-nod": { terms: ["liveness", "local-health-check", "dependency"], message: "cant-read" },
  "awake-or-ready": { terms: ["liveness", "readiness", "startup-probe"], message: "not-yet" },
  "one-sneeze": {
    terms: ["interval", "timeout", "failure-threshold", "false-alarm"],
    message: "are-you-okay",
  },
  "bus-is-late": { terms: ["dependency", "deep-check", "cascading-failure"], message: "db-there" },
  "everybody-ill": { terms: ["fail-open", "fail-closed", "false-alarm"], message: "typo" },
  "too-busy": {
    terms: ["overload", "load-shedding", "cascading-failure"],
    message: "try-later",
  },
  "real-customers": {
    terms: ["active-health-check", "passive-health-check", "anomaly-detection"],
    message: "error-page",
  },
  // Scenario: the fastest shop
  "errors-are-quick": { terms: ["least-requests", "black-hole"], message: "error-page" },
  "quick-isnt-well": { terms: ["black-hole", "anomaly-detection"], message: "cant-read" },
  // Scenario: the polite goodbye
  "just-switched-off": { terms: ["deployment", "connection-draining"], message: "order" },
  "close-the-door": {
    terms: ["graceful-shutdown", "connection-draining", "readiness"],
    message: "not-yet",
  },
};
