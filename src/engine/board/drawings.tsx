import { use } from "react";
import { loadOnce } from "@/lib/load-once";
import { BOARD_DRAWINGS, type BoardDrawing, type BoardLook } from "@/lib/scene-spec";
import type { SceneTheme } from "../scene/palette";
import { BOARD_PALETTES } from "./colours";
import type { DrawingSet } from "./primitives";

/*
 * The drawings of a 2D board. Each shows what is inside a part, and has a fixed set of looks
 * (BOARD_DRAWINGS). Drawn in board units. Every lesson's drawings are a file of their own, and
 * a page loads only the files with its parts (ADR-0013).
 */

const workshop = () => import("./workshop-drawings").then((m) => m.drawings);
const picker = () => import("./picker-drawings").then((m) => m.drawings);
const token = () => import("./token-drawings").then((m) => m.drawings);
const theme = () => import("./theme-drawings").then((m) => m.drawings);
const rule = () => import("./rule-drawings").then((m) => m.drawings);
const modules = () => import("./module-drawings").then((m) => m.drawings);
const tailor = () => import("./tailor-drawings").then((m) => m.drawings);
const sticker = () => import("./sticker-drawings").then((m) => m.drawings);
const notice = () => import("./notice-drawings").then((m) => m.drawings);

/** Where each drawing is. */
const SOURCES: Readonly<Record<BoardDrawing, () => Promise<DrawingSet>>> = {
  sketch: workshop,
  inks: workshop,
  kit: workshop,
  book: workshop,
  parcel: workshop,
  page: workshop,
  phone: workshop,
  visitors: picker,
  clothes: picker,
  body: picker,
  words: picker,
  shelf: picker,
  checks: picker,
  visit: picker,
  pots: token,
  names: token,
  notes: token,
  translator: token,
  pool: token,
  "pool-app": token,
  tablet: theme,
  "theme-menu": theme,
  "start-script": theme,
  "day-list": theme,
  "night-list": theme,
  "zoo-page": theme,
  lions: theme,
  "base-rules": rule,
  "part-rules": rule,
  "helper-rules": rule,
  "library-rules": rule,
  verdict: rule,
  "penguins-page": rule,
  "lions-page": rule,
  "penguins-file": modules,
  "lions-file": modules,
  "shared-file": modules,
  cloakroom: modules,
  "finished-css": modules,
  "fish-page": modules,
  "roar-page": modules,
  "button-code": tailor,
  "ticket-count": tailor,
  "first-page": tailor,
  tailor: tailor,
  "night-tailor": tailor,
  "ticket-page": tailor,
  "page-styles": tailor,
  "sticker-code": sticker,
  "button-part": sticker,
  "sticker-theme": sticker,
  printer: sticker,
  "sticker-sheet": sticker,
  "sticker-page": sticker,
  "sticker-phone": sticker,
  "zoo-board": notice,
  "house-board": notice,
  "sign-rule": notice,
  "board-rules": notice,
  "size-slider": notice,
  "sign-page": notice,
};

/** Starts loading the files with these drawings, each only once. */
export const loadDrawings = (names: readonly BoardDrawing[]) =>
  [...new Set(names.map((name) => SOURCES[name]))].map((set) => loadOnce(set, set));

/** The files with these drawings, as one set. Suspends until they have loaded. */
export const useDrawings = (names: readonly BoardDrawing[]): DrawingSet =>
  Object.assign({}, ...loadDrawings(names).map((set) => use(set)));

/** A drawing in one of its looks (by default the resting one). */
export function BoardDrawingContent({
  drawing,
  look = BOARD_DRAWINGS[drawing][0],
  theme,
}: {
  drawing: BoardDrawing;
  look?: BoardLook;
  theme: SceneTheme;
}) {
  const { Drawing } = useDrawings([drawing])[drawing]!;
  return <Drawing look={look} palette={BOARD_PALETTES[theme]} />;
}

/** A drawing on its own: the picture of a board part. Fills its box. */
export function BoardPicture({ drawing, theme }: { drawing: BoardDrawing; theme: SceneTheme }) {
  const [width, height] = useDrawings([drawing])[drawing]!.size;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="size-full">
      <BoardDrawingContent drawing={drawing} theme={theme} />
    </svg>
  );
}
