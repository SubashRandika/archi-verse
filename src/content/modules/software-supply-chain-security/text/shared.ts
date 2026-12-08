import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Software Supply Chain Security module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/software-supply-chain-security.md (approved 2026-12-08).
 *
 * The values are illustrative, and the packages are invented (hence "demo-"). Example lines stay
 * under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const ask = (name: string) => http(`GET /${name} HTTP/1.1`, "Host: registry.npmjs.org");
const file = (name: string, version: string) =>
  http(`GET /${name}/-/${name}-${version}.tgz HTTP/1.1`, "Host: registry.npmjs.org");
const page = (...lines: string[]) =>
  http("HTTP/1.1 200 OK", "Content-Type: text/html", "", ...lines);

const SCRIPT = '<script src="https://cdn.example/w.js"';

export const messages: Readonly<Record<string, MessageCode>> = {
  // The packages
  "ask-icing": ask("demo-icing"),
  "pkg-icing": text("demo-icing 1.4.2", "sha512-MmK+9W…", "needs: demo-cream ^2.0.0"),
  "pkg-cream": text("demo-cream 2.1.0", "sha512-p0Xc71…", "needs: demo-sugar ^1.0.0"),
  "pkg-sugar": text("demo-sugar 1.0.0", "sha512-Ub4sQz…"),
  // Step 1: one cake, many cooks
  recipe: text("package.json", '  "demo-icing": "^1.4.0"'),
  page: page("<h1>Shop</h1>", '<script src="/app.js"></script>'),
  // Step 2: a bad ingredient
  "pkg-bad": text("demo-icing 1.4.3", "sha512-e7TtR2…", "postinstall: node hello.js"),
  "ask-range": text("demo-icing ^1.4.0"),
  "page-bad": page("<h1>Shop</h1>", '<script src="/app.js"></script>'),
  // Step 3: the look-alike jar
  "pkg-lookalike": text("demo-icng 1.0.0", "sha512-J3vw8K…"),
  "ask-lookalike": ask("demo-icng"),
  // Step 4: the sealed shopping list
  lockfile: text("package-lock.json", "  demo-icing 1.4.2", "  sha512-MmK+9W…"),
  "ask-exact": file("demo-icing", "1.4.2"),
  "pkg-changed": text("demo-icing 1.4.2", "sha512-XAQT7N…"),
  // Step 5: the keys in the kitchen
  "ask-bad": file("demo-icing", "1.4.3"),
  secret: text("DEPLOY_KEY=key-7Qm…"),
  "old-key": text("DEPLOY_KEY=key-7Qm…"),
  "key-refused": http("HTTP/1.1 401 Unauthorized"),
  // Step 6: not too new, not too old
  "advisory-cream": text("demo-cream 2.1.0", "severity: high", "fixed in: 2.1.1"),
  "ask-cream": file("demo-cream", "2.1.1"),
  "pkg-cream-fixed": text("demo-cream 2.1.1", "sha512-a9LmY5…"),
  "lockfile-new": text("package-lock.json"),
  // Step 7: who made this?
  "pkg-labelled": text(
    "demo-icing 1.5.0",
    "source: example.org/demo-icing",
    "commit: 9c1f…",
    "signed ✓",
  ),
  "ask-labelled": file("demo-icing", "1.5.0"),
  "token-publish": http(
    "PUT /demo-icing HTTP/1.1",
    "Host: registry.npmjs.org",
    "Authorization: Bearer npm_4k…",
  ),
  "publish-refused": http("HTTP/1.1 403 Forbidden"),
  // Step 8: the list on the box
  "advisory-sugar": text("demo-sugar 1.0.0", "severity: high", "fixed in: 1.0.1"),
  "ask-sugar": file("demo-sugar", "1.0.1"),
  "pkg-sugar-fixed": text("demo-sugar 1.0.1", "sha512-Nq0eH8…"),
  // Scenario: a script from someone else
  "page-script": page("<h1>Shop</h1>", `${SCRIPT}></script>`),
  "ask-script": http("GET /w.js HTTP/1.1", "Host: cdn.example"),
  "script-changed": http("HTTP/1.1 200 OK", "Content-Type: text/javascript", "", "…"),
  "page-seal": page(
    "<h1>Shop</h1>",
    SCRIPT,
    '  integrity="sha384-Vz8…"',
    '  crossorigin="anonymous"></script>',
  ),
  // Scenario: the borrowed tool
  "tool-moved": text("example/tool", "  tag v4 → c07d…"),
  "tool-refused": text("example/tool@3f9c…"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  manyCooks: [
    "$ npm ls demo-sugar",
    "shop",
    "└─ demo-icing@1.4.2",
    "   └─ demo-cream@2.1.0",
    "      └─ demo-sugar@1.0.0",
  ],
  lookAlikeJar: ["# .npmrc", "@shop:registry=https://npm.example"],
  sealedList: [
    '"node_modules/demo-icing": {',
    '  "version": "1.4.2",',
    '  "integrity": "sha512-MmK+9W…"',
    "}",
  ],
  listOnTheBox: [
    '"bomFormat": "CycloneDX",',
    '"components": [',
    '  { "name": "demo-sugar",',
    '    "version": "1.0.0" }',
    "]",
  ],
  sealInThePage: [
    "<script",
    '  src="https://cdn.example/w.js"',
    '  integrity="sha384-Vz8…"',
    '  crossorigin="anonymous">',
    "</script>",
  ],
  yesterdaysTool: [
    "permissions:",
    "  contents: read",
    "",
    "✗ uses: example/tool@v4",
    "✓ uses: example/tool@3f9c…",
  ],
} as const;

/** What a version range lets in (step 2); the words are translated. */
export const rangeDays = (yesterday: string, today: string) => [
  "package.json",
  '  "demo-icing": "^1.4.0"',
  "",
  `${yesterday} → 1.4.2`,
  `${today} → 1.4.3 ✗`,
];

/** Which job gets a secret (step 5); the words are translated. */
export const jobs = (none: string, one: string) => [
  ".npmrc",
  "  ignore-scripts=true",
  "",
  `install, build, test: ${none}`,
  `deploy: ${one}`,
];

/** A cooldown (step 6); the words are translated. */
export const cooldown = (hour: string, year: string) => [
  "# .npmrc, npm 12",
  "min-release-age=3",
  "",
  `demo-icing 1.4.3: ${hour} ✗`,
  `demo-icing 1.4.2: ${year} ✓`,
];

/** A package's label (step 7); the words are translated. */
export const label = (words: { source: string; commit: string; built: string; signed: string }) => [
  "demo-icing 1.5.0",
  `  ${words.source}: example.org/demo-icing`,
  `  ${words.commit}: 9c1f…`,
  `  ${words.built}`,
  `  ${words.signed} ✓`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "many-cooks": { terms: ["supply-chain", "transitive-dependency"], message: "pkg-icing" },
  "bad-ingredient": { terms: ["version-range"], message: "pkg-bad" },
  "look-alike-jar": {
    terms: ["typosquatting", "slopsquatting", "dependency-confusion"],
    message: "pkg-lookalike",
  },
  "sealed-list": { terms: ["lockfile", "integrity-hash"], message: "lockfile" },
  "keys-in-kitchen": { terms: ["install-script"], message: "secret" },
  "not-too-new": { terms: ["cooldown", "known-vulnerability"], message: "advisory-cream" },
  "who-made-this": { terms: ["provenance", "trusted-publishing"], message: "pkg-labelled" },
  "list-on-box": { terms: ["sbom"], message: "advisory-sugar" },
  // Scenario: a script from someone else
  "seal-in-page": { terms: ["sri"], message: "page-seal" },
  // Scenario: the borrowed tool
  "yesterdays-tool": { terms: ["pinning"], message: "tool-moved" },
};
