import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Design System Architecture module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/design-system-architecture.md (approved 2026-12-28).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run with Node 22, npm,
 * Vite and Chromium (.playwright-mcp/ds-tryout). Example lines stay under about 38 characters.
 */
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  drawing: text("button: blue, round, 44 px high"),
  // Colours with names
  names: text("color.brand: #2563eb", "color.on-brand: #ffffff"),
  "new-colour": text("color.brand: #ff8f45", "color.on-brand: #13241e"),
  // The library's parcels on the shelf
  "new-1-0": text("zoo-ui 1.0.0"),
  "new-1-1": text("zoo-ui 1.1.0", "new: orange"),
  "new-1-2": text("zoo-ui 1.2.0", "new: clock"),
  "new-2-0": text("zoo-ui 2.0.0", "changed: square corners"),
  deprecate: text("npm deprecate zoo-ui@1.x", '  "Please move on to 2.x"'),
  // What the apps ask for, and what they get
  "ask-1": text('"zoo-ui": "^1.0.0"'),
  "ask-2": text('"zoo-ui": "^2.0.0"'),
  newer: text("npm update zoo-ui"),
  "parcel-1-0": text("zoo-ui 1.0.0", "button, label, card"),
  "parcel-1-1": text("zoo-ui 1.1.0", "button, label, card"),
  "parcel-1-2": text("zoo-ui 1.2.0", "button, label, card, clock"),
  "parcel-2-0": text("zoo-ui 2.0.0", "button, label, card"),
  // The sample book
  "look-up": text("Is there a part that says “new”?"),
  "label-code": text("<Label>new</Label>"),
  "live-label": text("<Label>new</Label>"),
  "live-clock": text('<Clock time="15:00" />'),
  "live-looks": text(
    '<Button look="main" />',
    '<Button look="quiet" />',
    '<Button look="danger" />',
  ),
  "clock-code": text("clock.tsx", "background: var(--color-brand)"),
};

export const exampleCode = {
  // <examples>
  fourButtons: [
    "const buttons = [",
    '  { at: "website", colour: "green" },',
    '  { at: "website", colour: "brown" },',
    '  { at: "app", colour: "purple" },',
    '  { at: "app", colour: "grey" },',
    "];",
    "const colours = new Set(",
    "  buttons.map((b) => b.colour));",
    "",
    "colours.size; // 4, and none is blue",
  ],
  oneBox: [
    "const makeButton = (height) =>",
    "  ({ height, usedIn: 4 });",
    "",
    "let button = makeButton(32);",
    "// too small for a finger",
    "button = makeButton(44);",
    "",
    "button.height; // 44, in all 4 places",
  ],
  namedColours: [
    ":root {",
    "  --color-brand: #2563eb;",
    "  --color-on-brand: #ffffff;",
    "}",
    "",
    ".button {",
    "  background: var(--color-brand);",
    "  color: var(--color-on-brand);",
    "}",
  ],
  smallParts: [
    "const button = (text) => `[${text}]`;",
    "const label = (text) => `(${text})`;",
    "",
    "// made of smaller parts",
    "const card = (name) =>",
    '  [name, label("new"),',
    '    button("Feed"), button("Map")]',
    '    .join(" ");',
    "",
    'card("Penguins");',
    '// "Penguins (new) [Feed] [Map]"',
  ],
  sampleBook: [
    "const parts = [",
    '  "button", "label", "card"];',
    "const pages = {",
    '  button: "it does something",',
    '  label: "for what\'s new",',
    "};",
    "",
    "// which one has no page yet?",
    "parts.filter((p) => !(p in pages));",
    '// ["card"]',
  ],
  intoAnApp: [
    "// ^1.0.0, as a simple check",
    "const fits = (version) =>",
    '  version.split(".")[0] === "1";',
    "",
    '["1.0.0", "1.1.0", "2.0.0"]',
    "  .filter(fits);",
    '// ["1.0.0", "1.1.0"]',
  ],
  oneChange: [
    "const ink = {",
    '  brand: "blue", onBrand: "white" };',
    "const button = () =>",
    "  `${ink.onBrand}, ${ink.brand}`;",
    "",
    'button(); // "white, blue"',
    'ink.brand = "orange";',
    'ink.onBrand = "black";',
    'button(); // "black, orange"',
  ],
  somethingMissing: [
    "const neededBy = {",
    '  clock: ["website", "app"],',
    '  penguinQuiz: ["website"],',
    "};",
    "",
    "Object.keys(neededBy)",
    "  .filter((p) =>",
    "    neededBy[p].length > 1);",
    '// ["clock"]',
  ],
  oneMoreSwitch: [
    "const buttons = (switches) =>",
    "  2 ** switches;",
    "",
    "buttons(3); // 8",
    "buttons(10); // 1024",
    "buttons(20); // 1048576",
  ],
  smallPartsInstead: [
    "const button = (look, ...inside) =>",
    '  `${look}: ${inside.join(" ")}`;',
    "",
    'button("main", "(fish)", "Feed");',
    '// "main: (fish) Feed"',
    'button("quiet", "Map");',
    '// "quiet: Map"',
  ],
  twoVersions: [
    "const loaded = [",
    '  { from: "2.0.0", corner: 4 },',
    '  { from: "1.0.0", corner: 18 },',
    "];",
    "",
    "// same class name: the last one wins",
    "loaded.at(-1).corner; // 18, the old",
  ],
  backToOne: [
    "const wants = {",
    '  page: "2", map: "1" };',
    "const boxes = () =>",
    "  new Set(Object.values(wants)).size;",
    "",
    "boxes(); // 2",
    'wants.map = "2";',
    "boxes(); // 1",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "four-buttons": { terms: ["interface-inventory", "component"], message: "drawing" },
  "one-box": { terms: ["design-system", "component-library"], message: "parcel-1-0" },
  "named-colours": { terms: ["design-token", "css-variable"], message: "names" },
  "small-parts": { terms: ["component", "composition"] },
  "sample-book": { terms: ["sample-page", "component"], message: "label-code" },
  "into-an-app": {
    terms: ["package", "package-registry", "version-range", "lock-file", "peer-dependency"],
    message: "ask-1",
  },
  "one-change": { terms: ["design-token", "contrast", "package"], message: "new-colour" },
  "something-missing": { terms: ["contribution", "sample-page"], message: "clock-code" },
  "one-more-switch": { terms: ["prop", "component"] },
  "small-parts-instead": { terms: ["composition", "prop"], message: "live-looks" },
  "two-versions": { terms: ["breaking-change", "version-range"], message: "ask-1" },
  "back-to-one": {
    terms: ["deprecation", "breaking-change", "peer-dependency"],
    message: "deprecate",
  },
};
