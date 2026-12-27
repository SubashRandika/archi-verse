import type { ModuleStep } from "@/content/modules";
import { type Bounds, componentsBounds } from "@/engine/primitives/shapes";
import { routeOf } from "@/engine/primitives/routes";
import { computeFraming, type Framing, type Padding } from "@/engine/scene/framing";
import type { LabelState } from "@/engine/timeline/label-states";
import type { SceneLayout, Vec3 } from "@/lib/scene-spec";
import { badgeText } from "./module-labels";

/*
 * How the scene looks at a step (part of the 3D chunk). Kept apart from the scene component so
 * the label check over all lessons uses the same rules.
 */

/** From this canvas width the sign and the tools fit on one row (`@xl` in studio-header.tsx). */
const SIGN_ROW_WIDTH = 576;
const SHORT_VIEW = 280;
interface ViewSize {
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

/** Pixels per world unit: small steps do not fill the canvas, wide layouts fit a narrow one. */
export const ZOOM_RANGE = [12, 80] as const;

/** What the camera frames: the step's components, or everything without a step. */
export function stepBounds({ components }: SceneLayout, step: ModuleStep | undefined): Bounds[] {
  const ids = step && new Set(step.scene.frame ?? step.scene.focus);
  const framed = ids ? components.filter((component) => ids.has(component.id)) : components;
  return (framed.length > 0 ? framed : components).flatMap(
    (component) => componentsBounds([component]) ?? [],
  );
}

export function stepFraming(
  layout: SceneLayout,
  step: ModuleStep | undefined,
  view: ViewSize,
): Framing {
  return computeFraming(stepBounds(layout, step), view, framePadding(view), ZOOM_RANGE);
}

/** The routes of the connections a step shows: a hidden one only while a beat uses it. */
export function stepWires(layout: SceneLayout, step: ModuleStep | undefined): (readonly Vec3[])[] {
  const used = new Set(
    step?.scene.beats.flatMap((beat) => ("connection" in beat ? [beat.connection] : [])),
  );
  return layout.connections
    .filter((connection) => !connection.hidden || used.has(connection.id))
    .map((connection) => routeOf(layout, connection));
}

/** The texts of a step's badges in one language, from its `badges` table. */
export function badgeTexts(
  states: readonly LabelState[],
  texts: Readonly<Record<string, string>>,
): Record<string, string>[] {
  return states.map((state) =>
    Object.fromEntries(
      Object.entries(state).map(([id, badge]) => [
        id,
        typeof badge === "string" ? badge : badgeText(texts, badge),
      ]),
    ),
  );
}
