import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Redundancy module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/redundancy.md (approved 2026-12-27).
 *
 * The shop and its values are illustrative. What's marked "tried out" or "simulated" was run with
 * Node 22 (.playwright-mcp/rd-tryout). The PostgreSQL examples follow its documentation, and
 * weren't run. Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const json = (status: string, body: string) =>
  http(`HTTP/1.1 ${status}`, "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the shop
  order: http("POST /orders HTTP/1.1", "Idempotency-Key: kai-1", "", '{ "item": "kettle" }'),
  ordered: json("201 Created", '{ "item": "kettle" }'),
  "error-page": http("HTTP/1.1 503 Service Unavailable"),
  "where-order": http("GET /orders/mine HTTP/1.1", "Host: shop.example"),
  "order-6": json("200 OK", '{ "id": 6, "item": "cup" }'),
  "order-7": json("200 OK", '{ "id": 7, "item": "kettle" }'),
  "not-found": http("HTTP/1.1 404 Not Found"),
  // The spare
  "please-start": text("Shop 3: start taking orders"),
  "read-prices": sql("SELECT item, price FROM prices;"),
  prices: text("300,000 rows"),
  // The shops and their databases
  "save-order": sql("INSERT INTO orders (item)", "VALUES ('kettle');"),
  saved: text("INSERT 0 1"),
  "read-order": sql("SELECT id, item FROM orders", "WHERE buyer = 'Kai';"),
  "no-rows": text("(0 rows)"),
  "in-charge": sql("SELECT pg_is_in_recovery();"),
  "i-am": text("pg_is_in_recovery", "-----------------", "f"),
  // The database and its copy
  "pass-on": text("log: new order, kettle"),
  "copy-has-it": text("log: written to disk"),
  "take-charge": sql("SELECT pg_promote();"),
  "delete-all": sql("DELETE FROM orders;"),
};

export const exampleCode = {
  // <examples>
  oneMore: [
    "const rush = 70;    // orders a second",
    "const oneShop = 50; // what one can do",
    "",
    "const n = Math.ceil(rush / oneShop);",
    "const shops = n + 1; // 2 + 1 = 3",
  ],
  playOrWait: [
    "               all work   one waits",
    "one stops      skip it    wake it up",
    "does it work?  we see it  we hope so",
    "the danger     no room    no practice",
    "good for       shops      databases",
  ],
  howReady: [
    "let prices;",
    "",
    "async function getPrices() {",
    "  prices ??= await readPrices();",
    "  return prices;",
    "}",
    "",
    "// half ready: the first buyer waits",
    "// ready: read them before opening",
    "await getPrices();",
    "server.listen(3000);",
  ],
  copyTheOrders: [
    "# the copy's settings (PostgreSQL)",
    "primary_conninfo = 'host=orders-db'",
    "",
    "# and an empty file in its folder:",
    '# standby.signal = "I follow"',
    "",
    "-- who are you?",
    "SELECT pg_is_in_recovery();",
    "-- true: the copy, still following",
  ],
  yesOrWait: [
    "-- wait until one of two copies has it",
    "ALTER SYSTEM",
    "  SET synchronous_standby_names",
    "  = 'ANY 1 (copy1, copy2)';",
    "SELECT pg_reload_conf();",
    "",
    "-- a chat message needn't wait for it",
    "BEGIN;",
    "SET LOCAL synchronous_commit = local;",
    "INSERT INTO chat VALUES ('Hello!');",
    "COMMIT;",
  ],
  changingOver: [
    'const both = ["orders-db", "copy"];',
    "",
    "async function save(order) {",
    "  for (const db of both) {",
    "    try {",
    "      // gives up after a second",
    "      return await write(db, order);",
    "    } catch {} // gone, or only a copy",
    "  }",
    '  throw new Error("try again later");',
    "}",
  ],
  notOneBus: [
    "const where = {",
    '  shops: ["north", "south", "east"],',
    '  orders: ["north", "south"],',
    '  frontDoor: ["north"],',
    "};",
    "",
    "for (const part in where) {",
    "  const places = new Set(where[part]);",
    "  if (places.size < 2)",
    '    console.log(part, "has no spare");',
    "}",
    "// frontDoor has no spare",
  ],
  letEveryonePlay: [
    "first Tuesday of the month, 10:00",
    "",
    "1  has the copy got everything?",
    "2  no new orders for a moment",
    "3  the copy takes charge",
    "4  the shops write there",
    "5  the other one follows",
    "",
    "found   the copy has an old password",
    "to do   change it in both, each time",
  ],
  theCopyToo: [
    'const db = new Map([[7, "kettle"]]);',
    "const copy = new Map(db);",
    "",
    "function run(change) {",
    "  change(db);",
    "  change(copy); // the same, at once",
    "}",
    "",
    "run((orders) => orders.clear());",
    "copy.size; // 0",
  ],
  yesterdaysNotebook: [
    "// last night",
    "const orders = new Map(backup);",
    "",
    "// and today, up to the mistake",
    "for (const c of changes) {",
    '  if (c.time >= "15:00") break;',
    "  orders.set(c.id, c.item);",
    "}",
  ],
  weeksBehind: [
    "day   orders   in the copy",
    " 1      1000          1000",
    " 2      1080          1000  (!)",
    " 3      1150          1000  (!)",
    "21      2600          1000  (!)",
    "",
    "the shop works, so nobody looks",
  ],
  howFarBehind: [
    "-- how many bytes behind?",
    "SELECT application_name,",
    "  pg_wal_lsn_diff(",
    "    pg_current_wal_lsn(),",
    "    replay_lsn",
    "  ) AS behind",
    "FROM pg_stat_replication;",
    "",
    "-- no row? Then nobody follows!",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "one-more": { terms: ["redundancy", "n-plus-1", "overprovisioning"], message: "order" },
  "play-or-wait": {
    terms: ["active-active", "active-passive", "standby", "load-balancer"],
    message: "please-start",
  },
  "how-ready": { terms: ["cold-standby", "warm-standby", "hot-standby"], message: "read-prices" },
  "copy-the-orders": {
    terms: ["stateless-service", "primary", "replica", "replication"],
    message: "pass-on",
  },
  "yes-or-wait": {
    terms: ["asynchronous-replication", "synchronous-replication"],
    message: "copy-has-it",
  },
  "changing-over": { terms: ["failover", "promotion"], message: "in-charge" },
  "not-one-bus": {
    terms: ["availability-zone", "correlated-failure", "single-point-of-failure"],
    message: "order",
  },
  "let-everyone-play": { terms: ["switchover", "standby"], message: "take-charge" },
  // Scenario: the copied mistake
  "the-copy-too": { terms: ["replication", "backup"], message: "delete-all" },
  "yesterdays-notebook": { terms: ["backup", "point-in-time-recovery"], message: "order-7" },
  // Scenario: the notebook that stopped
  "weeks-behind": {
    terms: ["replication-lag", "asynchronous-replication"],
    message: "not-found",
  },
  "how-far-behind": { terms: ["replication-lag", "replica"], message: "pass-on" },
};
