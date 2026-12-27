import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Availability and Reliability module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/availability-and-reliability.md (approved 2026-12-27).
 *
 * The bakery and its values are illustrative. What's marked "tried out" was run with Node 22
 * (.playwright-mcp/ar-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const json = (status: string, body: string) =>
  http(`HTTP/1.1 ${status}`, "Content-Type: application/json", "", body);
const report = (line: string): MessageCode => ({ language: "text", lines: [line] });

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the bakery
  order: http("POST /orders HTTP/1.1", "Idempotency-Key: kai-1", "", '{ "item": "rye bread" }'),
  ordered: json("201 Created", '{ "item": "rye bread" }'),
  "rye-bread": json("201 Created", '{ "item": "rye bread" }'),
  "white-bread": json("201 Created", '{ "item": "white bread" }'),
  "order-cake": http(
    "POST /orders HTTP/1.1",
    "Idempotency-Key: kai-2",
    "",
    '{ "item": "birthday cake" }',
  ),
  cake: json("201 Created", '{ "item": "birthday cake" }'),
  "pay-later": json("201 Created", '{ "item": "rye bread", "paid": false }'),
  error: http("HTTP/1.1 500 Internal Server Error"),
  photo: http("GET /photos/cake.jpg HTTP/1.1", "Host: bakery.example"),
  "no-photo": http("HTTP/1.1 503 Service Unavailable"),
  // Behind the counter
  charge: http("POST /payments HTTP/1.1", "Idempotency-Key: kai-1", "", '{ "amount": 4 }'),
  paid: http("HTTP/1.1 201 Created"),
  "cant-charge": http("HTTP/1.1 503 Service Unavailable"),
  "save-order": sql("INSERT INTO orders (item)", "VALUES ('rye bread');"),
  saved: sql("INSERT 0 1"),
  // The Scoreboard
  "are-you-open": http("GET / HTTP/1.1"),
  "yes-open": http("HTTP/1.1 200 OK"),
  "went-well": report('{ "status": 201, "ms": 90 }'),
  "went-wrong": report('{ "status": 500, "ms": 20 }'),
  "too-slow": report('{ "status": 201, "ms": 4000 }'),
};

export const exampleCode = {
  // <examples>
  openButWrong: [
    "const orders = [",
    '  { status: 200, want: "rye",',
    '    got: "rye" },',
    '  { status: 200, want: "rye",',
    '    got: "white" },',
    "];",
    "",
    "const answered = orders.filter(",
    "  (o) => o.status === 200);",
    "const right = answered.filter(",
    "  (o) => o.got === o.want);",
    "",
    "answered.length; // 2",
    "right.length;    // 1",
  ],
  countingNines: [
    "const minutes = (goal, days = 30) =>",
    "  days * 24 * 60 * (1 - goal / 100);",
    "",
    "minutes(99).toFixed(1);     // 432.0",
    "minutes(99.9).toFixed(1);   // 43.2",
    "minutes(99.99).toFixed(1);  // 4.3",
    "minutes(99.999).toFixed(1); // 0.4",
  ],
  askCustomers: [
    "const valid = (o) => o.status !== 400;",
    "const good = (o) =>",
    "  o.status === 200 && o.ms <= 1000;",
    "",
    "function sli(orders) {",
    "  const all = orders.filter(valid);",
    "  const ok = all.filter(good);",
    "  return ok.length / all.length;",
    "}",
    "",
    "sli([",
    "  { status: 200, ms: 90 },   // good",
    "  { status: 200, ms: 120 },  // good",
    "  { status: 200, ms: 4000 }, // slow",
    "  { status: 500, ms: 20 },   // error",
    "  { status: 400, ms: 15 },   // skip",
    "]); // 0.5",
  ],
  goalAndContract: [
    "const goal = 99.9;    // SLO, for us",
    "const promise = 99.5; // SLA, contract",
    "",
    "function whatNow(sli) {",
    '  if (sli >= goal) return "all good";',
    "  if (sli >= promise)",
    '    return "repair it now";',
    '  return "repair, and pay back";',
    "}",
    "",
    "whatNow(99.95); // all good",
    "whatNow(99.7); // repair it now",
    "whatNow(99.1); // repair, and pay back",
  ],
  budgetForMistakes: [
    "const orders = 1_000_000; // 30 days",
    "const goal = 0.999;",
    "const allowed = 1 - goal;",
    "",
    "// the budget",
    "Math.round(orders * allowed); // 1000",
    "",
    "// 5% are failing now: hours left?",
    "const burn = 0.05 / allowed;",
    "burn.toFixed(0);              // 50",
    "(30 * 24 / burn).toFixed(1); // 14.4",
  ],
  rowOrSide: [
    "const row = (...parts) =>",
    "  parts.reduce((a, p) => a * p, 1);",
    "const side = (...parts) =>",
    "  1 - row(...parts.map((p) => 1 - p));",
    "",
    "row(0.99, 0.99, 0.99).toFixed(4);",
    "// 0.9703",
    "side(0.99, 0.99).toFixed(4);",
    "// 0.9999",
    "",
    "const pay = side(0.99, 0.99);",
    "row(0.99, 0.99, pay).toFixed(4);",
    "// 0.9800",
  ],
  breakOrMend: [
    "const up = (between, repair) =>",
    "  100 * between / (between + repair);",
    "",
    "const month = 30 * 24 * 60; // minutes",
    "",
    "up(month, 60).toFixed(2);     // 99.86",
    "up(month, 10).toFixed(2);     // 99.98",
    "up(2 * month, 60).toFixed(2); // 99.93",
    "// half as often, but just as long",
  ],
  priceOfANine: [
    "const worth = (sales, from, to) =>",
    "  Math.round(sales * (to - from));",
    "",
    "const sales = 1_000_000; // a year",
    "",
    "worth(sales, 0.99, 0.999);    // 9000",
    "worth(sales, 0.999, 0.9999);  // 900",
    "worth(sales, 0.9999, 0.99999); // 90",
    "// each nine costs more,",
    "// and brings in less",
  ],
  atNight: [
    "const day = 24 * 60; // minutes",
    "const clock = (down) =>",
    "  (100 * (1 - down / day)).toFixed(1);",
    "const byOrders = (all, lost) =>",
    "  (100 * (1 - lost / all)).toFixed(1);",
    "",
    "clock(20);        // 98.6",
    "byOrders(915, 2); // 99.8",
  ],
  inTheRush: [
    "at night     915 orders,  2 lost",
    "in the rush  917 orders, 67 lost",
    "",
    "by the clock  98.6%  and  98.6%",
    "by orders     99.8%  and  92.7%",
  ],
  allAtOnce: [
    "const aDay = 1_000_000 / 30;",
    "const failed =",
    "  Math.round(aDay * 0.05);",
    "",
    "const left = 1000 - failed;",
    "const mayRelease = (kind) =>",
    '  left > 0 || kind === "repair" ||',
    '  kind === "security";',
    "",
    "failed;                 // 1667",
    'mayRelease("new cake"); // false',
    'mayRelease("repair");   // true',
  ],
  smallTray: [
    "const perHour = 1_000_000 / 30 / 24;",
    "",
    "const lost = (share, hours) =>",
    "  Math.round(",
    "    perHour * hours * share * 0.05);",
    "",
    "lost(1, 24);  // 1667  all, a day",
    "lost(0.1, 1); // 7     a few, an hour",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "open-but-wrong": { terms: ["availability", "reliability"], message: "white-bread" },
  "counting-nines": { terms: ["nines", "downtime", "uptime"], message: "order" },
  "ask-customers": { terms: ["sli", "uptime-check"], message: "went-wrong" },
  "goal-and-contract": { terms: ["slo", "sla", "service-credit"], message: "went-wrong" },
  "budget-for-mistakes": { terms: ["error-budget", "burn-rate", "slo"], message: "order-cake" },
  "row-or-side": {
    terms: ["hard-dependency", "soft-dependency", "independent-failures"],
    message: "cant-charge",
  },
  "break-or-mend": { terms: ["mtbf", "mttr", "rollback"], message: "order" },
  "price-of-a-nine": { terms: ["nines", "diminishing-returns", "slo"], message: "no-photo" },
  // Scenario: same outage, different hour
  "at-night": { terms: ["request-based-sli", "time-based-sli"], message: "went-wrong" },
  "in-the-rush": { terms: ["request-based-sli", "peak-load"], message: "error" },
  // Scenario: the budget runs out
  "all-at-once": { terms: ["error-budget-policy", "release-freeze"], message: "went-wrong" },
  "small-tray": { terms: ["canary-release", "burn-rate", "rollback"], message: "went-wrong" },
};
