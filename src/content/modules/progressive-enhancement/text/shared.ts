import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Progressive Enhancement module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/progressive-enhancement.md (approved 2026-12-25).
 *
 * The shop and its values are illustrative. What's marked "tried out" was run with Node 22,
 * Chromium 159 and React 19.3 (.playwright-mcp/pe-tryout). Example lines stay under about 38
 * characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const get = (path: string) => http(`GET ${path} HTTP/1.1`, "Host: shop.example");
const html = (...lines: string[]) =>
  http("HTTP/1.1 200 OK", "Content-Type: text/html", "", ...lines);

const formType = "Content-Type: application/x-www-form-urlencoded";
const buy = "POST /buy HTTP/1.1";
const fields = "item=kettle&n=2";

export const messages: Readonly<Record<string, MessageCode>> = {
  // The page
  "get-page": get("/kettle"),
  "empty-page": html('<div id="root"></div>', '<script src="/app.js"></script>'),
  "full-html": html("<h1>Kettle</h1>", "<p>30 euros</p>", '<a href="/reviews">Reviews</a>'),
  "button-page": html("<h1>Kettle</h1>", "<button>Buy</button>"),
  "form-page": html(
    "<h1>Kettle</h1>",
    '<form method="post" action="/buy">',
    "  <button>Buy</button>",
    "</form>",
  ),
  drawn: text("Kettle", "30 euros", "Buy"),
  "tap-link": text('<a href="/reviews">Reviews</a>'),
  "get-reviews": get("/reviews"),
  "reviews-page": html("<h1>Reviews</h1>"),
  // The two other layers
  "script-tag": text('<script defer src="/app.js">'),
  "get-script": get("/app.js"),
  script: http("HTTP/1.1 200 OK", "Content-Type: text/javascript"),
  "style-tag": text('<link rel="stylesheet"', '  href="/shop.css">'),
  "get-css": get("/shop.css"),
  css: text("display: block;", "@supports (display: grid) { … }"),
  listen: text('form.addEventListener("submit", …)'),
  // Orders
  "tap-buy": text("<button>Buy</button>"),
  "fill-it-in": text("Please fill out this field."),
  "order-form": http(buy, formType, "", fields),
  "thanks-page": http("HTTP/1.1 303 See Other", "Location: /thanks"),
  "submit-event": text("submit"),
  "order-fetch": http(buy, "Accept: application/json", formType, "", fields),
  "order-json": http(
    buy,
    "Accept: application/json",
    "Content-Type: application/json",
    "",
    '{ "item": "kettle", "n": 2 }',
  ),
  "ok-json": http("HTTP/1.1 200 OK", "Content-Type: application/json", "", '{ "n": 2 }'),
  "ordered-note": text("Ordered: 2 kettles"),
  unsupported: http("HTTP/1.1 415 Unsupported Media Type"),
  // Questions to the browser
  "ask-browser": text("navigator.userAgent"),
  "user-agent": text("Mozilla/5.0 … Chrome/159.0.0.0"),
  "show-3d": text("show3D()"),
  "ask-3d": text('canvas.getContext("webgl2")'),
};

/** Worked examples, the same as in the approved script. */
export const exampleCode = {
  onlyCandles: [
    "<!-- only candles -->",
    '<div id="root"></div>',
    '<script src="/app.js"></script>',
    "",
    "<!-- a cake -->",
    "<h1>Kettle</h1>",
    "<p>30 euros</p>",
    '<a href="/reviews">Reviews</a>',
    '<script defer src="/app.js"></script>',
  ],
  plainCake: [
    "<!-- needs a script -->",
    "<div onclick=\"go('/reviews')\">",
    "  Reviews",
    "</div>",
    "",
    "<!-- the browser knows what to do -->",
    '<a href="/reviews">Reviews</a>',
  ],
  realButton: [
    '<form method="post" action="/buy">',
    '  <input type="hidden"',
    '    name="item" value="kettle">',
    "  <label>How many?",
    '    <input name="n" required>',
    "  </label>",
    "  <button>Buy</button>",
    "</form>",
  ],
  icing: [
    ".kettle {",
    "  display: block;      /* everybody */",
    "}",
    "",
    "@supports (display: grid) {",
    "  .kettle {",
    "    display: grid;     /* if it can */",
    "    grid-template-columns: 1fr 1fr;",
    "  }",
    "}",
  ],
  askDontGuess: [
    "// guessing",
    "if (navigator.userAgent",
    '      .includes("Chrome")) show3D();',
    "",
    "// asking",
    "const canvas =",
    '  document.createElement("canvas");',
    'if (canvas.getContext("webgl2")) {',
    "  show3D();",
    "} // if not: the photo's still there",
  ],
  lendAHand: [
    'form.addEventListener("submit",',
    "  async (event) => {",
    "    event.preventDefault();",
    "    const data = new FormData(form);",
    "    await fetch(form.action, {",
    '      method: "POST",',
    "      headers: {",
    '        Accept: "application/json",',
    "      },",
    "      body: new URLSearchParams(data),",
    "    });",
    "  });",
  ],
  tooSoon: [
    "// lost, if you tap too soon",
    "<button onClick={buy}>Buy</button>",
    "",
    "// sent, with or without the script",
    '<form method="post" action="/buy"',
    "      onSubmit={buyWithoutReload}>",
    "  <button>Buy</button>",
    "</form>",
  ],
  blowOut: [
    "test.use({",
    "  javaScriptEnabled: false,",
    "});",
    "",
    'test("buys a kettle",',
    "  async ({ page }) => {",
    '    await page.goto("/kettle");',
    '    await page.click("text=Buy");',
    "    await expect(page)",
    '      .toHaveURL("/thanks");',
    "  });",
  ],
  takenOver: [
    "form.onsubmit = (e) => {",
    "  e.preventDefault();",
    "  send(form);",
    "};",
    "",
    "const cart = loadCart(); // crashes",
    "const send = cart.send;  // never runs",
  ],
  takeOverLast: [
    "const cart = loadCart(); // crashes",
    "const send = cart.send;",
    "",
    "// only when all of that worked",
    "form.onsubmit = (e) => {",
    "  e.preventDefault();",
    "  send(form);",
    "};",
  ],
  oneLanguage: [
    "async function POST(request) {",
    "  const type = request.headers",
    '    .get("content-type");',
    "",
    '  if (type !== "application/json") {',
    "    return new Response(null,",
    "      { status: 415 }); // the form?",
    "  }",
    "  return sell(await request.json());",
    "}",
  ],
  oneDoor: [
    "async function POST(request) {",
    "  const order = isJson(request)",
    "    ? await request.json()",
    "    : Object.fromEntries(",
    "        await request.formData());",
    "",
    "  return sell(check(order));",
    "}",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "only-candles": { terms: ["progressive-enhancement", "baseline"], message: "empty-page" },
  "plain-cake": { terms: ["baseline", "semantic-html"], message: "full-html" },
  "real-button": { terms: ["form-submission", "post-redirect-get"], message: "order-form" },
  "icing-on-top": { terms: ["feature-query", "css-cascade"], message: "css" },
  "ask-dont-guess": {
    terms: ["feature-detection", "user-agent", "polyfill"],
    message: "ask-3d",
  },
  "script-lends-a-hand": { terms: ["enhancement", "content-negotiation"], message: "order-fetch" },
  "tapped-too-soon": { terms: ["hydration", "server-action"], message: "form-page" },
  "blow-out-the-candles": { terms: ["baseline", "graceful-degradation"], message: "order-form" },
  // Scenario: half a script
  "taken-over": { terms: ["default-action"], message: "listen" },
  "take-over-last": { terms: ["default-action", "idempotency-key"], message: "order-form" },
  // Scenario: nobody tried the plain way
  "one-language": { terms: ["content-type"], message: "unsupported" },
  "one-door": { terms: ["content-type", "content-negotiation"], message: "order-json" },
};
