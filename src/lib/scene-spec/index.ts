/**
 * Scene specification: the contract between learning content (which describes a scene and
 * what happens in each step) and the 3D engine (which renders and animates it).
 *
 * It lives in `lib/` because both `content/` and `engine/` depend on it and neither may import
 * the other (docs/ARCHITECTURE.md). Everything here is plain, serialisable data.
 *
 * Coordinates are world units on the ground plane: x to the right, z towards the viewer,
 * y up. One unit is one grid cell.
 */

export type Vec3 = readonly [x: number, y: number, z: number];

/** Shapes the engine knows how to draw. New kinds are added when a module needs them. */
export const COMPONENT_KINDS = [
  "client",
  "mobile",
  "gateway",
  "service",
  "database",
  "identity",
  "breaker",
  "hop",
  "widget",
  "cache",
  "bucket",
  "document",
] as const;
export type ComponentKind = (typeof COMPONENT_KINDS)[number];

/** A named part of a component that can be busy on its own (e.g. the gateway's stations). */
export interface ComponentStage {
  readonly id: string;
  readonly label: string;
}

export interface SceneComponent {
  readonly id: string;
  readonly kind: ComponentKind;
  /** Short visible name, e.g. "API gateway". */
  readonly label: string;
  /** What the component is, in a few words, e.g. "Edge component". */
  readonly role: string;
  /** Centre of the component's footprint on the ground. */
  readonly position: Vec3;
  /** Stages in drawing order (the shape decides how many it can show). */
  readonly stages?: readonly ComponentStage[];
  /** Scenery: no label, not selectable, not listed (e.g. network hops). */
  readonly decorative?: boolean;
  /**
   * Preferred side of the shape for its name (default "above"), e.g. away from a wire. The
   * scene moves a name by itself when it would touch another label or the canvas controls.
   */
  readonly labelPlacement?: LabelPlacement;
}

export type LabelPlacement = "above" | "right" | "below" | "left";

export interface SceneConnection {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  /** Ground waypoints between the two components, for routes along the grid. */
  readonly via?: readonly Vec3[];
  /** Dashed: a relationship rather than a request path (e.g. "keys cached"). */
  readonly style?: "solid" | "dashed";
  /** Drawn only while a step uses it. */
  readonly hidden?: boolean;
}

export interface SceneLayout {
  readonly components: readonly SceneComponent[];
  readonly connections: readonly SceneConnection[];
}

/** A point on a board, in board units: x to the right, y down. */
export type Point2 = readonly [x: number, y: number];

export interface BoardBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * The drawings a 2D board knows, and what each can show (its looks). The first look is the
 * resting one, shown in explore mode and in the part's picture (ADR-0013).
 */
export const BOARD_DRAWINGS = {
  /** A designer's sheet with outlines and a pencil. */
  sketch: ["blue", "orange"],
  /** Ink pots: named design decisions. */
  inks: ["blue", "orange", "empty"],
  /**
   * A tray of interface parts: a button, a label and a card made of both. `clock`: with one more
   * part. `switches`: a button with far too many options. `variants`: a button with three looks.
   * `v2`: the next big version, with square corners.
   */
  kit: ["blue", "orange", "empty", "clock", "switches", "variants", "v2"],
  /** An open book of samples: at the button, the label, the clock, or the three looks. */
  book: ["blue", "orange", "empty", "label", "clock", "variants"],
  /** A parcel with a version on it. */
  parcel: ["v1-0", "v1-1", "empty", "v1-2", "v2-0"],
  /**
   * A web page in a browser window. `own`: its buttons don't match anything. `plain`: no
   * label yet. `mixed`: parts of two versions.
   */
  page: ["blue", "orange", "own", "plain", "clock", "variants", "mixed", "v2"],
  /** The same shop window as an app on a phone. */
  phone: ["blue", "orange", "own", "clock", "variants"],
  /** Who uses a page: with a pointer (`hand`), with keys, with a screen reader (`ears`). */
  visitors: ["all", "hand", "keys", "ears"],
  /** One part pulled apart, a picker for animals: its look, */
  clothes: ["blue", "picked", "lion", "plain", "orange", "empty"],
  /** its behaviour (closed, or open at an animal), */
  body: ["closed", "first", "second", "third", "empty"],
  /** and what a screen reader says about it. */
  words: ["name", "item", "picked", "lion", "empty"],
  /** Ready-made parts: with a look, without one, as a pattern to copy. `parcel`: one of our own. */
  shelf: ["all", "dressed", "bare", "pattern", "parcel", "dusty"],
  /** A clipboard with the tests of a part: all passed, only the first one, or stuck at the keys. */
  checks: ["done", "machine", "failing", "empty"],
  /**
   * A web page with the picker in it. `own`: a home-made one. `mixed`: the paint landed on the
   * picture. `named`: with a picture, and the field is orange.
   */
  visit: ["blue", "picked", "lion", "plain", "own", "orange", "mixed", "named"],
  /** A token file, pulled apart: raw values in numbered pots (or sizes, or as text in the file), */
  pots: ["colours", "sizes", "file", "typo", "empty"],
  /** names with a purpose that point to them, */
  names: [
    "blue",
    "orange",
    "bad-names",
    "sizes",
    "file",
    "renamed",
    "both-names",
    "circle",
    "empty",
  ],
  /** and names for a single part. `name-parts`: what a name is made of. */
  notes: ["brand", "extra", "action", "name-parts", "many", "file", "empty"],
  /** Turns the file into code for the website and the app. */
  translator: ["ready", "stopped"],
  /**
   * The penguins' page. `orange`: its header and button. `flood`: the water as well. `button`:
   * only the button. `lost`: the button has no colour. `bare`: neither has the header.
   */
  pool: ["blue", "orange", "flood", "button", "hover", "messy", "lost", "bare"],
  /** The same page in an app for phones. */
  "pool-app": ["blue", "orange"],
  /** Who decides about light and dark: the device, */
  tablet: ["day", "night"],
  /** the visitor's own choice, */
  "theme-menu": ["device", "light", "dark", "empty"],
  /** and a script that runs before the page is painted (`late`: after it). */
  "start-script": ["first", "late", "empty"],
  /** The colours for the day. `alias`: a name that asks for another one. `brands`: two zoos. */
  "day-list": ["day", "alias", "weak-brand", "brands"],
  /** The same names for the night. `first`: with the brand and the card from the day. */
  "night-list": ["night", "first", "alias", "brands", "empty"],
  /**
   * The penguins' page. `bright-parts`: the browser's own parts are still white. `corner`: its
   * card is dark. `corner-wrong`: but not the text on it. `forgotten`: one text can't be seen.
   */
  "zoo-page": [
    "day",
    "night",
    "first",
    "inverted",
    "bright-parts",
    "corner",
    "corner-wrong",
    "forgotten",
    "empty",
  ],
  /** The second zoo's page. `weak`: its orange is hard to read on white. */
  lions: ["day", "night", "weak", "empty"],
  /**
   * CSS rules as notes, in boxes with a number (layers) or loose. The simple ones: `exact` names
   * more than it needs to, `old` has a box of old notes under it.
   */
  "base-rules": [
    "boxed",
    "loose",
    "blue",
    "orange",
    "exact",
    "exact-boxed",
    "old",
    "old-loud",
    "old-fewer",
  ],
  /** The rules for each part. `clash`: two of them use one name. `fenced`: each stays at home. */
  "part-rules": [
    "boxed",
    "loose",
    "exact",
    "two",
    "loud",
    "clash",
    "fenced",
    "dates",
    "reversed",
    "empty",
  ],
  /** Small rules that do one thing each. */
  "helper-rules": ["boxed", "orange", "loud", "orange-boxed", "reversed", "empty"],
  /** The rules that come with a library. */
  "library-rules": ["boxed", "loose", "empty"],
  /** The browser compares the rules that fit: the first one wins. */
  verdict: [
    "boxes",
    "one",
    "one-orange",
    "exact",
    "last",
    "quiet",
    "loud",
    "both-loud",
    "names",
    "base-wins",
    "helper",
    "clash",
    "fenced",
    "library",
    "library-boxed",
    "old",
    "old-loud",
    "in-order",
    "reversed",
  ],
  /** The pages, named after the colour of their button. */
  "penguins-page": [
    "orange",
    "blue",
    "teal",
    "wide",
    "clash",
    "fenced",
    "calendar",
    "calendar-orange",
  ],
  "lions-page": ["blue", "orange", "clash", "fenced", "old", "renewed"],
  /** CSS files, and the names in them. `tag`: a rule for every `p`. */
  "penguins-file": ["sale", "title", "tag", "text", "banner", "teal"],
  /** `setting`: gives a CSS variable a value. `copied`: uses a finished name. `hook`: an attribute. */
  "lions-file": ["title", "setting", "copied", "hook", "empty"],
  "shared-file": ["button", "setting", "old", "old-fewer", "empty"],
  /** The build tool: every name gets a number. `alone`, `open`: it passes the names on as they are. */
  cloakroom: [
    "numbers",
    "alone",
    "open",
    "first",
    "shared",
    "banner",
    "tag",
    "text",
    "old",
    "half",
    "moved",
    "copied",
    "new-number",
    "hook",
    "empty",
  ],
  /** The CSS that the browser gets. `pages`: a file for each page, and one for both. */
  "finished-css": [
    "numbers",
    "title",
    "clash",
    "shared",
    "tag",
    "text",
    "setting",
    "pages",
    "clean",
    "old",
    "half",
    "moved",
    "copied",
    "new-number",
    "hook",
  ],
  /** The two pages, mostly named after the colour of their title. `half`: with wide letters. */
  "fish-page": ["sale", "blue", "orange", "plain", "teal-text", "lined", "teal"],
  "roar-page": ["button", "orange", "plain", "teal-text", "party", "old", "half"],
  /** A button's code, with its look. `belt`: a CSS variable. `inside`: a field made in the page. */
  "button-code": ["few", "plain", "blue", "bar", "belt", "fixed", "inside", "outside", "empty"],
  "ticket-count": ["left-50", "left-40", "left-30", "left-3"],
  /** What the server sends. `html`: it forgot the styles. */
  "first-page": ["bag", "html", "empty"],
  /** A tailor sews styles while the page is open, and the other one the night before. */
  tailor: [
    "both",
    "blue",
    "bar-1",
    "bar-2",
    "bar-3",
    "belt",
    "only-belt",
    "field",
    "fields",
    "empty",
  ],
  "night-tailor": ["both", "unknown", "belt", "empty"],
  /** The rules in the page. `mixed`: some from a file, and some that are sewn. */
  "page-styles": [
    "both",
    "none",
    "blue",
    "bar-1",
    "bar-2",
    "bar-3",
    "belt",
    "mixed",
    "field",
    "fields",
  ],
  /** The page. `bar-40`: with a bar for 40 tickets. `bare`: without styles. `blank`: nothing yet. */
  "ticket-page": [
    "blue",
    "blue-40",
    "orange",
    "bare",
    "blank",
    "bar-50",
    "bar-40",
    "bar-30",
    "bar-3",
    "field",
    "typed",
  ],
  /** The names of stickers on a button. `pieces`: a name put together from pieces. */
  "sticker-code": [
    "three",
    "none",
    "ten",
    "and-orange",
    "brand",
    "hover",
    "dark",
    "full",
    "from",
    "uses",
    "blue-last",
    "orange-last",
    "pieces",
    "whole",
    "cut",
    "cuts",
    "party",
  ],
  /** A part that keeps the list. `tidy`: of two for the same spot, it keeps the last one. */
  "button-part": ["blue", "brand", "tidy", "empty"],
  "sticker-theme": ["basic", "brand", "party"],
  /** Prints only the stickers that are used. `none`: it never saw a whole colour name. */
  printer: ["ready", "three", "four", "five", "waiting", "none", "cut"],
  /** The printed rules. `mixed`: old rules as well. */
  "sticker-sheet": [
    "three",
    "none",
    "four",
    "brand",
    "hover",
    "dark",
    "full",
    "from",
    "bare",
    "cut",
    "cuts",
    "party",
    "mixed",
  ],
  /** The page. `bare`: no stickers. `list`: with a button per ticket. */
  "sticker-page": [
    "blue",
    "bare",
    "only-blue",
    "blue-round",
    "grey",
    "brand",
    "hover",
    "night",
    "full",
    "party",
    "list",
    "list-orange",
    "list-brand",
    "list-cuts",
    "list-party",
  ],
  "sticker-phone": ["full", "blank"],
  /** The notice board for the whole zoo. `blank`: nothing on it. `capital`: `--Sign`, with a capital S. */
  "zoo-board": [
    "blue",
    "orange",
    "blank",
    "capital",
    "sum",
    "small",
    "medium",
    "large",
    "from",
    "number",
  ],
  /** The board in the penguin house. `empty`: there is none. `crossed`: nonsense that doesn't count. */
  "house-board": ["orange", "empty", "step", "sum", "nonsense", "crossed", "small", "large"],
  /** The rule for all signs, which reads a board. */
  "sign-rule": ["reads", "fallback", "pad", "size", "media", "glued", "times", "fixed"],
  /** What may be written on a board: an `@property` rule. */
  "board-rules": ["size", "sign", "empty"],
  "size-slider": ["small", "medium", "large", "drag", "empty"],
  /** The page. `bare`: signs without a colour. `crowd`: a huge page where every sign looks up. */
  "sign-page": [
    "blue",
    "bare",
    "orange",
    "house",
    "grey",
    "gap",
    "gap-house",
    "small",
    "size-20",
    "medium",
    "size-28",
    "large",
    "bare-house",
    "house-large",
    "quiet",
    "crowd",
    "one",
  ],
} as const;
export type BoardDrawing = keyof typeof BOARD_DRAWINGS;
export type BoardLook = (typeof BOARD_DRAWINGS)[BoardDrawing][number];

/** A part of a 2D board: a drawing that shows what is inside it. */
export interface BoardPart {
  readonly id: string;
  /** Gives the part's name its colour in the text (the board draws `drawing`). */
  readonly kind: ComponentKind;
  readonly drawing: BoardDrawing;
  readonly label: string;
  readonly role: string;
  readonly box: BoardBox;
  readonly decorative?: undefined;
  readonly stages?: undefined;
  /** Preferred side for its name (default "above"). */
  readonly labelPlacement?: LabelPlacement;
}

export interface BoardConnection {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  /** Corners between the middles of the two parts. */
  readonly via?: readonly Point2[];
  /** Drawn only while a step uses it. */
  readonly hidden?: boolean;
}

/** A 2D board: for concepts where seeing inside the parts teaches more (ADR-0013). */
export interface BoardLayout {
  readonly view: "board";
  readonly components: readonly BoardPart[];
  readonly connections: readonly BoardConnection[];
}

/** A part of either visual window. */
export type LayoutPart = SceneComponent | BoardPart;

export function isBoard(layout: SceneLayout | BoardLayout): layout is BoardLayout {
  return "view" in layout;
}

export type FlowKind = "request" | "response" | "error";
/** Colour of a busy glow: normal work, slow, failing. */
export type ActivityTone = "active" | "warning" | "error";
/** Persistent condition of a component, shown as a tint and an optional badge. */
export type StatusTone = "info" | "warning" | "error" | "down";

export interface ComponentStatus {
  readonly tone: StatusTone;
  /** Short text shown next to the component, e.g. "429" or "57 of 60 left". */
  readonly badge?: StatusBadge;
  /**
   * Stages shown as used up: their parts fade toward the background until a later status
   * leaves them out (e.g. a token bucket's taken tokens).
   */
  readonly used?: readonly string[];
}

/**
 * A badge by reference: `id` names a text in the module's `badges` table (one per language),
 * e.g. `{ id: "left", count: 57 }` with the English text "{count} of 60 left". Language-free
 * data, so the scene can switch language without recompiling its timeline.
 */
export interface StatusBadge {
  readonly id: string;
  /** Replaces `{count}` in the text. */
  readonly count?: number;
}

/**
 * One thing that happens during a step. Beats in a step run one after another, in order.
 * Durations are in seconds at 1× speed.
 */
export type Beat =
  | {
      readonly type: "packet";
      readonly connection: string;
      readonly flow: FlowKind;
      /** Travel from the connection's `to` end back to its `from` end. */
      readonly reverse?: boolean;
      /** Appear at the start of the route and wait there instead of travelling. */
      readonly stay?: boolean;
      /** Travel only halfway, then vanish: a message lost on the way (e.g. a dropped response). */
      readonly lost?: boolean;
      readonly duration?: number;
      /**
       * Seconds until the next beat starts (default: `duration`). Shorter than the duration
       * lets the next beats run while this packet is still travelling, e.g. a burst.
       */
      readonly next?: number;
      /** Message id (module text) shown when the packet is inspected. */
      readonly message?: string;
    }
  | {
      /** A component (or one of its stages) works on something: it glows while busy. */
      readonly type: "process";
      readonly component: string;
      readonly stage?: string;
      readonly tone?: ActivityTone;
      readonly duration?: number;
    }
  | {
      /** A connection lights up without anything travelling (health check, cached keys). */
      readonly type: "signal";
      readonly connection: string;
      readonly duration?: number;
    }
  | {
      /** Sets (or clears, with `null`) a component's status. Instant; lasts until the step ends. */
      readonly type: "status";
      readonly component: string;
      readonly status: ComponentStatus | null;
    }
  | {
      /**
       * Sets (or clears, with `null`) a connection's lasting state: "open" (a connection that
       * stays open, e.g. a WebSocket) or "broken" (it dropped). Instant; lasts until the step ends.
       */
      readonly type: "link";
      readonly connection: string;
      readonly state: LinkState | null;
    }
  | {
      /** Boards only: a part shows something else from now on. Lasts until the step ends. */
      readonly type: "look";
      readonly component: string;
      readonly look: BoardLook;
    }
  | {
      /**
       * Boards only: the X-ray lens appears at a spot, or moves there if it is already shown.
       * `null` puts it away. It is gone when the next step starts.
       */
      readonly type: "lens";
      readonly to: Point2 | null;
      readonly duration?: number;
    }
  | { readonly type: "wait"; readonly duration: number };

/** Lasting state of a connection (see the `link` beat). */
export type LinkState = "open" | "broken";

/** What the scene shows and does during one learning step. */
export interface StepScene {
  /** Components the step is about. Everything else is dimmed. */
  readonly focus: readonly string[];
  /** Components the camera frames. Defaults to `focus`. */
  readonly frame?: readonly string[];
  /** State at the start of the step (e.g. an instance already down in a scenario). */
  readonly initial?: {
    readonly status?: Readonly<Record<string, ComponentStatus>>;
    /** Connections already open (or broken) when the step starts. */
    readonly links?: Readonly<Record<string, LinkState>>;
    /** What board parts show when the step starts (default: their resting look). */
    readonly looks?: Readonly<Record<string, BoardLook>>;
  };
  readonly beats: readonly Beat[];
}

/** Default beat durations (seconds at 1× speed). */
export const BEAT_DEFAULTS = { packet: 1.6, process: 1.2, signal: 0.8, lens: 1.2 } as const;
