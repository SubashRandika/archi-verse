import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the CSS Variables module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/css-variables.md (approved 2027-01-02).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run with pages of our own in
 * Chromium 159 (.playwright-mcp/cv-tryout). Example lines stay under about 38 characters.
 */
const css = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  "ask-sign": css("background: var(--sign);"),
  "say-blue": css("--sign: blue"),
  "say-orange": css("--sign: orange"),
  "rule-reads": css(".sign { background: var(--sign); }"),
  "rule-fallback": css(".sign {", "  background: var(--sign, gray);", "}"),
  "ask-gap": css("padding: var(--gap);"),
  "say-gap": css("--gap: calc(4px * 2)"),
  "say-gap-10": css("--gap: calc(10px * 2)"),
  "write-24": css("root.style.setProperty(", '  "--size", "24px");'),
  "write-32": css("root.style.setProperty(", '  "--size", "32px");'),
  "say-24": css("--size: 24px"),
  "say-32": css("--size: 32px"),
  "read-size": css("getComputedStyle(root)", '  .getPropertyValue("--size");', '// "32px"'),
  "register-size": css(
    "@property --size {",
    '  syntax: "<length>";',
    "  inherits: true;",
    "  initial-value: 16px;",
    "}",
  ),
  "register-sign": css(
    "@property --sign {",
    '  syntax: "<color>";',
    "  inherits: true;",
    "  initial-value: gray;",
    "}",
  ),
  "rule-media": css("@media (width >= var(--from)) {", "  .sign { … }", "}"),
  "rule-glued": css("font-size: var(--size)px;"),
  "rule-times": css("font-size: calc(var(--size) * 1px);"),
  "say-nonsense": css("--sign: 20px"),
  "write-many": css(
    "// again and again, while you drag",
    "root.style.setProperty(",
    '  "--size", size + "px");',
  ),
  "say-many": css("--size: 21px", "--size: 22px", "--size: 23px"),
  "write-near": css("house.style.setProperty(", '  "--size", "32px");'),
};

export const exampleCode = {
  // <examples>
  oneBoard: [
    'const board = { "--sign": "blue" };',
    'const signs = ["Lions", "Exit"];',
    "const paint = () =>",
    '  signs.map(() => board["--sign"]);',
    "",
    'paint(); // ["blue","blue"]',
    'board["--sign"] = "orange";',
    'paint(); // ["orange","orange"]',
  ],
  theNearest: [
    'const house = { "--sign": "orange" };',
    'const zoo = { "--sign": "blue" };',
    "const ask = (...boards) => boards",
    '  .map((b) => b["--sign"])',
    "  .find((v) => v);",
    "",
    'ask(house, zoo); // "orange"',
    'ask({}, zoo); // "blue"',
  ],
  nobodyWroteIt: [
    'const board = { "--Sign": "blue" };',
    "const read = (name, plan) =>",
    "  board[name] ?? plan;",
    "",
    'read("--sign", "gray"); // "gray"',
    'read("--Sign", "gray"); // "blue"',
  ],
  alreadyFilledIn: [
    "const zoo = { step: 4 };",
    "zoo.gap = zoo.step * 2;",
    "const house = { ...zoo, step: 10 };",
    "",
    "house.gap; // 8",
    "house.gap = house.step * 2;",
    "house.gap; // 20",
  ],
  aSliderWrites: [
    'const board = { "--size": "16px" };',
    "const write = (name, value) => {",
    "  board[name] = String(value);",
    "};",
    "",
    'write("--size", 32);',
    'board["--size"]; // "32"',
  ],
  aBoardWithRules: [
    "const glide = (a, b, t) =>",
    "  a + (b - a) * t;",
    "const steps = [0.25, 0.5, 0.75, 1];",
    "",
    "steps.map((t) => glide(16, 32, t));",
    "// [20,24,28,32]",
  ],
  whatItCantDo: [
    'const size = "20";',
    'const glued = [size, "px"].join(" ");',
    "const times = Number(size) * 1;",
    "",
    'glued === "20px"; // false',
    '`${times}px` === "20px"; // true',
  ],
  doesItFit: [
    "const fits = ({ changes, places }) =>",
    "  changes || places > 3",
    '    ? "variable" : "plain value";',
    "",
    "fits({ changes: true, places: 1 });",
    '// "variable"',
    "fits({ changes: false, places: 1 });",
    '// "plain value"',
  ],
  twentyPixels: [
    "const isColour = (v) =>",
    '  ["blue", "gray"].includes(v);',
    "const paint = (found, plan) => {",
    "  const v = found ?? plan;",
    '  return isColour(v) ? v : "none";',
    "};",
    "",
    'paint(undefined, "gray"); // "gray"',
    'paint("20px", "gray"); // "none"',
  ],
  checkedFirst: [
    'const ok = (v) => v === "blue";',
    'const house = "20px";',
    'const zoo = "blue";',
    "",
    '[house, zoo].find(ok) ?? "gray";',
    '// "blue"',
  ],
  everybodyLooksUp: [
    "const frame = 1000 / 60;",
    "const write = 10;",
    "",
    "Math.round(frame); // 17",
    "Math.round(frame - write); // 7",
  ],
  writeItClose: [
    "const root = 10000;",
    "const house = 1;",
    "const moves = 60;",
    "",
    "root * moves; // 600000",
    "house * moves; // 60",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "one-board": { terms: ["css-variable", "root-element", "design-token"], message: "rule-reads" },
  "the-nearest": { terms: ["inheritance", "cascade", "css-variable"], message: "say-orange" },
  "nobody-wrote-it": { terms: ["fallback-value", "css-variable"], message: "rule-fallback" },
  "already-filled-in": {
    terms: ["computed-value", "inheritance", "css-variable"],
    message: "say-gap",
  },
  "a-slider-writes": {
    terms: ["custom-property-api", "inline-style", "css-variable"],
    message: "write-24",
  },
  "a-board-with-rules": {
    terms: ["registered-custom-property", "transition", "css-variable"],
    message: "register-size",
  },
  "what-it-cant-do": { terms: ["media-query", "css-variable"], message: "rule-times" },
  "does-it-fit": { terms: ["build-time", "design-token", "theme"] },
  "twenty-pixels-of-blue": { terms: ["fallback-value", "computed-value"], message: "say-nonsense" },
  "checked-first": {
    terms: ["registered-custom-property", "inheritance"],
    message: "register-sign",
  },
  "everybody-looks-up": { terms: ["inheritance", "frame"], message: "write-many" },
  "write-it-close": { terms: ["registered-custom-property", "frame"], message: "write-near" },
};
