import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Disaster Recovery module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/disaster-recovery.md (approved 2026-12-27).
 *
 * The shop and its values are illustrative. What's marked "tried out" was run with Node 22 and
 * its built-in SQLite (.playwright-mcp/dr-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const json = (status: string, body: string) =>
  http(`HTTP/1.1 ${status}`, "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the shop
  order: http("POST /orders HTTP/1.1", "Idempotency-Key: kai-1", "", '{ "item": "lamp" }'),
  ordered: json("201 Created", '{ "order": 301, "item": "lamp" }'),
  "where-is-it": http("GET /orders/301 HTTP/1.1", "Host: shop.example"),
  "on-its-way": json("200 OK", '{ "item": "lamp", "state": "sent" }'),
  unknown: http("HTTP/1.1 404 Not Found"),
  "not-found": text("connect ETIMEDOUT"),
  "show-lamp": http("GET /products/lamp HTTP/1.1", "Host: shop.example"),
  "lamp-4": json("200 OK", '{ "item": "lamp", "price": 4 }'),
  "lamp-40": json("200 OK", '{ "item": "lamp", "price": 40 }'),
  // The orders and their copies
  "save-order": sql("INSERT INTO orders (item)", "VALUES ('lamp');"),
  saved: sql("INSERT 0 1"),
  copy: sql("VACUUM INTO 'orders-copy.db';"),
  restore: text("orders-copy.db", "9,214 orders, newest: 5 min old"),
  "carry-home": text("B301 lamp", "B302 clock", "B303 chair"),
  "old-prices": sql("UPDATE products SET price = 40", "WHERE item = 'lamp';"),
  // The locked files
  "locked-files": text("orders.db", "file is not a database"),
  "delete-copies": http("DELETE /copies HTTP/1.1"),
  refused: http("HTTP/1.1 403 Forbidden", "", "locked for 30 days"),
};

export const exampleCode = {
  // <examples>
  wholeCastle: [
    "const parts = [",
    '  { what: "program", again: true },',
    '  { what: "machine", again: true },',
    '  { what: "orders", again: false },',
    "];",
    "",
    "// what can't be made again?",
    "parts.filter((p) => !p.again)",
    '  .map((p) => p.what); // ["orders"]',
  ],
  howMuchLost: [
    "// the most you can lose, in minutes",
    "const worst = (every, takes) =>",
    "  every + takes;",
    "",
    "worst(24 * 60, 30); // 1470",
    "worst(60, 10);      // 70",
    "worst(5, 1);        // 6",
    "// so 5 minutes at most needs",
    "// a copy every 4 minutes",
    "worst(4, 1);        // 5",
  ],
  howLong: [
    "const hours = (tb, gbit) =>",
    "  tb * 8000 / gbit / 3600;",
    "",
    "hours(2, 1).toFixed(1);  // 4.4",
    "hours(2, 10).toFixed(1); // 0.4",
    "",
    "// decide, fetch, build, check",
    "const total = (fetch) =>",
    "  0.5 + fetch + 1 + 0.5;",
    "",
    "total(hours(2, 1)).toFixed(1);  // 6.4",
    "total(hours(2, 10)).toFixed(1); // 2.4",
  ],
  somewhereElse: [
    "const copies = [ // original included",
    '  { on: "disk", at: "main site" },',
    '  { on: "tape", at: "main site" },',
    '  { on: "cloud", at: "far away" },',
    "];",
    "const kinds = (key) => new Set(",
    "  copies.map((c) => c[key])).size;",
    "",
    "copies.length >= 3; // true",
    'kinds("on") >= 2;   // true',
    'kinds("at") >= 2;   // true',
  ],
  tryRebuild: [
    "function look(copy) {",
    '  if (!copy.opens) return "broken";',
    "  if (copy.orders < 1000)",
    '    return "too few";',
    "  if (copy.age > 60) // minutes",
    '    return "too old";',
    '  return "good";',
    "}",
    "const ok = {",
    "  opens: true, orders: 9214, age: 5 };",
    "",
    "look(ok);                   // good",
    "look({ ...ok, orders: 0 }); // too few",
    "look({ ...ok, age: 900 });  // too old",
  ],
  fourWays: [
    "// name, minutes, price per month",
    "// made-up numbers, cheapest first",
    "const ways = [",
    '  ["backup and restore", 240, 50],',
    '  ["pilot light", 30, 300],',
    '  ["warm standby", 5, 900],',
    '  ["active/active", 0, 2000],',
    "];",
    "const cheapest = (rto) =>",
    "  ways.find((w) => w[1] <= rto)[0];",
    "",
    "cheapest(480); // backup and restore",
    "cheapest(60);  // pilot light",
    "cheapest(10);  // warm standby",
  ],
  planAndPractice: [
    "const needs = {",
    '  shop: ["data", "login"],',
    '  login: ["network"],',
    '  data: ["network"],',
    "  network: [],",
    "};",
    "const order = [];",
    "function start(part) {",
    "  needs[part].forEach(start);",
    "  if (!order.includes(part))",
    "    order.push(part);",
    "}",
    'const all = start("shop");',
    "",
    'order.join(", ");',
    "// network, data, login, shop",
  ],
  wayHome: [
    "// order 2 never reached site B",
    'const a = { 1: "lamp", 2: "chair" };',
    'const b = { 1: "lamp", 2: "clock" };',
    "Object.values({ ...a, ...b })",
    '  .join(", "); // lamp, clock',
    "",
    "// with a letter for each site",
    'const A = { a1: "lamp", a2: "chair" };',
    'const B = { a1: "lamp", b1: "clock" };',
    "Object.values({ ...A, ...B })",
    '  .join(", "); // lamp, chair, clock',
  ],
  everyCopy: [
    'const shopMay = ["add", "delete"];',
    'const copies = ["Mon", "Tue", "Wed"];',
    "",
    "// a stranger has the shop's password",
    "const left = (may) =>",
    '  may.includes("delete")',
    "    ? [] : copies;",
    "",
    "left(shopMay).length; // 0",
    'left(["add"]).length; // 3',
  ],
  lockedCopy: [
    "const today = 100;",
    "const keep = 30; // days",
    "const remove = (made) =>",
    "  today - made < keep",
    '    ? "refused" : "removed";',
    "",
    "remove(99); // refused",
    "remove(80); // refused",
    "remove(60); // removed",
  ],
  everyNewCopy: [
    "const wrongFor = 21; // days",
    "const good = (ages) =>",
    "  ages.filter((a) => a > wrongFor);",
    "",
    "const daily = [1, 2, 3, 4, 5, 6, 7];",
    "good(daily).length; // 0",
    "",
    "const thin = [1, 2, 3, 7, 14, 28];",
    "good(thin); // [28]",
  ],
  onlyBroken: [
    "const old = { lamp: 40, cup: 8 };",
    "const now = { lamp: 4, rug: 90 };",
    "",
    "// the old price, if there was one",
    "const price = (what) =>",
    "  old[what] ?? now[what];",
    "",
    'price("lamp"); // 40',
    'price("rug");  // 90',
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "whole-castle": { terms: ["disaster", "disaster-recovery", "backup"], message: "not-found" },
  "how-much-lost": { terms: ["rpo", "backup"], message: "copy" },
  "how-long": { terms: ["rto", "restore"], message: "restore" },
  "somewhere-else": {
    terms: ["3-2-1-rule", "offsite-backup", "encryption-at-rest"],
    message: "copy",
  },
  "try-rebuild": { terms: ["restore-test", "restore", "integrity-check"], message: "restore" },
  "four-ways": {
    terms: ["backup-and-restore", "pilot-light", "warm-standby", "multi-site"],
    message: "order",
  },
  "plan-and-practice": { terms: ["runbook", "failover", "dr-drill"], message: "not-found" },
  "way-home": { terms: ["failback", "failover", "split-brain"], message: "carry-home" },
  // Scenario: the locked files
  "every-copy": { terms: ["ransomware", "containment"], message: "delete-copies" },
  "locked-copy": { terms: ["immutable-backup", "offline-backup"], message: "refused" },
  // Scenario: the mistake nobody noticed
  "every-new-copy": { terms: ["retention", "data-corruption"], message: "lamp-4" },
  "only-broken": { terms: ["soft-delete", "data-validation"], message: "old-prices" },
};
