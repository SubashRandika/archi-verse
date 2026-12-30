import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Theming module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/theming.md (approved 2026-12-30).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run in Chromium
 * (.playwright-mcp/tm-tryout). Example lines stay under about 38 characters.
 */
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  // A part asks a list
  "ask-page": text("background: var(--page);"),
  "ask-brand": text("background: var(--brand);"),
  "ask-card": text("background: var(--card);"),
  "ask-text": text("color: var(--text);"),
  "ask-card-text": text("color: var(--card-text);"),
  // The list answers
  white: text("#ffffff"),
  "dark-green": text("#13241e"),
  "light-blue": text("#93c5fd"),
  "dark-card": text("#29443a"),
  "dark-ink": text("#13241e"),
  "light-ink": text("#f4faf6"),
  orange: text("#ff8f45"),
  "dark-orange": text("#b03a06"),
  "browser-dark": text("color-scheme: dark;"),
  // The device speaks to the script
  "device-light": text("prefers-color-scheme: light"),
  "device-dark": text("prefers-color-scheme: dark"),
  listen: text("query.addEventListener(", '  "change", update);'),
  "it-changed": text("event: change", "matches: true"),
  // What Nila has saved
  "choice-light": text("theme = light"),
  "choice-dark": text("theme = dark"),
  "choice-device": text("theme = device"),
  // The mark on the page
  "no-mark": text("<html>"),
  "mark-light": text('<html data-theme="light">'),
  "mark-dark": text('<html data-theme="dark">'),
};

export const exampleCode = {
  // <examples>
  tooBright: [
    "const blue = [37, 99, 235];",
    "const flip = (n) => 255 - n;",
    "",
    "blue.map(flip); // [218,156,20]",
  ],
  secondList: [
    "const lists = {",
    '  light: { page: "#ffffff" },',
    '  dark: { page: "#13241e" },',
    "};",
    "const colour = (name, mark) =>",
    "  lists[mark][name];",
    "",
    'colour("page", "light"); // "#ffffff"',
    'colour("page", "dark"); // "#13241e"',
  ],
  notTurnedAround: [
    "const contrast = {",
    "  day: 5.2, night: 3.1,",
    "};",
    "const ok = (c) => c >= 4.5;",
    "",
    "ok(contrast.day); // true",
    "ok(contrast.night); // false",
  ],
  whoDecides: [
    "const theme = (choice, device) =>",
    '  choice === "device"',
    "    ? device : choice;",
    "",
    'theme("light", "dark"); // "light"',
    'theme("device", "dark"); // "dark"',
  ],
  whiteFlash: [
    'const saved = "dark";',
    'let theme = "light";',
    "const seen = [];",
    "seen.push(theme); // 1",
    "theme = saved;",
    "seen.push(theme); // 2",
    "",
    'seen; // ["light","dark"]',
  ],
  browsersOwnParts: [
    "const night = {",
    '  "--page": "#13241e",',
    '  "--text": "#f4faf6",',
    '  "color-scheme": "dark",',
    "};",
    "",
    'night["color-scheme"]; // "dark"',
  ],
  darkCorner: [
    'const page = { text: "dark ink" };',
    "const cardText = page.text;",
    "const corner = {",
    '  text: "light ink", cardText,',
    "};",
    "",
    'corner.text; // "light ink"',
    'corner.cardText; // "dark ink"',
  ],
  secondZoo: [
    'const zoos = ["penguins", "lions"];',
    'const lists = ["day", "night"];',
    "const all = zoos.flatMap((z) =>",
    "  lists.map((l) => `${z}, ${l}`));",
    "",
    "all.length; // 4",
    'all[3]; // "lions, night"',
  ],
  invisibleWords: [
    'const night = { text: "#f4faf6" };',
    "const show = (c) => night[c] ?? c;",
    "",
    'show("text"); // "#f4faf6"',
    'show("#13241e"); // "#13241e"',
  ],
  findThemAll: [
    "const css = [",
    '  "color: var(--text)",',
    '  "color: #13241e",',
    "];",
    "const fixed = /#[0-9a-f]{3,8}/;",
    "",
    "css.filter((l) => fixed.test(l));",
    '// ["color: #13241e"]',
  ],
  askedOnce: [
    'let device = "light";',
    "const asked = device;",
    'device = "dark";',
    "",
    'asked; // "light"',
    'device; // "dark"',
  ],
  tellMe: [
    'let page = "light";',
    "const calls = [];",
    "calls.push((t) => { page = t; });",
    'calls.forEach((c) => c("dark"));',
    "",
    'page; // "dark"',
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "too-bright": { terms: ["dark-theme"], message: "white" },
  "second-list": { terms: ["theme", "semantic-token"], message: "dark-green" },
  "not-turned-around": { terms: ["contrast", "elevation"], message: "light-blue" },
  "who-decides": { terms: ["prefers-color-scheme", "local-storage"], message: "choice-light" },
  "white-flash": { terms: ["flash", "inline-script", "local-storage"], message: "mark-dark" },
  "browsers-own-parts": { terms: ["color-scheme", "contrast"], message: "browser-dark" },
  "dark-corner": { terms: ["nested-theme", "alias", "inheritance"], message: "ask-card-text" },
  "second-zoo": { terms: ["brand-theme", "contrast"], message: "dark-orange" },
  "invisible-words": { terms: ["hard-coded-value", "contrast"], message: "dark-green" },
  "find-them-all": { terms: ["hard-coded-value", "linter"], message: "ask-text" },
  "asked-once": { terms: ["prefers-color-scheme", "match-media"], message: "device-light" },
  "tell-me": { terms: ["match-media", "event"], message: "it-changed" },
};
