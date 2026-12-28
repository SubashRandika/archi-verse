"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo } from "react";
import * as THREE from "three";
import type { SceneComponent, StatusBadge, Vec3 } from "@/lib/scene-spec";
import { labelAnchor } from "../primitives/shapes";
import { type Framing, projector } from "./framing";
import {
  type LabelElements,
  measureStates,
  moveLabel,
  type PartLabel,
  sizeOf,
  updateBadge,
} from "./label-layer";
import { DEFAULT_SPOTS, labelToPlace, placeLabels, type Rect, type TextSize } from "./label-layout";

export interface SceneLabel extends PartLabel {
  readonly component: SceneComponent;
}

/**
 * Finds a clear place for every label, for all the badges of a step, whenever the step, the
 * language or the size of the view changes. Runs inside the canvas; renders nothing.
 */
export function LabelPlacer({
  labels,
  dimmed,
  elementsRef,
  states,
  frame,
  controls,
  wires,
}: {
  labels: readonly SceneLabel[];
  elementsRef: RefObject<LabelElements>;
  /** Components outside the step's focus. (Not the label's tone, which selecting changes.) */
  dimmed: ReadonlySet<string>;
  /** Badge texts at each moment of the step, by component id. */
  states: readonly Readonly<Record<string, string>>[];
  /** Where the camera ends up for this step. */
  frame: (size: TextSize) => Framing;
  /** Canvas areas to stay out of, relative to the canvas. */
  controls: () => readonly Rect[];
  /** The routes of the connections this step shows. */
  wires: readonly (readonly Vec3[])[];
}) {
  const invalidate = useThree((state) => state.invalidate);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  useEffect(() => {
    const elements = elementsRef.current;
    const view = { width, height };
    if (width === 0 || height === 0) return;
    const project = projector(frame(view), view);
    elements.spots = placeLabels(
      labels.flatMap(({ component }) => {
        const name = elements.names.get(component.id);
        return name
          ? [labelToPlace(component, sizeOf(name), !dimmed.has(component.id), project)]
          : [];
      }),
      measureStates(elements, states),
      { controls: controls(), wires: wires.map((wire) => wire.map(project)) },
      view,
    );
    invalidate();
  }, [labels, dimmed, elementsRef, states, frame, controls, wires, width, height, invalidate]);
  return null;
}

/**
 * Moves each DOM label to its anchor's screen position on every rendered frame, and updates
 * its badge from the timeline. Runs inside the canvas; renders nothing. Labels are plain DOM
 * in one React tree (crisp text in the UI fonts, no per-label React roots).
 */
export function LabelProjector({
  labels,
  elementsRef,
  formatBadge,
}: {
  labels: readonly SceneLabel[];
  elementsRef: RefObject<LabelElements>;
  /** A badge's text in the learner's language. */
  formatBadge: (badge: StatusBadge) => string;
}) {
  // The scene renders on demand: draw a frame when the language (the formatter) changes.
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => invalidate(), [formatBadge, invalidate]);
  const point = useMemo(() => new THREE.Vector3(), []);
  const toScreen = (anchor: Vec3, camera: THREE.Camera, size: TextSize): [number, number] => {
    point.set(...anchor).project(camera);
    return [((point.x + 1) / 2) * size.width, ((1 - point.y) / 2) * size.height];
  };
  useFrame(({ camera, size }) => {
    const elements = elementsRef.current;
    for (const { component, channel } of labels) {
      const element = elements.labels.get(component.id);
      if (!element) continue;
      // The badge first: the label is placed by its size.
      updateBadge(elements.badges.get(component.id), channel, formatBadge);
      const spot =
        elements.spots.get(component.id) ?? DEFAULT_SPOTS[component.labelPlacement ?? "above"];
      const anchor = toScreen(labelAnchor(component, spot.anchor), camera, size);
      moveLabel(element, spot, anchor, size.width);
    }
  });
  return null;
}
