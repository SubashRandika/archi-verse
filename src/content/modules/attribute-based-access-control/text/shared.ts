import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Attribute-Based Access Control module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/attribute-based-access-control.md (approved 2026-12-09).
 *
 * The values are illustrative. The policies were tried out with Cedar 4.15
 * (.playwright-mcp/abac-verify.mjs). Example lines stay under about 36 characters, so they fit
 * the panel.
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
const refund = (id: string) => post(`/orders/${id}/refunds`);

/** The question the API puts to the engine (Cedar's four parts). */
const may = (id: string, hour = 10) =>
  text(
    'principal: User::"kai"',
    'action: Action::"refund"',
    `resource: Order::"${id}"`,
    `context: { hour: ${hour} }`,
  );

/** An order's properties, from the Orders DB. */
const orderLabels = (shop: string, amount: number, state = "paid") =>
  text(`shop: "${shop}"`, `amount: ${amount}`, `status: "${state}"`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Shared
  forbidden: http("HTTP/1.1 403 Forbidden"),
  "refund-made": created('{ "refund": 2041, "status": "new" }'),
  "labels-of-kai": text("properties of kai?"),
  "kai-labels": text('job: "helper"', 'shop: "Colombo"', "limit: 10000"),
  "labels-of-order": text("properties of the order?"),
  "rules-for-refund": text('rules for Action::"refund"?'),
  "refund-rules": text("helpers-own-shop", "managers-own-shop", "never-twice"),
  "allow-why": text("allow", "  by helpers-own-shop"),
  deny: text("deny"),
  // Orders
  "refund-2041": refund("2041"),
  "refund-3017": refund("3017"),
  "refund-2058": refund("2058"),
  "refund-2077": refund("2077"),
  "may-2041": may("2041"),
  "may-3017": may("3017"),
  "may-2058": may("2058"),
  "may-2077": may("2077"),
  "may-2041-late": may("2041", 20),
  "order-2041": orderLabels("Colombo", 4500),
  "order-3017": orderLabels("Kandy", 3200),
  "order-2058": orderLabels("Colombo", 25000),
  "order-2077": orderLabels("Colombo", 1800, "refunded"),
  // Step 7: refuse unless a rule says yes
  "deny-forbid": text("deny", "  by never-twice"),
  "set-price": post("/lamps/7/price", '{ "price": 3900 }'),
  "may-price": text(
    'principal: User::"kai"',
    'action: Action::"changePrice"',
    'resource: Lamp::"7"',
  ),
  "rules-for-price": text('rules for Action::"changePrice"?'),
  "no-rules": text("(none)"),
  "deny-none": text("deny", "  no rule matched"),
  // Step 8: the front end asks per row
  "list-orders": get("/orders"),
  "batch-4": text('refund? Order::"2041", "3017",', '        "2058", "2077"'),
  "labels-of-orders": text("properties of 4 orders?"),
  "orders-4": text(
    "2041  Colombo   4500  paid",
    "3017  Kandy     3200  paid",
    "2058  Colombo  25000  paid",
    "2077  Colombo   1800  refunded",
  ),
  "batch-answer": text("2041  allow", "3017  deny", "2058  deny", "2077  deny"),
  "orders-with-actions": ok(
    '[{ "id": 2041,',
    '   "actions": ["refund"] },',
    ' { "id": 3017, "actions": [] },',
    ' { "id": 2058, "actions": [] },',
    ' { "id": 2077, "actions": [] }]',
  ),
  // Scenario: the label from the browser
  "refund-3017-shop": post("/orders/3017/refunds", '{ "shop": "Colombo" }'),
  "may-3017-colombo": text(
    'principal: User::"kai"',
    'action: Action::"refund"',
    'resource: { shop: "Colombo" }',
    "  // from the request body",
  ),
  "refund-made-3017": created('{ "refund": 3017, "status": "new" }'),
  // Scenario: the old badge
  "may-token": text(
    'principal: { shop: "Colombo" }',
    "  // from this morning’s token",
    'action: Action::"refund"',
    'resource: Order::"2041"',
  ),
  "kai-labels-kandy": text('job: "helper"', 'shop: "Kandy"', "limit: 10000"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  ringsToLabels: [
    "kai   job=helper",
    "      shop=Colombo",
    "2041  shop=Colombo",
    "      amount=4500",
    "",
    "rule  job is helper, and",
    "      the shops match",
  ],
  fourLabels: [
    "principal  kai",
    "action     refund",
    "resource   order 2041",
    "context    hour = 10",
  ],
  oneRule: [
    "permit (",
    "  principal,",
    '  action == Action::"refund",',
    "  resource",
    ") when {",
    '  principal.job == "helper" &&',
    "  principal.shop == resource.shop",
    "};",
  ],
  askDecideEnforce: [
    "isAuthorized({",
    "  principal: kai,",
    '  action: "refund",',
    "  resource: order2041,",
    "})",
    "// allow",
  ],
  whereLabelsComeFrom: [
    "const order = await db.order(id);",
    "// the shop comes from the database,",
    "// not from the request",
    "isAuthorized({ …, resource: order });",
  ],
  limitsAndClock: [
    "when {",
    '  principal.job == "helper" &&',
    "  principal.shop == resource.shop &&",
    "  resource.amount <=",
    "    principal.limit &&",
    "  context.hour >= 9 &&",
    "  context.hour < 18",
    "};",
  ],
  refuseUnlessYes: [
    "forbid (",
    "  principal,",
    '  action == Action::"refund",',
    "  resource",
    ") when {",
    '  resource.status == "refunded"',
    "};",
  ],
  perRow: ["{", '  "id": 2041,', '  "total": 4500,', '  "actions": ["refund"]', "}"],
  shopInRequest: [
    "// wrong: from the request",
    "resource: { shop: body.shop }",
    "// right: from the database",
    "resource: await db.order(id)",
  ],
  movedNotOnPaper: [
    "// token: shop Colombo (09:00)",
    "// Users DB: Kandy (11:00)",
    "const user = await db.user(sub);",
    "isAuthorized({ principal: user, … });",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "rings-to-labels": { terms: ["attribute", "abac"], message: "kai-labels" },
  "four-labels": {
    terms: ["subject-attribute", "object-attribute", "environment-condition"],
    message: "may-2041",
  },
  "one-rule": { terms: ["policy"], message: "may-3017" },
  "ask-decide-enforce": { terms: ["pep", "pdp", "pap"], message: "allow-why" },
  "where-labels-come-from": { terms: ["pip", "authoritative-source"], message: "order-3017" },
  "limits-and-clock": { terms: ["request-context"], message: "may-2041-late" },
  "refuse-unless-yes": { terms: ["default-deny", "deny-overrides"], message: "deny-forbid" },
  "per-row": {
    terms: ["allowed-actions", "rebac", "decision-log"],
    message: "orders-with-actions",
  },
  // Scenario: the label from the browser
  "shop-in-request": { terms: ["untrusted-input"], message: "refund-3017-shop" },
  // Scenario: the old badge
  "moved-not-on-paper": { terms: ["stale-attribute"], message: "may-token" },
};
