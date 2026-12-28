import type { ModuleStep } from "@/content/modules";
import { type Bounds, componentsBounds } from "@/engine/primitives/shapes";
import { routeOf } from "@/engine/primitives/routes";
import { computeFraming, type Framing } from "@/engine/scene/framing";
import type { SceneLayout, Vec3 } from "@/lib/scene-spec";
import { framedParts, framePadding, type ViewSize } from "./step-frame";

/*
 * How the scene looks at a step (part of the 3D chunk). Kept apart from the scene component so
 * the label check over all lessons uses the same rules.
 */

/** Pixels per world unit: small steps do not fill the canvas, wide layouts fit a narrow one. */
export const ZOOM_RANGE = [12, 80] as const;

/** What the camera frames: the step's components, or everything without a step. */
export function stepBounds({ components }: SceneLayout, step: ModuleStep | undefined): Bounds[] {
  return framedParts(components, step).flatMap((component) => componentsBounds([component]) ?? []);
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
