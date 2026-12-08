import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Clickjacking module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/clickjacking.md (approved 2026-12-08).
 *
 * The values are illustrative, and nothing here shows how to hide a frame. Example lines stay under
 * about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const COOKIE = "Cookie: session=8f3a…";
const ORDER_FORM = ['<form method="post" action="/order">', "  <button>Order</button>", "</form>"];

/** A request that a frame in another site's page makes to the shop. */
const framed = (path: string, ...headers: string[]) =>
  http(
    `GET ${path} HTTP/1.1`,
    "Host: shop.example",
    "Sec-Fetch-Dest: iframe",
    "Sec-Fetch-Site: cross-site",
    ...headers,
  );
/** A request from the shop's own page in a window of its own. */
const visit = (path: string) =>
  http(`GET ${path} HTTP/1.1`, "Host: shop.example", "Sec-Fetch-Dest: document", COOKIE);
const order = (...headers: string[]) =>
  http(
    "POST /order HTTP/1.1",
    "Host: shop.example",
    "Origin: https://shop.example",
    "Sec-Fetch-Site: same-origin",
    ...headers,
    "",
    "token=k7Qp…&lamps=1",
  );
/** One of the shop's pages, with a header that says who may frame it. */
const page = (ancestors: string | undefined, ...body: readonly string[]) =>
  http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    ...(ancestors ? [`Content-Security-Policy: frame-ancestors ${ancestors}`] : []),
    "",
    ...body,
  );

export const messages: Readonly<Record<string, MessageCode>> = {
  // Pages and frames
  "open-friend": http("GET / HTTP/1.1", "Host: friend.example"),
  "open-trick": http("GET / HTTP/1.1", "Host: other.example"),
  "frame-tag": text('<iframe src="https://shop.example/lamp"></iframe>'),
  "frame-request": framed("/lamp", COOKIE),
  "page-open": page(undefined, ...ORDER_FORM),
  "page-none": page("'none'", ...ORDER_FORM),
  "page-friend": page("'self' https://friend.example", ...ORDER_FORM),
  // The click and the order
  "click-balloon": text("click: Win a balloon!"),
  "click-order": text("click: Order"),
  "order-post": order(COOKIE),
  // Step 6: without the cookie
  "frame-request-plain": framed("/lamp"),
  "page-signed-out": page(undefined, "<p>Hello, guest!</p>", ...ORDER_FORM),
  "order-plain": order(),
  // Step 7: when it has to be in a frame
  "buy-tag": text('<iframe src="https://shop.example/buy-button"></iframe>'),
  "buy-request": framed("/buy-button"),
  "buy-button": page("*", '<a href="/confirm" target="_blank">Buy</a>'),
  "click-buy": text("click: Buy"),
  "confirm-request": visit("/confirm"),
  "confirm-page": page(
    "'none'",
    "<p>Order 1 lamp for 25?</p>",
    "<button>Yes</button>",
    "<button>No</button>",
  ),
  "confirm-no": text("click: No"),
  // Step 8 and the scenario "No frame at all"
  "own-visit": visit("/lamp"),
  // Scenario: the letter that guards itself
  "page-script": page(
    undefined,
    "<script>",
    "  // If I'm in a frame, I break out.",
    "</script>",
    ...ORDER_FORM,
  ),
  // Scenario: no frame at all
  "click-one": text("click: Double-click!"),
  "order-own": order(COOKIE),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  pageInPage: [
    "<h1>My favourite lamp</h1>",
    "",
    "<iframe",
    '  src="https://shop.example/lamp">',
    "</iframe>",
  ],
  believes: [
    "POST /order HTTP/1.1",
    "Host: shop.example",
    "Origin: https://shop.example",
    "Sec-Fetch-Site: same-origin",
    "Cookie: session=8f3a…",
    "",
    "token=k7Qp…&lamps=1",
  ],
  nobodysFrame: [
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "Content-Security-Policy:",
    "  frame-ancestors 'none'",
  ],
  onlyFriends: [
    "Content-Security-Policy:",
    "  frame-ancestors 'self'",
    "    https://friend.example",
  ],
  sticker: ["Set-Cookie: session=8f3a…;", "  Secure; HttpOnly; SameSite=Lax"],
  nextApp: [
    "// next.config.js",
    "async headers() {",
    "  return [{",
    '    source: "/(.*)",',
    "    headers: [{",
    "      key:",
    '        "Content-Security-Policy",',
    "      value:",
    "        \"frame-ancestors 'none'\",",
    "    }],",
    "  }];",
    "}",
  ],
} as const;

/** Three views of one click (step 2); the words are translated. */
export const oneClick = (sees: string, clicks: string, gets: string) => [
  `${sees} → Win a balloon!`,
  `${clicks} → Order`,
  `${gets} → POST /order`,
];

/** The button and the confirmation (step 7); the words are translated. */
export const twoPages = (opens: string, question: string) => [
  "/buy-button",
  "  frame-ancestors *",
  `  → ${opens}`,
  "",
  "/confirm",
  "  frame-ancestors 'none'",
  `  → “${question}”`,
];

/** What helps against which trick (the scenarios); the words are translated. */
export const helps = (first: string, second: string) => [`✗ ${first}`, `✓ ${second}`];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "page-in-page": { terms: ["frame"], message: "frame-tag" },
  "paper-underneath": { terms: ["clickjacking"], message: "page-open" },
  believes: { terms: ["csrf-token"], message: "order-post" },
  "nobodys-frame": { terms: ["frame-ancestors"], message: "page-none" },
  "only-friends": { terms: ["ancestor", "x-frame-options"], message: "page-friend" },
  sticker: { terms: ["same-site"], message: "order-plain" },
  "has-to-be": { terms: ["top-level-window"], message: "confirm-page" },
  "next-app": { terms: ["frame-ancestors"], message: "page-none" },
  // Scenario: the letter that guards itself
  "guard-asleep": { terms: ["frame-busting", "sandbox"], message: "page-script" },
  // Scenario: no frame at all
  "two-clicks": { terms: ["doubleclickjacking", "top-level-window"], message: "order-own" },
};
