import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Design Tokens module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/design-tokens.md (approved 2026-12-30).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run with Node 22,
 * Chromium and TypeScript 5 (.playwright-mcp/tok-tryout). Example lines stay under about 38
 * characters.
 */
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  // What Mia would like
  wish: text("header: orange", "button: orange"),
  // Questions: from a part, over its purpose, to the value
  "ask-note": text("background: var(--button-bg);"),
  "ask-brand": text("background: var(--brand);"),
  "ask-gap": text("gap: var(--gap);"),
  "to-brand": text('"button-bg": "{brand}"'),
  "to-extra": text('"button-bg": "{extra}"'),
  "to-action": text('"button-bg": "{action}"'),
  "to-the-pot": text('"brand": "{blue-600}"'),
  "to-the-size": text('"gap": "{space-4}"'),
  "which-name": text("button-main-bg?", "button-main-bg-rest?", "button-bg-main?"),
  // Answers
  value: text("#2563eb"),
  "new-value": text("#ff8f45"),
  "hover-value": text("#b03a06"),
  size: text("16px"),
  // Into the tool
  "the-file": text("zoo.tokens.json"),
  "bad-file": text('"blue-600": {', '  "$type": "color",', '  "$value": "big"', "}"),
  "circle-file": text('"brand": "{extra}"', '"extra": "{brand}"'),
  // Out of the tool, in two languages
  css: text("--brand: #2563eb;", "--gap: 16px;"),
  android: text("val brand = Color(0xFF2563EB)", "val gap = 16.dp"),
  "css-orange": text("--brand: #ff8f45;"),
  "android-orange": text("val brand = Color(0xFFFF8F45)"),
  "css-blue": text("--brand: #2563eb;"),
};

export const exampleCode = {
  // <examples>
  twoBlues: [
    'const n = "#2563eb";',
    "const page = { button: n, water: n };",
    "const hit = Object.keys(page)",
    "  .filter((p) => page[p] === n);",
    "",
    'hit; // ["button","water"]',
  ],
  followTheTrail: [
    "const tokens = {",
    '  "blue-600": "#2563eb",',
    '  brand: "{blue-600}",',
    "};",
    "const find = (name) => {",
    "  const v = tokens[name];",
    '  return v[0] === "{"',
    "    ? find(v.slice(1, -1)) : v;",
    "};",
    "",
    'find("brand"); // "#2563eb"',
  ],
  aNote: [
    "const names = {",
    '  brand: "blue", extra: "orange",',
    "};",
    'const notes = { button: "extra" };',
    "const colour = (part) =>",
    '  names[notes[part] ?? "brand"];',
    "",
    'colour("button"); // "orange"',
    'colour("header"); // "blue"',
  ],
  goodName: [
    "const name = (...words) =>",
    '  words.join("-");',
    "",
    'name("button", "bg");',
    '// "button-bg"',
    'name("button", "bg", "hover");',
    '// "button-bg-hover"',
  ],
  moreThanColours: [
    "const step = 4;",
    "const space = (n) => `${n * step}px`;",
    "",
    'space(2); // "8px"',
    'space(4); // "16px"',
  ],
  inTheFile: [
    "const value = {",
    '  colorSpace: "srgb",',
    "  components: [0.145, 0.388, 0.922],",
    '  hex: "#2563eb",',
    "};",
    "const blue = {",
    '  $type: "color", $value: value,',
    "};",
    "",
    "blue.$value.components",
    "  .map((c) => Math.round(c * 255));",
    "// [37,99,235]",
  ],
  twoLanguages: [
    'const gap = { n: 16, unit: "px" };',
    "const css = (t) => t.n + t.unit;",
    'const android = (t) => t.n + "dp";',
    "",
    'css(gap); // "16px"',
    'android(gap); // "16dp"',
  ],
  aPromise: [
    "const tokens = {",
    '  action: { value: "#ff8f45" },',
    '  extra: { gone: "use action" },',
    "};",
    "const old = Object.keys(tokens)",
    "  .filter((n) => tokens[n].gone);",
    "",
    'old; // ["extra"]',
  ],
  thirtyNotes: [
    "const looks = 3;",
    "const states = 5;",
    "const colours = 2;",
    "",
    "looks * states * colours; // 30",
  ],
  onlyWhereDifferent: [
    "const all = {",
    '  "button-bg": "extra",',
    '  "card-bg": "brand",',
    "};",
    "const needed = Object.keys(all)",
    '  .filter((n) => all[n] !== "brand");',
    "",
    'needed; // ["button-bg"]',
  ],
  roundAndRound: [
    "const to = {",
    '  brand: "extra",',
    '  extra: "brand",',
    "};",
    "",
    'to[to["brand"]]; // "brand"',
  ],
  checkAtTheDoor: [
    "const to = {",
    '  brand: "extra", extra: "brand",',
    "};",
    "const walk = (n, seen = []) =>",
    '  seen.includes(n) ? "circle"',
    "    : walk(to[n], [...seen, n]);",
    "",
    'walk("brand"); // "circle"',
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "two-blues": { terms: ["design-token", "hex-colour"], message: "wish" },
  "follow-the-trail": {
    terms: ["alias", "primitive-token", "semantic-token"],
    message: "to-the-pot",
  },
  "a-note": { terms: ["component-token", "contrast"], message: "ask-note" },
  "good-name": { terms: ["naming-convention", "state"], message: "hover-value" },
  "more-than-colours": {
    terms: ["spacing-scale", "composite-token", "rem"],
    message: "to-the-size",
  },
  "in-the-file": { terms: ["json", "token-type"], message: "bad-file" },
  "two-languages": { terms: ["translation-tool", "platform", "dp"], message: "android" },
  "a-promise": { terms: ["breaking-change", "deprecated"], message: "to-extra" },
  "thirty-notes": { terms: ["component-token", "state"], message: "which-name" },
  "only-where-different": { terms: ["component-token", "semantic-token"], message: "ask-note" },
  "round-and-round": { terms: ["circular-reference", "alias"], message: "ask-brand" },
  "check-at-the-door": { terms: ["circular-reference", "build"], message: "circle-file" },
};
