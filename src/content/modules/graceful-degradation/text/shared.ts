import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Graceful Degradation module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/graceful-degradation.md (approved 2026-12-25).
 *
 * The shop and its values are illustrative. What's marked "tried out" or "simulated" was run with
 * Node 22 (.playwright-mcp/gd-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const get = (path: string) => http(`GET ${path} HTTP/1.1`, "Host: shop.example");
const json = (body: string) => http("HTTP/1.1 200 OK", "Content-Type: application/json", "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Between Kai's page and the shop
  "get-page": get("/kettle"),
  "full-page": text("the kettle, €29, Buy", "4.6 stars", "ideas: a teapot, two cups"),
  "popular-page": text("the kettle, €29, Buy", "popular today: a toaster"),
  "plain-page": text("the kettle, €29, Buy"),
  "error-page": http("HTTP/1.1 500 Internal Server Error"),
  "press-buy": http("POST /orders HTTP/1.1", "Host: shop.example", "", '{ "item": "kettle" }'),
  paid: json('{ "paid": true }'),
  // Between the shop and its services
  "get-ideas": get("/ideas?for=kettle"),
  "ok-ideas": json('[ "teapot", "cups" ]'),
  "wrong-ideas": json('[ "kettle", "kettle", "kettle", … ]'),
  "get-reviews": get("/reviews/kettle"),
  "ok-reviews": json('{ "stars": 4.6, "reviews": [ … ] }'),
  unavailable: http("HTTP/1.1 503 Service Unavailable"),
  // The switches
  list: text("price, Buy   must", "reviews      should", "ideas        nice"),
  "get-switches": get("/switches"),
  "switches-off": json('{ "ideas": false, "reviews": true }'),
  "switches-on": json('{ "ideas": true, "reviews": false }'),
};

/** Worked examples. */
export const exampleCode = {
  allOrNothing: [
    "// all or nothing",
    "const [kettle, ideas] =",
    "  await Promise.all([",
    "    getKettle(), getIdeas()]);",
    "",
    "// the kettle must come, the ideas may",
    "const [kettle, ideas] =",
    "  await Promise.all([",
    "    getKettle(),",
    "    getIdeas().catch(() => [])]);",
  ],
  fridgeBeforeTv: [
    "               without it…",
    "price, Buy     no sale      must",
    "signing in     no sale      must",
    "reviews        harder       should",
    "ideas          a bit dull   nice",
    "3D kettle      a photo      nice",
  ],
  hiddenWire: [
    "async function buy(order) {",
    "  await pay(order); // must work",
    "",
    "  const ideas = await getIdeas({",
    "    signal: AbortSignal.timeout(300),",
    "  }).catch(() => []); // may fail",
    "",
    "  return { paid: true, ideas };",
    "}",
  ],
  oneStepDown: [
    "           ideas          kettle",
    "all well   for Kai        in 3D",
    "one down   popular ones   a photo",
    "two down   none           its name",
    "",
    "always:    the price and Buy",
  ],
  switchOnTheWall: [
    "let switches = { ideas: true };",
    "",
    "// every 10 s, not for every page",
    "setInterval(async () => {",
    "  switches = await readSwitches();",
    "}, 10_000);",
    "",
    "const ideas = switches.ideas",
    "  ? await getIdeas()",
    "  : []; // nobody asks Ideas",
  ],
  tooMuch: [
    "1.4 times too much work, 2 s limit",
    "",
    "                    bought in time",
    "everything on         48 of 599",
    "turn people away     438 of 599",
    "leave out extras     599 of 599",
  ],
  practise: [
    'test("Buy works without Ideas",',
    "  async () => {",
    "    ideas.neverAnswers();",
    "",
    '    const order = await buy("kettle");',
    "",
    "    expect(order.paid).toBe(true);",
    "  });",
  ],
  oneLamp: [
    "ideas     off since  10:04",
    "          by         Mia",
    "          because    wrong ideas",
    "          look again 12:00",
    "",
    "back:     10 % → 20 % → … → 100 %",
    "          30 s each, stop if it’s slow",
  ],
  noSwitch: [
    'app.get("/kettle", async () => {',
    "  // no answer? then no page",
    "  const s = await readSwitches();",
    "",
    "  const ideas = s.ideas",
    "    ? await getIdeas()",
    "    : [];",
    "});",
  ],
  rememberThem: [
    "const SAFE = { ideas: false };",
    "let switches = SAFE;",
    "",
    "async function refresh() {",
    "  try {",
    "    switches = await readSwitches();",
    "  } catch (error) {",
    "    report(error); // keep the old",
    "  }",
    "}",
  ],
  oneLimit: [
    "if (load > 80) ideas = false;",
    "if (load < 80) ideas = true;",
    "",
    "// 95 → off → 60 → on → 95 → off …",
  ],
  twoLimits: [
    "const COST = 35; // what ideas add",
    "",
    "if (load > 80) {",
    "  ideas = false;",
    "} else if (load < 80 - COST) {",
    "  ideas = true;",
    "} // in between: leave it",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "all-or-nothing": { terms: ["graceful-degradation", "dependency"], message: "unavailable" },
  "fridge-before-tv": { terms: ["core-feature"], message: "list" },
  "hidden-wire": {
    terms: ["hard-dependency", "soft-dependency", "timeout"],
    message: "get-ideas",
  },
  "one-step-down": {
    terms: ["degraded-mode", "feature-detection", "progressive-enhancement"],
    message: "popular-page",
  },
  "switch-on-the-wall": { terms: ["kill-switch", "feature-flag"], message: "switches-off" },
  "too-much": { terms: ["overload", "load-shedding", "queue"], message: "get-page" },
  "practise-in-the-dark": { terms: ["degraded-mode"], message: "error-page" },
  "one-lamp-at-a-time": { terms: ["cold-cache", "ramp-up"], message: "switches-on" },
  // Scenario: the switch was in the dark
  "no-switch": { terms: ["dependency", "kill-switch"], message: "get-switches" },
  "remember-them": { terms: ["safe-default"], message: "plain-page" },
  // Scenario: on, off, on, off
  "one-limit": { terms: ["threshold"], message: "full-page" },
  "two-limits": { terms: ["hysteresis", "threshold"], message: "plain-page" },
};
