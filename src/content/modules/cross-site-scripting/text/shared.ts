import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Cross-Site Scripting module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/cross-site-scripting.md (approved 2026-12-08).
 *
 * The values are illustrative, and the bad text is harmless: it only shows a message. It's the
 * example that MDN and the React documentation use. Example lines stay under about 36 characters,
 * so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const SHOP = "Host: shop.example";
const ID = "Cookie: __Host-id=8f3a…";
const HTML = "Content-Type: text/html";

const BAD = `<img src="x" onerror="alert('Hello!')">`;
/** The same, shortened for long lines. */
const BAD_SHORT = '<img src="x" onerror=…>';
const ESCAPED = "&lt;img src=&quot;x&quot; onerror=…&gt;";
/** A review with wanted HTML and unwanted code. */
const RICH = `Very <b>bright</b>! ${BAD_SHORT}`;

const page = (...body: string[]) => http("HTTP/1.1 200 OK", HTML, "", ...body);
const insert = (value: string) =>
  sql("INSERT INTO reviews (product, text)", "VALUES ('lamp', $1);", `-- $1: ${value}`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: text that becomes code
  "page-request": http("GET /lamp HTTP/1.1", SHOP, ID),
  "reviews-query": sql("SELECT text FROM reviews", "WHERE product = 'lamp';"),
  "good-rows": text("Nice lamp!"),
  "good-page": page("<h1>Lamp</h1>", "<p>Nice lamp!</p>"),
  "bad-rows": text("Nice lamp!", BAD),
  "bad-page": page("<h1>Lamp</h1>", "<p>Nice lamp!</p>", `<p>${BAD}</p>`),
  // Step 2: what the script can do
  "script-request": http("GET /account HTTP/1.1", SHOP, "Sec-Fetch-Site: same-origin", ID),
  "script-200": page("<h1>Ana’s account</h1> …"),
  // Step 3: stored
  "bad-review": text("POST /reviews", "", BAD),
  "insert-review": insert(BAD_SHORT),
  // Step 4: reflected
  "bad-link": text("https://shop.example/search", `  ?q=${BAD_SHORT}`),
  "search-request": http("GET /search?q=%3Cimg%20src=… HTTP/1.1", SHOP, ID),
  "search-page": page(`<h1>Results for ${BAD_SHORT}</h1>`),
  // Step 5: in the browser
  "hash-link": text("https://shop.example/lamp", `  #from=${BAD_SHORT}`),
  "lamp-request": http("GET /lamp HTTP/1.1", SHOP, ID),
  "lamp-page": page('<p id="banner"></p>', '<script src="/lamp.js"></script>'),
  // Step 6: show it as text
  "escaped-page": page("<h1>Lamp</h1>", "<p>Nice lamp!</p>", `<p>${ESCAPED}</p>`),
  // Step 7: where React can't help
  "html-rows": text(RICH),
  "html-page": page("<h1>Lamp</h1>", `<p>${RICH}</p>`),
  "clean-html": text('Very <b>bright</b>! <img src="x">'),
  "bad-address": text(`<a href="javascript:alert('Hello!')">`),
  // Step 8: a second lock
  "csp-page": http(
    "HTTP/1.1 200 OK",
    HTML,
    "Content-Security-Policy: script-src 'nonce-4Xb2…';",
    "  require-trusted-types-for 'script'",
    "",
    '<script nonce="4Xb2…" src="/lamp.js"></script>',
    `<p>${BAD_SHORT}</p>`,
  ),
  // Scenario: cleaned on the way in
  "insert-escaped": insert("&lt;img src=…&gt;"),
  "old-rows": text("Nice lamp!", BAD),
  "name-twice": text(
    "typed   Ben & Co",
    "saved   Ben &amp; Co",
    "sent    Ben &amp;amp; Co",
    "seen    Ben &amp; Co",
  ),
  // Scenario: the home-made filter
  "html-review": text("POST /reviews", "", RICH),
  "insert-html": insert(RICH),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  textOrCode: [
    "<!-- the template -->",
    "<p>REVIEW</p>",
    "",
    "<!-- a review -->",
    "<p>Nice lamp!</p>",
    "",
    '<!-- another "review" -->',
    '<p><img src="x"',
    "  onerror=\"alert('Hello!')\"></p>",
  ],
  stored: [
    "const items = reviews.map(",
    "  (r) => `<li>${r.text}</li>`,",
    ");",
    'res.send(items.join(""));',
  ],
  reflected: [
    "// GET /search?q=lamp",
    'app.get("/search", (req, res) => {',
    "  const { q } = req.query;",
    "  res.send(`Results for ${q}`);",
    "});",
  ],
  inTheBrowser: [
    "// /lamp#from=Ben",
    "const from = getFrom(location.hash);",
    "const text = `${from} likes it`;",
    "",
    "banner.innerHTML = text;   // ✗",
    "banner.textContent = text; // ✓",
  ],
  showAsText: [
    "// React",
    "<li>{review.text}</li>",
    "",
    "// what the server sends",
    "<li>&lt;img src=&quot;x&quot;",
    "  onerror=…&gt;</li>",
    "",
    "// what Ana sees",
    '<img src="x" onerror=…>',
  ],
  reactGaps: [
    "// raw HTML",
    "const markup = {",
    "  __html: DOMPurify.sanitize(html),",
    "};",
    "<p dangerouslySetInnerHTML={markup} />",
    "",
    "// a link",
    "const { protocol } = new URL(link);",
    'const ok = protocol === "https:"',
    '  || protocol === "http:";',
  ],
  secondLock: [
    "Content-Security-Policy:",
    "  script-src 'nonce-4Xb2…';",
    "  require-trusted-types-for 'script'",
  ],
  escapedTwice: ["Ben & Co", "→ Ben &amp; Co", "→ Ben &amp;amp; Co"],
  homeMade: [
    'html.replace(/<\\/?script>/gi, "")',
    "",
    "<script>…</script>      ✓",
    '<img src="x" onerror=…> ✗',
    "",
    "DOMPurify.sanitize(html)",
    "",
    "<script>…</script>      ✓",
    '<img src="x" onerror=…> ✓',
  ],
} as const;

/** What a script in the page can and can't do (step 2); the words are translated. */
export const rights = (can: readonly string[], cannot: readonly string[]) => [
  ...can.map((label) => `✓ ${label}`),
  ...cannot.map((label) => `✗ ${label}`),
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "text-becomes-code": { terms: ["xss", "untrusted-data"], message: "bad-page" },
  "same-rights": { terms: ["same-origin-policy"], message: "script-request" },
  stored: { terms: ["stored-xss"], message: "bad-review" },
  reflected: { terms: ["reflected-xss"], message: "search-page" },
  "in-the-browser": { terms: ["dom-based-xss", "source-and-sink"], message: "hash-link" },
  "show-as-text": { terms: ["output-encoding"], message: "escaped-page" },
  "react-gaps": { terms: ["html-sanitizer", "escape-hatch"], message: "clean-html" },
  "second-lock": { terms: ["csp", "nonce", "trusted-types"], message: "csp-page" },
  // Scenario: cleaned on the way in
  "too-early": { terms: ["output-encoding", "untrusted-data"], message: "name-twice" },
  // Scenario: the home-made filter
  "one-missed": { terms: ["html-sanitizer"], message: "insert-html" },
};
