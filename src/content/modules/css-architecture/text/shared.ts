import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the CSS Architecture module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/css-architecture.md (approved 2026-12-30).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run in Chromium
 * (.playwright-mcp/csa-tryout). Example lines stay under about 38 characters.
 */
const css = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  "all-blue": css(".button {", "  background: blue;", "}"),
  "all-orange": css(".button {", "  background: orange;", "}"),
  "penguins-orange": css(".penguins .button {", "  background: orange;", "}"),
  "penguins-teal": css(".penguins .button {", "  background: teal;", "}"),
  "helper-orange": css(".orange {", "  background: orange;", "}"),
  "helper-loud": css(".orange {", "  background: orange !important;", "}"),
  "parts-loud": css(".penguins .button {", "  background: teal !important;", "}"),
  "card-names": css(
    ".card__button {",
    "  background: blue;",
    "}",
    ".card__button--sale {",
    "  background: orange;",
    "}",
  ),
  "base-exact": css("main .card button {", "  background: blue;", "}"),
  "in-parts": css(
    "@layer parts {",
    "  .card__button--sale {",
    "    background: orange;",
    "  }",
    "}",
  ),
  "in-base": css("@layer base {", "  main .card button {", "    background: blue;", "  }", "}"),
  wide: css("@layer helpers {", "  .wide { width: 100%; }", "}"),
  "two-headers": css(".header { background: blue; }", ".header { background: orange; }"),
  scoped: css(
    "@scope (.penguins) {",
    "  .header { background: blue; }",
    "}",
    "@scope (.lions) {",
    "  .header { background: orange; }",
    "}",
  ),
  "old-layer": css("@layer old {", "  /* 212 rules */", "}"),
  "new-button": css("@layer parts {", "  .card__button {", "    background: blue;", "  }", "}"),
  dates: css("@layer parts {", "  .calendar__button {", "    background: orange;", "  }", "}"),
  "library-loose": css(".calendar button {", "  background: gray;", "}"),
  "library-layer": css('@import url("calendar.css")', "  layer(library);"),
  "parts-file": css("@layer parts { /* … */ }"),
  "helpers-file": css("@layer helpers { /* … */ }"),
  order: css("@layer base, library,", "  parts, helpers;"),
  // What the browser paints
  "paint-blue": css("background: blue"),
  "paint-orange": css("background: orange"),
  "paint-teal": css("background: teal"),
  "paint-grey": css("background: gray"),
  "paint-brown": css("background: brown"),
  "paint-wide": css("width: 100%"),
};

export const exampleCode = {
  // <examples>
  bigSurprise: [
    'const css = { button: "blue" };',
    'const pages = ["penguins", "lions"];',
    'css.button = "orange";',
    "",
    "pages.map(() => css.button);",
    '// ["orange","orange"]',
  ],
  moreExact: [
    "const a = [0, 2, 0]; // two classes",
    "const b = [0, 1, 0]; // one class",
    "const i = a.findIndex((n, k) =>",
    "  n !== b[k]);",
    "",
    "a[i] > b[i]; // true",
  ],
  shouting: [
    "const rules = [",
    '  { by: "Helpers", loud: 1, w: 1 },',
    '  { by: "Parts", loud: 1, w: 2 },',
    "];",
    "const best = rules.toSorted((a, b) =>",
    "  b.loud - a.loud || b.w - a.w)[0];",
    "",
    'best.by; // "Parts"',
  ],
  ownNames: [
    "const name = (b, e, m) =>",
    '  b + (e ? "__" + e : "") +',
    '  (m ? "--" + m : "");',
    "",
    'name("card", "button");',
    '// "card__button"',
    'name("card", "button", "sale");',
    '// "card__button--sale"',
  ],
  boxes: [
    'const order = ["base", "parts"];',
    "const n = (r) => order.indexOf(r.at);",
    "const rules = [",
    '  { at: "base", w: 3 },',
    '  { at: "parts", w: 1 },',
    "].toSorted((a, b) =>",
    "  n(b) - n(a) || b.w - a.w);",
    "",
    'rules[0].at; // "parts"',
  ],
  whichBox: [
    "const boxes = {",
    '  base: "a, h1, p",',
    '  library: "calendar.css",',
    '  parts: ".card, .menu",',
    '  helpers: ".hide, .wide",',
    "};",
    "",
    "Object.keys(boxes).at(-1);",
    '// "helpers"',
  ],
  atHome: [
    "const own = (file, name) =>",
    "  `${name}_${file}`;",
    "",
    'own("penguins", "header");',
    '// "header_penguins"',
    'own("lions", "header");',
    '// "header_lions"',
  ],
  oldPage: [
    'const order = ["old", "parts"];',
    "const winner = (loud) =>",
    "  loud ? order[0] : order.at(-1);",
    "",
    'winner(false); // "parts"',
    'winner(true); // "old"',
  ],
  greyCalendar: [
    'const boxes = ["library", "parts"];',
    "const rank = (box) => box",
    "  ? boxes.indexOf(box)",
    "  : boxes.length;",
    "",
    'rank("parts"); // 1',
    "rank(); // 2",
  ],
  boxForLibrary: [
    'const boxes = ["library", "parts"];',
    "const rank = (box) =>",
    "  boxes.indexOf(box);",
    "",
    'rank("library"); // 0',
    'rank("parts"); // 1',
  ],
  helpersFirst: [
    "const layers = new Set();",
    '["helpers", "parts"].forEach((l) =>',
    "  layers.add(l));",
    "",
    '[...layers].at(-1); // "parts"',
  ],
  orderFirst: [
    "const layers = new Set(",
    '  ["parts", "helpers"]);',
    '["helpers", "parts"].forEach((l) =>',
    "  layers.add(l));",
    "",
    '[...layers].at(-1); // "helpers"',
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "big-surprise": { terms: ["global-css", "selector"], message: "all-orange" },
  "more-exact": { terms: ["specificity", "cascade", "source-order"], message: "penguins-orange" },
  shouting: { terms: ["important", "specificity"], message: "helper-loud" },
  "own-names": { terms: ["bem", "specificity", "source-order"], message: "card-names" },
  boxes: { terms: ["cascade-layer", "cascade", "specificity"], message: "in-parts" },
  "which-box": { terms: ["utility-class", "cascade-layer"], message: "wide" },
  "at-home": { terms: ["scope", "css-modules", "shadow-dom"], message: "scoped" },
  "old-page": { terms: ["legacy-css", "unused-css", "important"], message: "old-layer" },
  "grey-calendar": { terms: ["unlayered-rule", "cascade-layer"], message: "library-loose" },
  "box-for-library": { terms: ["import", "cascade-layer"], message: "library-layer" },
  "helpers-first": { terms: ["source-order", "code-splitting"], message: "helpers-file" },
  "order-first": { terms: ["cascade-layer", "source-order"], message: "order" },
};
