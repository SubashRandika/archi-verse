import type { SceneTheme } from "../scene/palette";

/**
 * Colours of the board's drawings. Request, response, warning, error and selection colours are
 * never used here: they carry meaning only (ADR-0010).
 */
export interface BoardPalette {
  /** Trays that hold things. */
  readonly tray: string;
  readonly trayEdge: string;
  readonly onTray: string;
  /** Paper: sheets, pages, books. Needs an edge on a light board. */
  readonly sheet: string;
  readonly sheetEdge: string;
  /** Lines that stand for text. */
  readonly faint: string;
  readonly phone: string;
  /** The rim and handle of the lens. */
  readonly lens: string;
}

export const BOARD_PALETTES: Readonly<Record<SceneTheme, BoardPalette>> = {
  dark: {
    tray: "#1b3029",
    trayEdge: "#4a7061",
    onTray: "#cfddd5",
    sheet: "#f4faf6",
    sheetEdge: "#f4faf6",
    faint: "#9fb8ac",
    phone: "#0b1713",
    lens: "#f4faf6",
  },
  light: {
    tray: "#e0ebe5",
    trayEdge: "#9fb8ac",
    onTray: "#2c473b",
    sheet: "#ffffff",
    sheetEdge: "#9fb8ac",
    faint: "#9fb8ac",
    phone: "#10291f",
    lens: "#10291f",
  },
};

/** Text and outlines on paper, in both themes. */
export const INK = "#13241e";
export const PAPER = "#ffffff";

/** The zoo's brand: its colour, and the colour of the text on it (the text is a token, too). */
export const BRANDS = {
  blue: { fill: "#2563eb", text: "#ffffff" },
  orange: { fill: "#ff8f45", text: INK },
} as const;
/** A filled button. With an `edge`, it has an outline. */
export interface Brand {
  readonly fill: string;
  readonly text: string;
  readonly edge?: string;
}

/** What the website and the app looked like when everybody made their own buttons. */
export const OWN = {
  page: { header: "#334155", feed: "#0f766e", map: "#8a5a2b" },
  phone: { header: "#a21caf", feed: "#a21caf", map: "#475569" },
} as const;

export const DANGER = "#b3261e";
/** The quiet look of a button. */
export const QUIET: Brand = { fill: PAPER, text: BRANDS.blue.fill, edge: BRANDS.blue.fill };
/** Ink pots: light and dark inks both show in them. */
export const GLASS = "#7d968a";
export const PARCEL = { box: "#c99a5b", fold: "#a87c42", tape: "#e0b87e" } as const;

/** What the lens shows: the same in both themes, like an X-ray picture. */
export const XRAY = { back: "#0b1713", line: "#a3bcb0", text: "#f4faf6" } as const;
