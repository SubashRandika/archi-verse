import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Offline-First Architecture module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/offline-first-architecture.md (approved 2026-12-11).
 *
 * The stock, change numbers and IDs are illustrative. What's marked "tried out" was run in
 * Chromium (.playwright-mcp/of-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const letter = (n: number, id: string, change: string) =>
  text(`outbox, letter ${n}`, `{ id: "${id}", ${change} }`);
const post = (id: string, body: string) =>
  http("POST /api/stock HTTP/1.1", "Host: shop.example", `Idempotency-Key: ${id}`, "", body);
const ok = (body: string) => http("HTTP/1.1 200 OK", "Content-Type: application/json", "", body);

const MUGS = "36b8f84d-df4e-4d49";
const PLATES = "9c02e7a1-51bd-4e08";
const SHELF = "e41f6b30-7a9c-4c55";
const FORKS = "57da1c88-03fe-4b12";
const KAI = "b7e0d219-66aa-4f3d";
const MIA = "0fa93c5e-2d17-4a86";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Straight to the server
  "save-now": http("POST /api/stock HTTP/1.1", "Host: shop.example", "", '{"item":"mugs","add":3}'),
  // In the local database
  "put-mugs": text('items.put(13, "mugs")'),
  "put-plates": text('items.put(8, "plates")'),
  saved: text("transaction: complete"),
  "read-stock": text("items.getAll()"),
  "stock-list": text("mugs: 13", "plates: 8"),
  "put-changes": text('items.put(13, "mugs")', 'items.delete("plates")', "lastSeen = 43"),
  persist: text("navigator.storage.persist()"),
  // Letters in the outbox
  "letter-mugs": letter(1, MUGS, 'item: "mugs", add: 3'),
  "letter-shelf": letter(2, SHELF, "shelf: 9, add: 1"),
  "letter-plates": letter(3, PLATES, 'item: "plates", add: 2'),
  "letter-forks": letter(4, FORKS, 'item: "forks", add: 5'),
  remove: text("outbox.delete(n)"),
  aside: text("needsHelp.add(letter)", "outbox.delete(n)"),
  // To the Shop server
  "post-mugs": post(MUGS, '{"item":"mugs","add":3}'),
  "post-shelf": post(SHELF, '{"shelf":9,"add":1}'),
  "post-plates": post(PLATES, '{"item":"plates","add":2}'),
  "post-forks": post(FORKS, '{"item":"forks","add":5}'),
  "total-12": post(KAI, '{"item":"mugs","total":12}'),
  "total-15": post(MIA, '{"item":"mugs","total":15}'),
  "add-2": post(KAI, '{"item":"mugs","add":2}'),
  "add-5": post(MIA, '{"item":"mugs","add":5}'),
  "delete-plates": http("DELETE /api/stock/plates HTTP/1.1", "Host: shop.example"),
  "get-changes": http("GET /api/changes?since=41 HTTP/1.1", "Host: shop.example"),
  // The Shop server's answers
  "ok-mugs": ok('{"mugs":13}'),
  "ok-again": ok('{"mugs":13}'),
  "ok-plates": ok('{"plates":8}'),
  "ok-forks": ok('{"forks":5}'),
  refused: http("HTTP/1.1 422 Unprocessable Content", "", '{"error":"no such shelf"}'),
  "ok-changes": ok('{"now":43,"changes":[…]}'),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  noSignal: [
    "async function save(change) {",
    "  showSpinner();",
    "  // no signal? then it’s gone",
    '  await fetch("/api/stock", {',
    '    method: "POST",',
    "    body: JSON.stringify(change),",
    "  });",
    "  hideSpinner();",
    "}",
  ],
  notebook: [
    'const db = await openDB("stock", 1, {',
    "  upgrade(db) {",
    '    db.createObjectStore("items");',
    '    db.createObjectStore("outbox", {',
    '      keyPath: "n",',
    "      autoIncrement: true,",
    "    });",
    "  },",
    "});",
    'await db.put("items", 13, "mugs");',
  ],
  theOutbox: [
    "const tx = db.transaction(",
    '  ["items", "outbox"], "readwrite");',
    "",
    'tx.objectStore("items")',
    '  .put(13, "mugs");',
    'tx.objectStore("outbox").add({',
    "  id: crypto.randomUUID(),",
    '  item: "mugs", add: 3,',
    "});",
    "",
    "await tx.done; // both, or neither",
  ],
  postGoes: [
    "async function sendAll() {",
    "  const all =",
    '    await db.getAll("outbox");',
    "  for (const c of all) {",
    "    await send(c); // failed? stop",
    '    await db.delete("outbox", c.n);',
    "  }",
    "}",
    "navigator.locks.request(",
    '  "sync", sendAll);',
  ],
  postedTwice: [
    "POST /api/stock HTTP/1.1",
    `Idempotency-Key: ${MUGS}`,
    "",
    '{ "item": "mugs", "add": 3 }',
    "",
    "1st time   mugs: 13",
    "2nd time   seen it, mugs: 13",
  ],
  whatMissed: [
    "GET /api/changes?since=41",
    "",
    "{",
    '  "now": 43,',
    '  "changes": [',
    '    { "id": "mugs", "count": 13 },',
    '    { "id": "plates", "gone": true }',
    "  ]",
    "}",
  ],
  twoPeople: [
    "both start at 10",
    "",
    "“now it’s 12”, “now it’s 15”  → 15 ✗",
    "“+2”, “+5”                    → 17 ✓",
  ],
  whatOffline: [
    "look at the stock  offline",
    "count              offline, sent later",
    "rename a shelf     offline, may clash",
    "pay for an order   online only",
  ],
  badLetter: [
    "1  +3 mugs         sent",
    "2  +1 on shelf 9   422, 422, 422…",
    "3  +2 plates       waiting",
    "4  +5 forks        waiting",
  ],
  putAside: [
    "const res = await send(c);",
    "",
    "if (res.ok) await remove(c);",
    "else if (tryLater(res)) break;",
    "else await putAside(c, res);",
    "",
    "// try later: 5xx, 401, 408 and 429",
  ],
  allGone: [
    " 9:00  Kai starts counting",
    "12:00  40 changes, none sent",
    "12:05  “Clear browsing data”",
    "12:06  the phone has nothing,",
    "       and neither has the shop",
  ],
  inTheTray: [
    "// after Kai’s first count",
    "await navigator.storage.persist();",
    "",
    "async function signOut() {",
    '  const n = await db.count("outbox");',
    "  if (n && !(await ask(n))) return;",
    "  await clearEverything();",
    "}",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "no-signal": { terms: ["online-first"], message: "save-now" },
  notebook: { terms: ["source-of-truth", "indexeddb"], message: "put-mugs" },
  "the-outbox": { terms: ["outbox", "transaction"], message: "letter-mugs" },
  "post-goes": { terms: ["sync", "background-sync"], message: "post-mugs" },
  "posted-twice": { terms: ["idempotency-key"], message: "post-mugs" },
  "what-missed": { terms: ["tombstone"], message: "ok-changes" },
  "two-people": { terms: ["conflict", "last-write-wins"], message: "add-2" },
  "what-offline": { terms: ["offline-first"], message: "stock-list" },
  // Scenario: the letter that blocks the post
  "bad-letter": { terms: ["outbox"], message: "refused" },
  "put-aside": { terms: ["dead-letter-queue"], message: "aside" },
  // Scenario: the morning that vanished
  "all-gone": { terms: ["best-effort-storage"], message: "letter-mugs" },
  "in-the-tray": { terms: ["persistent-storage"], message: "persist" },
};
