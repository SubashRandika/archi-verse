import * as THREE from "three";
import type { Vec3 } from "@/lib/scene-spec";
import type { Bounds } from "../primitives/shapes";

/** True isometric view direction (from the target towards the camera): azimuth 45°, elevation ≈ 35.26°. */
export const ISO_DIRECTION = new THREE.Vector3(1, 1, 1).normalize();
/** The screen's horizontal and vertical directions in the isometric view. */
const ISO_RIGHT = new THREE.Vector3()
  .crossVectors(ISO_DIRECTION.clone().negate(), new THREE.Vector3(0, 1, 0))
  .normalize();
const ISO_UP = new THREE.Vector3()
  .crossVectors(ISO_RIGHT, ISO_DIRECTION.clone().negate())
  .normalize();
/** Polar angle (from +y) and azimuth of the isometric view, as camera-controls measures them. */
export const ISO_POLAR = Math.acos(1 / Math.sqrt(3));
export const ISO_AZIMUTH = Math.PI / 4;
/** Distance of the orthographic camera from its target. Only affects clipping, not size. */
export const CAMERA_DISTANCE = 40;

export interface Padding {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export interface Framing {
  readonly target: Vec3;
  readonly position: Vec3;
  readonly zoom: number;
}

/**
 * Where to put an isometric orthographic camera so the boxes in `bounds` fill the viewport
 * inside `padding` (CSS pixels), centred in the padded area. One box per part: a single box
 * around all of them has empty corners, which would shrink the parts and push them off centre.
 * Pure, so it is unit-testable.
 *
 * For an orthographic camera sized in pixels, `zoom` is pixels per world unit.
 */
export function computeFraming(
  bounds: readonly Bounds[],
  viewport: { readonly width: number; readonly height: number },
  padding: Padding,
  zoomRange: readonly [min: number, max: number],
): Framing {
  const right = ISO_RIGHT;
  const up = ISO_UP;

  const whole = new THREE.Box3();
  for (const { min, max } of bounds) {
    whole.expandByPoint(new THREE.Vector3(...min)).expandByPoint(new THREE.Vector3(...max));
  }
  const center = whole.getCenter(new THREE.Vector3());

  // Project the corners of every box onto the screen axes, relative to the common centre.
  let minR = Infinity;
  let maxR = -Infinity;
  let minU = Infinity;
  let maxU = -Infinity;
  const corner = new THREE.Vector3();
  for (const { min, max } of bounds) {
    for (const x of [min[0], max[0]]) {
      for (const y of [min[1], max[1]]) {
        for (const z of [min[2], max[2]]) {
          corner.set(x, y, z).sub(center);
          const r = corner.dot(right);
          const u = corner.dot(up);
          minR = Math.min(minR, r);
          maxR = Math.max(maxR, r);
          minU = Math.min(minU, u);
          maxU = Math.max(maxU, u);
        }
      }
    }
  }

  const availableWidth = Math.max(viewport.width - padding.left - padding.right, 1);
  const availableHeight = Math.max(viewport.height - padding.top - padding.bottom, 1);
  const fit = Math.min(
    availableWidth / Math.max(maxR - minR, 1e-3),
    availableHeight / Math.max(maxU - minU, 1e-3),
  );
  const zoom = THREE.MathUtils.clamp(fit, zoomRange[0], zoomRange[1]);

  // Put the box's projected centre at the centre of the padded area (y grows upwards).
  const offsetX = (padding.left - padding.right) / 2;
  const offsetY = (padding.bottom - padding.top) / 2;
  const target = center
    .clone()
    .addScaledVector(right, (minR + maxR) / 2 - offsetX / zoom)
    .addScaledVector(up, (minU + maxU) / 2 - offsetY / zoom);
  const position = target.clone().addScaledVector(ISO_DIRECTION, CAMERA_DISTANCE);

  return {
    target: [target.x, target.y, target.z],
    position: [position.x, position.y, position.z],
    zoom,
  };
}

/** Where a framing puts a world point on screen, in CSS pixels. */
export function projector(
  framing: Framing,
  viewport: { readonly width: number; readonly height: number },
): (point: Vec3) => [x: number, y: number] {
  const target = new THREE.Vector3(...framing.target);
  return (point) => {
    const offset = new THREE.Vector3(...point).sub(target);
    return [
      viewport.width / 2 + offset.dot(ISO_RIGHT) * framing.zoom,
      viewport.height / 2 - offset.dot(ISO_UP) * framing.zoom,
    ];
  };
}
