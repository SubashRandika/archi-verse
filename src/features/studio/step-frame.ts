import type { ModuleStep } from "@/content/modules";
import type { Padding } from "@/engine/scene/framing";

/** From this canvas width the sign and the tools fit on one row (`@xl` in studio-header.tsx). */
const SIGN_ROW_WIDTH = 576;
const SHORT_VIEW = 280;

/** The size of the canvas, in CSS pixels. */
export interface ViewSize {
  readonly width: number;
  readonly height: number;
}
/** Space kept clear around the parts: the sign and tools at the top, plus the parts' names. */
export function framePadding({ width, height }: ViewSize): Padding {
  if (width < SIGN_ROW_WIDTH) return { top: 156, right: 36, bottom: 36, left: 36 };
  // A phone held sideways: no room to spare for the names, they go beside the parts.
  if (height < SHORT_VIEW) return { top: 60, right: 56, bottom: 28, left: 56 };
  return { top: 108, right: 56, bottom: 40, left: 56 };
}

/** The same for a board: names above the top parts and below the lowest, and drawings
 * up to the sides. */
export function boardPadding(view: ViewSize): Padding {
  const { top, bottom } = framePadding(view);
  const side = view.width < SIGN_ROW_WIDTH ? 14 : 24;
  return { top: top + 24, right: side, bottom: bottom + 22, left: side };
}

/** The parts to show: the step's parts, or everything without a step. */
export function framedParts<Part extends { readonly id: string }>(
  parts: readonly Part[],
  step: ModuleStep | undefined,
): readonly Part[] {
  const ids = step && new Set(step.scene.frame ?? step.scene.focus);
  const framed = ids ? parts.filter((part) => ids.has(part.id)) : parts;
  return framed.length > 0 ? framed : parts;
}
