import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Role-Based Access Control module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/role-based-access-control.md (approved 2026-12-09).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const COOKIE = "Cookie: session=5b1e…";
const JSON_TYPE = "Content-Type: application/json";

const get = (path: string) => http(`GET ${path} HTTP/1.1`, HOST, COOKIE);
const post = (path: string, ...body: string[]) =>
  http(`POST ${path} HTTP/1.1`, HOST, COOKIE, ...(body.length ? ["", ...body] : []));
const ok = (...body: string[]) => http("HTTP/1.1 200 OK", JSON_TYPE, "", ...body);
const created = (body: string) => http("HTTP/1.1 201 Created", JSON_TYPE, "", body);
const giveRole = (role: string) => post("/staff/kai/roles", `{ "role": "${role}" }`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Shared
  saved: http("HTTP/1.1 204 No Content"),
  yes: text("true"),
  no: text("false"),
  forbidden: http("HTTP/1.1 403 Forbidden"),
  "create-refund": post("/orders/2041/refunds", '{ "amount": 4500 }'),
  "refund-made": created('{ "refund": 2041, "status": "new" }'),
  "roles-of-kai": text("roles of kai?"),
  "kai-roles": text("helper"),
  "kai-roles-2": text("helper", "pricing"),
  "may-refund": text('can(kai, "refund:create")'),
  // Step 1: a key for every person
  "give-keys": post(
    "/staff/kai/keys",
    '{ "add": ["order:view",',
    '  "order:cancel", "order:edit"] }',
  ),
  "save-keys": text("kai: order:view", "     order:cancel", "     order:edit"),
  "keys-of-kai": text("keys of kai?"),
  "kai-keys": text("order:view", "order:cancel", "order:edit"),
  // Step 2: a ring for every job
  "give-helper": giveRole("helper"),
  "save-helper": text("kai: helper"),
  // Step 3: ask about the key, not the ring
  "give-pricing": giveRole("pricing"),
  "save-pricing": text("kai: helper, pricing"),
  "set-price": post("/lamps/7/price", '{ "price": 3900 }'),
  "may-price": text('can(kai, "price:change")'),
  "price-set": ok('{ "lamp": 7, "price": 3900 }'),
  // Step 4: rings inside rings
  "cancel-2041": post("/orders/2041/cancel"),
  "roles-of-mia": text("roles of mia?"),
  "mia-roles": text("manager"),
  "may-cancel": text('can(mia, "order:cancel")', "  manager inherits helper"),
  cancelled: ok('{ "id": 2041, "status": "cancelled" }'),
  // Step 5: show only what you may use
  "get-keys": get("/me/keys"),
  "keys-of-roles": text("keys of: helper, pricing"),
  "key-list": ok('["order:view", "order:cancel",', ' "refund:create", "price:change"]'),
  // Step 6: two people for one big thing
  "give-cashier": giveRole("cashier"),
  "may-both": text("helper + cashier together?"),
  "refused-together": http(
    "HTTP/1.1 409 Conflict",
    JSON_TYPE,
    "",
    '{ "error": "helper and cashier',
    '  can’t be held together" }',
  ),
  // Step 7: too many rings
  "kai-roles-5": text(
    "helper-colombo",
    "pricing-colombo",
    "helper-kandy",
    "pricing-kandy",
    "helper-galle",
  ),
  // Step 8: only your shop
  "refund-2041": post("/orders/2041/refunds", '{ "amount": 4500 }'),
  "refund-3017": post("/orders/3017/refunds", '{ "amount": 2900 }'),
  "kai-roles-shop": text("helper", "shop: colombo"),
  // Scenario: the forgotten back door
  "pay-2041": post("/refunds/2041/pay"),
  paid: ok('{ "refund": 2041, "status": "paid" }'),
  "may-pay": text('can(kai, "refund:pay")'),
  // Scenario: the old menu
  "move-kai": http("PUT /staff/kai/roles HTTP/1.1", HOST, COOKIE, "", '["warehouse"]'),
  "save-warehouse": text("kai: warehouse"),
  "kai-roles-warehouse": text("warehouse"),
  "key-list-warehouse": ok('["stock:count"]'),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  keyForEveryone: [
    "kai   order:view  order:cancel",
    "nila  order:view  order:cancel",
    "sam   order:view",
    "… 20 people, 20 lists",
  ],
  ringForEveryJob: [
    "const roles = {",
    '  helper: ["order:view",',
    '    "order:cancel", "refund:create"],',
    "};",
    'const users = { kai: ["helper"] };',
  ],
  askAboutTheKey: [
    "// breaks when roles change",
    'if (user.role === "manager") …',
    "",
    "// keeps working",
    'if (can(user, "price:change")) …',
  ],
  ringsInsideRings: [
    "manager: {",
    '  inherits: ["helper"],',
    '  keys: ["price:change",',
    '         "role:assign"],',
    "}",
  ],
  showOnly: [
    "const keys = await getKeys();",
    "",
    '{keys.has("price:change") && (',
    "  <ChangePriceButton />",
    ")}",
  ],
  twoPeople: [
    'const apart = [["helper", "cashier"]];',
    "",
    'assignRole(kai, "cashier");',
    "// Error: helper and cashier",
    "// can’t be held together",
  ],
  onlyYourShop: [
    'can(kai, "refund:create", o2041);',
    "// true",
    'can(kai, "refund:create", o3017);',
    "// false: Kandy",
  ],
  newDoorNoLock: [
    'route("POST /refunds/:id/pay", {',
    '  key: "refund:pay",',
    "}, payRefund);",
    "// no key: refused at start",
  ],
  boardOnTheWall: [
    "if (res.status === 403) {",
    "  await reloadKeys();",
    "  router.refresh();",
    "}",
  ],
} as const;

/** Roles before and after (step 7); the words are translated. */
export const tooMany = (words: { before: string; after: string; roles: string; shop: string }) => [
  `${words.before}  helper-colombo`,
  "        helper-kandy …",
  `        36 ${words.roles}`,
  "",
  `${words.after}   helper + ${words.shop}`,
  `        3 ${words.roles}`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "key-for-everyone": { terms: ["permission", "access-control-list"], message: "kai-keys" },
  "ring-for-every-job": { terms: ["role", "role-assignment"], message: "kai-roles" },
  "ask-about-the-key": { terms: ["permission-check"], message: "may-price" },
  "rings-inside-rings": {
    terms: ["role-hierarchy", "effective-permissions"],
    message: "may-cancel",
  },
  "show-only": { terms: ["permission-based-ui", "optimistic-check"], message: "key-list" },
  "two-people": { terms: ["separation-of-duties"], message: "refused-together" },
  "too-many-rings": { terms: ["role-explosion", "least-privilege"], message: "kai-roles-5" },
  "only-your-shop": { terms: ["object-level-check"], message: "refund-3017" },
  // Scenario: the forgotten back door
  "new-door-no-lock": { terms: ["function-level-authorization"], message: "pay-2041" },
  // Scenario: the old menu
  "board-on-the-wall": { terms: ["stale-permissions"], message: "key-list-warehouse" },
};
