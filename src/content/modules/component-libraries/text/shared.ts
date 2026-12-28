import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Component Libraries module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/component-libraries.md (approved 2026-12-28).
 *
 * The zoo and its values are illustrative. What's marked "tried out" was run with Chromium,
 * React 19.3, Base UI 1.9, axe-core 4.14 and Node 22 (.playwright-mcp/cl-tryout). Example lines
 * stay under about 38 characters.
 */
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

export const messages: Readonly<Record<string, MessageCode>> = {
  // What the visitors do, and what they get
  "a-click": text("click"),
  tab: text("Tab"),
  "just-text": text('text: "Choose an animal"', "role: none", "open or closed: unknown"),
  "arrow-down": text("ArrowDown"),
  "enter-key": text("Enter"),
  marked: text('role="option"', "marked: Penguin"),
  spoken: text("“Penguin, 3 of 3”"),
  // From the shelf
  "with-look": text("look: from the library", "behaviour: from the library"),
  "bare-parts": text("look: yours", "behaviour: from the library"),
  copied: text("look: yours", "behaviour: your copy"),
  "other-parts": text("look: yours", "behaviour: from another library"),
  // Between the page and the picker
  wrapper: text("<AnimalPicker />"),
  "same-name": text("<AnimalPicker />"),
  animals: text('animals={["Giraffe", "Lion",', '  "Penguin"]}'),
  "start-at": text('value="Lion"'),
  reported: text('onChange("Penguin")'),
  // On the test table
  "home-made": text("<div>Choose one</div>"),
  "new-picker": text("<AnimalPicker />"),
  // The parcel
  packed: text("zoo-picker 1.0.0", "index.js, index.d.ts, styles.css"),
  "front-door": text("import { AnimalPicker }", '  from "zoo-picker";'),
  "the-picker": text("AnimalPicker"),
  inside: text('import "zoo-picker/inside/list.js";'),
  "not-exported": text("ERR_PACKAGE_PATH_NOT_EXPORTED"),
  // Pulling at the inside
  "paint-first": text(".picker > :first-child {", "  background: orange;", "}"),
  "paint-by-name": text('[data-slot="field"] {', "  background: orange;", "}"),
  "parcel-1-0-1": text("zoo-picker 1.0.1", "inside: picture, field, list"),
  "parcel-1-0-2": text("zoo-picker 1.0.2", "inside: box, picture, field, list"),
  // An old library
  "which-react": text('"peerDependencies": {', '  "react": "^19.0.0"', "}"),
};

export const exampleCode = {
  // <examples>
  soEasy: [
    "const works = {",
    "  mouse: true,",
    "  keys: false,",
    "  screenReader: false,",
    "};",
    "",
    "Object.values(works)",
    "  .filter(Boolean).length; // 1",
  ],
  whatsInside: [
    "const picker = {",
    '  look: { colour: "blue" },',
    "  behaviour: { open: false },",
    '  words: { name: "Animal" },',
    "};",
    "",
    "Object.keys(picker).length; // 3",
  ],
  everybody: [
    "const animals =",
    '  ["Giraffe", "Lion", "Penguin"];',
    "const last = animals.length - 1;",
    "const next = (i) =>",
    "  Math.min(i + 1, last);",
    "",
    'animals[next(0)]; // "Lion"',
    'animals[next(2)]; // "Penguin"',
  ],
  threeKinds: [
    "// how many layers are yours?",
    "const kinds = [",
    '  { kind: "with a look", yours: 0 },',
    '  { kind: "without", yours: 1 },',
    '  { kind: "a pattern", yours: 3 },',
    "];",
    "const ownLook = kinds",
    "  .filter((k) => k.yours > 0);",
    "",
    "ownLook.length; // 2",
  ],
  ownClothes: [
    "// from the library",
    "const bare = (props) =>",
    "  `picker in ${props.colour}`;",
    "// our own door to it",
    "const AnimalPicker = () =>",
    '  bare({ colour: "brand" });',
    "",
    'AnimalPicker(); // "picker in brand"',
  ],
  fromOutside: [
    "const picker = (value, onPick) => ({",
    "  shows: value,",
    "  pick: (animal) => onPick(animal),",
    "});",
    'let animal = "Lion";',
    "const field = picker(animal,",
    "  (picked) => { animal = picked; });",
    "",
    'field.pick("Penguin");',
    'animal; // "Penguin"',
  ],
  testIt: [
    "const homeMade = {",
    '  "a machine looks": true,',
    '  "only with keys": false,',
    '  "with a screen reader": false,',
    "};",
    "",
    "Object.values(homeMade)",
    "  .every(Boolean); // false",
  ],
  theParcel: [
    "const parcel = {",
    '  exports: { ".": "./index.js" },',
    "};",
    "const mayTake = (path) =>",
    "  path in parcel.exports;",
    "",
    'mayTake("."); // true',
    'mayTake("./inside/list.js"); // false',
  ],
  quickTrick: [
    "const first = (parts) => parts[0];",
    "",
    'first(["field", "list"]);',
    '// "field"',
    'first(["image", "field", "list"]);',
    '// "image"',
  ],
  askAtTheDoor: [
    "const byName = (all, name) =>",
    "  all.find((part) => part === name);",
    "",
    'byName(["field", "list"], "field");',
    '// "field"',
    'byName(["image", "field"], "field");',
    '// "field"',
  ],
  dustOnTheBox: [
    "const days = (from, to) =>",
    "  (new Date(to) - new Date(from))",
    "    / 864e5;",
    "",
    'days("2023-12-28", "2026-12-28");',
    "// 1096",
  ],
  oneDoor: [
    "const pages = 12;",
    "const changes = (wrapped) =>",
    "  wrapped ? 1 : pages;",
    "",
    "changes(false); // 12",
    "changes(true); // 1",
  ],
  // </examples>
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  "so-easy": { terms: ["component-library", "screen-reader"], message: "just-text" },
  "whats-inside": { terms: ["state", "role"] },
  everybody: { terms: ["focus", "screen-reader", "role"], message: "marked" },
  "three-kinds": { terms: ["headless-component", "component-library"], message: "bare-parts" },
  "own-clothes": { terms: ["wrapper", "design-token"], message: "wrapper" },
  "from-outside": { terms: ["prop", "event", "controlled-component"], message: "reported" },
  "test-it": { terms: ["accessibility-check", "regression"], message: "home-made" },
  "the-parcel": { terms: ["package", "entry-point", "type-definitions"], message: "front-door" },
  "quick-trick": { terms: ["implementation-detail", "regression"], message: "paint-first" },
  "ask-at-the-door": { terms: ["styling-hook", "breaking-change"], message: "paint-by-name" },
  "dust-on-the-box": { terms: ["maintenance", "peer-dependency"], message: "which-react" },
  "one-door": { terms: ["wrapper", "regression"], message: "same-name" },
};
