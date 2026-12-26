import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Fault Tolerance module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/fault-tolerance.md (approved 2026-12-26).
 *
 * The shop and its values are illustrative. What's marked "tried out" was run with Node 22
 * (.playwright-mcp/ft-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const json = (status: string, body: string) =>
  http(`HTTP/1.1 ${status}`, "Content-Type: application/json", "", body);

const step = (done: string) => sql("UPDATE orders", `SET done = '${done}'`, "WHERE id = 7;");

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai and the shop
  "two-kettles": http("GET /total?item=kettle&n=2 HTTP/1.1", "Host: shop.example"),
  "total-nan": http("HTTP/1.1 200 OK", "Content-Type: text/html", "", "<p>Total: NaN</p>"),
  "total-60": http("HTTP/1.1 200 OK", "Content-Type: text/html", "", "<p>Total: 60</p>"),
  order: http("POST /orders HTTP/1.1", "Idempotency-Key: order-7", "", '{ "item": "kettle" }'),
  ordered: json("201 Created", '{ "order": 7 }'),
  "ordered-no-stars": json("201 Created", '{ "order": 7, "stars": null }'),
  "error-page": http("HTTP/1.1 503 Service Unavailable"),
  "how-much": http("GET /price/kettle HTTP/1.1", "Host: shop.example"),
  "three-euros": json("200 OK", '{ "price": 3 }'),
  "thirty-euros": json("200 OK", '{ "price": 30 }'),
  "one-parcel": text("Your kettle is on its way."),
  "two-parcels": text("Your kettle is on its way.", "Your kettle is on its way."),
  // The shop and its services
  "get-stars": http("GET /stars/kettle HTTP/1.1", "Host: reviews.internal"),
  "save-order": sql("INSERT INTO orders (id, item)", "VALUES (7, 'kettle');"),
  saved: text("INSERT 0 1"),
  "save-paid": step("paid"),
  "save-packed": step("paid, packed"),
  "save-sent": step("paid, packed, sent"),
  "read-order": sql("SELECT done FROM orders", "WHERE id = 7;"),
  "already-paid": text("done", "----", "paid"),
  // The Lookout
  "are-you-there": http("GET /health HTTP/1.1", "Host: shop.internal"),
  "im-here": http("HTTP/1.1 200 OK"),
  "start-again": text('fork("shop.js")'),
  stop: text("shop1.kill()"),
  "take-over": text("order 7: your turn"),
  "turn-2": text("order 7: your turn", "turn: 2"),
  // Two captains
  "send-kettle": text("send(order 7)"),
  "send-1": text("send(order 7)", "turn: 1"),
  "send-2": text("send(order 7)", "turn: 2"),
  refused: text("Error: old turn"),
  // The poison order
  "order-4": text('{ "id": 4 }'),
  "next-orders": text('{ "id": 5, "item": { … } }'),
};

export const exampleCode = {
  // <examples>
  oneSmallHole: [
    "// the fault: a comma, not a point",
    'const text = "30,00";',
    "",
    "// the error: NaN, and no alarm",
    "const price = Number(text);",
    "",
    "// cut the chain before Kai sees it",
    "const safe = Number.isFinite(price)",
    "  ? price",
    '  : Number(text.replace(",", "."));',
  ],
  whichHole: [
    "if it stops…  then            how many",
    "Reviews       no stars        1, fine",
    "Shop          no shop         1 (!)",
    "Front door    no way in       1 (!)",
    "Orders DB     no orders       1 (!)",
    "Mia           nobody to call  1 (!)",
  ],
  twoOfEverything: [
    "a day without the shop, one in…",
    "",
    "one copy                      10,000",
    "two copies               100,000,000",
    "two copies, and one",
    "  database that fails",
    "  as often as a copy          10,000",
  ],
  wallsInside: [
    "let busy = 0; // calls to Reviews now",
    "",
    "async function getReviews() {",
    "  if (busy >= 3) return []; // full",
    "",
    "  busy++;",
    "  try {",
    "    return await askReviews();",
    "  } finally {",
    "    busy--;",
    "  }",
    "}",
  ],
  theLookout: [
    "function vote(answers) {",
    "  return answers.find((a) =>",
    "    answers.filter((b) => b === a)",
    "      .length > answers.length / 2);",
    "}",
    "",
    "vote([3, 30]);     // undefined",
    "vote([3, 30, 30]); // 30",
  ],
  startAgain: [
    "let delay = 10; // seconds",
    "",
    "function start() {",
    '  const shop = fork("shop.js");',
    "",
    '  shop.on("exit", () => {',
    "    if (delay >= 300) callMia();",
    "    setTimeout(start, delay * 1000);",
    "    delay = Math.min(delay * 2, 300);",
    "  });",
    "}",
  ],
  theLogbook: [
    "const steps = { pay, pack, send };",
    "",
    "async function work(order) {",
    "  for (const name in steps) {",
    "    if (order.done.includes(name))",
    "      continue;",
    "",
    "    await steps[name](order);",
    "    order.done.push(name);",
    "    await save(order); // the logbook",
    "  }",
    "}",
  ],
  lifeboatDrill: [
    "normal     99 of 100 orders work",
    "we expect  no change",
    "we do      stop Shop 1, for 5 minutes",
    "we stop    if it’s under 90 of 100",
    "",
    "result     70 of 100: stopped",
    "to do      try the other copy",
    "again      next Tuesday",
  ],
  onlySlow: [
    'if (await myTurn("order 7")) {',
    "  // Shop 1 freezes here, for 2 s.",
    "  // Its turn ends, and it doesn't",
    "  // know that.",
    "  await sendKettle();",
    "}",
  ],
  newestNumber: [
    "let newest = 0;",
    "",
    "function send(turn, order) {",
    "  if (turn < newest) {",
    '    throw new Error("old turn");',
    "  }",
    "  newest = turn;",
    "  parcels.push(order);",
    "}",
  ],
  everyCopy: [
    "while (true) {",
    "  const order = await queue.first();",
    "",
    "  // order 4 has no item: crash",
    "  pack(order.item.name);",
    "",
    "  await queue.remove(order);",
    "}",
  ],
  putAside: [
    "const order = await queue.first();",
    "order.tries++;",
    "await save(order); // before the work",
    "",
    "if (order.tries > 3) {",
    "  await putAside(order); // for Mia",
    "} else {",
    "  pack(order.item.name);",
    "  await queue.remove(order);",
    "}",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "one-small-hole": {
    terms: ["fault", "error", "failure", "fault-tolerance"],
    message: "total-nan",
  },
  "which-hole": { terms: ["single-point-of-failure", "load-balancer"], message: "error-page" },
  "two-of-everything": {
    terms: ["redundancy", "failover", "correlated-failure"],
    message: "save-order",
  },
  "walls-inside": { terms: ["bulkhead", "connection-pool"], message: "get-stars" },
  "the-lookout": {
    terms: ["failure-detection", "health-check", "majority-vote"],
    message: "are-you-there",
  },
  "start-again": {
    terms: ["supervisor", "crash-loop", "exponential-backoff"],
    message: "start-again",
  },
  "the-logbook": {
    terms: ["checkpoint", "stateless-service", "idempotency-key"],
    message: "save-paid",
  },
  "lifeboat-drill": {
    terms: ["chaos-engineering", "steady-state", "blast-radius"],
    message: "stop",
  },
  // Scenario: two captains
  "only-slow": { terms: ["split-brain", "lease"], message: "send-kettle" },
  "newest-number": { terms: ["fencing-token", "split-brain"], message: "send-1" },
  // Scenario: the poison order
  "every-copy": { terms: ["query-of-death", "crash-loop"], message: "order-4" },
  "put-aside": { terms: ["dead-letter-queue", "query-of-death"], message: "order-4" },
};
