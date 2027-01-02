import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Tailwind CSS module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/tailwind-css.md (approved 2027-01-02).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run with Tailwind CSS 4.3.3 in
 * Chromium (.playwright-mcp/tw-tryout). Example lines stay under about 38 characters.
 */
const css = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  classes: css('<button class="bg-blue-600', '  rounded-full px-4">'),
  "classes-10": css("10 × the same three classes"),
  "class-orange": css('class="bg-orange-500 …"'),
  "class-brand": css('class="bg-brand …"'),
  "class-hover": css('class="bg-brand', '  hover:bg-blue-600"'),
  "class-dark": css('<body class="dark:bg-black">'),
  "class-md": css('class="w-full md:w-auto"'),
  "both-blue-last": css('class="bg-orange-500', '  bg-blue-600"'),
  "both-orange-last": css('class="bg-blue-600', '  bg-orange-500"'),
  "one-left": css('class="bg-blue-600"'),
  pieces: css("class={`bg-${colour}-600`}"),
  table: css("const LOOK = {", '  plenty: "bg-blue-600",', '  few: "bg-orange-500",', "};"),
  "class-cut": css('class="bg-[#7e3f8f]"'),
  "class-party": css('class="bg-party"'),
  list: css("bg-blue-600", "rounded-full", "px-4"),
  "list-brand": css("bg-brand", "rounded-full", "px-4"),
  "theme-brand": css("@theme {", "  --color-brand: #ff8f45;", "}"),
  "theme-party": css("@theme {", "  --color-party: #7e3f8f;", "}"),
  "rules-3": css(
    ".rounded-full { border-radius: …; }",
    ".bg-blue-600 { background: blue; }",
    ".px-4 { padding-inline: 16px; }",
  ),
  "rule-orange": css(".bg-orange-500 { background: orange; }"),
  "rule-brand": css(".bg-brand {", "  background: var(--color-brand);", "}"),
  "rule-hover": css(".hover\\:bg-blue-600:hover {", "  background: blue;", "}"),
  "rule-dark": css("@media (prefers-color-scheme: dark) {", "  .dark\\:bg-black { … }", "}"),
  "rule-md": css("@media (width >= 48rem) {", "  .md\\:w-auto { width: auto; }", "}"),
  "rules-blue": css(".bg-blue-600 { background: blue; }"),
  "rules-two": css(".bg-blue-600 { background: blue; }", ".bg-orange-500 { background: orange; }"),
  "rule-cut": css(".bg-\\[\\#7e3f8f\\] {", "  background: #7e3f8f;", "}"),
  "rule-party": css(".bg-party {", "  background: var(--color-party);", "}"),
  "load-css": css('<link rel="stylesheet"', '  href="styles.css">'),
};

export const exampleCode = {
  // <examples>
  readyMade: [
    "const classes =",
    '  "bg-blue-600 rounded-full px-4";',
    "",
    'classes.split(" ").length; // 3',
  ],
  onlyUsed: [
    "const one =",
    '  ["blue", "round", "roomy"];',
    "const ten =",
    "  Array(10).fill(one).flat();",
    "",
    "ten.length; // 30",
    "new Set(ten).size; // 3",
  ],
  fromAList: [
    "const STEP = 4;",
    "const px = (steps) => steps * STEP;",
    "",
    "px(4); // 16",
    "px(13); // 52",
  ],
  underTheMouse: [
    "const colour = ({ mouse }) =>",
    '  mouse ? "blue" : "orange";',
    "",
    'colour({ mouse: false }); // "orange"',
    'colour({ mouse: true }); // "blue"',
  ],
  smallAndBig: [
    "const button = (width) =>",
    '  width >= 768 ? "auto" : "full";',
    "",
    'button(390); // "full"',
    'button(768); // "auto"',
    'button(1200); // "auto"',
  ],
  sameList: [
    'const LIST = "bg-brand";',
    "const Button = (text) =>",
    '  `<button class="${LIST}">${text}`;',
    "",
    'Button("Buy");',
    "// '<button class=\"bg-brand\">Buy'",
  ],
  sameSpot: [
    'const sheet = ["blue", "orange"];',
    "const wins = (a, b) =>",
    "  sheet.indexOf(a) > sheet.indexOf(b)",
    "    ? a : b;",
    "",
    'wins("orange", "blue"); // "orange"',
    'wins("blue", "orange"); // "orange"',
  ],
  doesItFit: [
    "const old = { layer: null };",
    'const sticker = { layer: "utility" };',
    "const wins = (a, b) =>",
    "  a.layer ? b : a;",
    "",
    "wins(old, sticker) === old; // true",
  ],
  putTogether: [
    'const code = "`bg-${colour}-600`";',
    "const found = (name) =>",
    "  code.includes(name);",
    "",
    'found("bg-blue-600"); // false',
  ],
  wholeNames: [
    "const LOOK = {",
    '  plenty: "bg-blue-600",',
    '  few: "bg-orange-500",',
    "};",
    "const left = 3;",
    "",
    'LOOK[left < 5 ? "few" : "plenty"];',
    '// "bg-orange-500"',
  ],
  cutYourOwn: [
    "const inside = /\\[(.+)\\]/;",
    'const name = "bg-[#7e3f8f]";',
    "",
    'name.match(inside)[1]; // "#7e3f8f"',
  ],
  threePurples: [
    'const cut = ["#7e3f8f", "#8a4a7f",',
    '  "#6a3a9a"];',
    'const named = cut.map(() => "party");',
    "",
    "new Set(cut).size; // 3",
    "new Set(named).size; // 1",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "ready-made": { terms: ["utility-class", "class", "preflight"], message: "rules-3" },
  "only-used": { terms: ["build-time", "utility-class", "bundle"], message: "rule-orange" },
  "from-a-list": { terms: ["theme", "css-variable", "design-token"], message: "theme-brand" },
  "under-the-mouse": { terms: ["variant", "media-query", "theme"], message: "rule-hover" },
  "small-and-big": { terms: ["breakpoint", "mobile-first", "media-query"], message: "rule-md" },
  "same-list": { terms: ["component", "utility-class", "compression"], message: "list" },
  "same-spot": { terms: ["cascade", "component", "utility-class"], message: "both-blue-last" },
  "does-it-fit": { terms: ["cascade-layer", "build-time", "preflight"], message: "load-css" },
  "put-together": { terms: ["build-time", "utility-class"], message: "pieces" },
  "whole-names": { terms: ["utility-class", "css-variable"], message: "table" },
  "cut-your-own": { terms: ["arbitrary-value", "utility-class"], message: "class-cut" },
  "three-purples": { terms: ["theme", "design-token", "arbitrary-value"], message: "theme-party" },
};
