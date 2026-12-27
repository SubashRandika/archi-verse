"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo } from "react";
import * as THREE from "three";
import type { SceneComponent, StatusBadge, Vec3 } from "@/lib/scene-spec";
import { cn } from "@/lib/utils";
import { labelAnchor } from "../primitives/shapes";
import { badgeOf, type ComponentChannel } from "../timeline";
import { type Framing, projector } from "./framing";
import {
  DEFAULT_SPOTS,
  labelCorner,
  type LabelSpot,
  labelToPlace,
  placeLabels,
  type Rect,
  type TextSize,
} from "./label-layout";

export interface SceneLabel {
  readonly component: SceneComponent;
  readonly tone: "normal" | "dimmed" | "selected";
  /** Per-frame state: its badge (status or busy stage) is shown over the name. */
  readonly channel?: ComponentChannel;
}

/** Shared between the DOM layer and the in-canvas parts that move it, all by component id. */
export interface LabelElements {
  readonly labels: Map<string, HTMLElement>;
  readonly badges: Map<string, HTMLElement>;
  readonly names: Map<string, HTMLElement>;
  /** Where each label sits in the current step (`LabelPlacer`). */
  spots: ReadonlyMap<string, LabelSpot>;
}

export function createLabelElements(): LabelElements {
  return { labels: new Map(), badges: new Map(), names: new Map(), spots: new Map() };
}

const sizeOf = (element: HTMLElement): TextSize => ({
  width: element.offsetWidth,
  height: element.offsetHeight,
});

/** The size a badge has with each text, measured in place. The next frame shows its own text. */
function measureBadge(badge: HTMLElement, texts: ReadonlySet<string>): Map<string, TextSize> {
  const { hidden, textContent } = badge;
  badge.hidden = false;
  const sizes = new Map(
    [...texts].map((text) => {
      badge.textContent = text;
      return [text, sizeOf(badge)] as const;
    }),
  );
  badge.hidden = hidden;
  badge.textContent = textContent;
  return sizes;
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
    const sizes = new Map<string, Map<string, TextSize>>();
    for (const [id, badge] of elements.badges) {
      const texts = new Set(states.flatMap((state) => state[id] ?? []));
      if (texts.size > 0) sizes.set(id, measureBadge(badge, texts));
    }
    elements.spots = placeLabels(
      labels.flatMap(({ component }) => {
        const name = elements.names.get(component.id);
        return name
          ? [labelToPlace(component, sizeOf(name), !dimmed.has(component.id), project)]
          : [];
      }),
      states.map((state) =>
        Object.fromEntries(
          Object.entries(state).flatMap(([id, text]) => {
            const size = sizes.get(id)?.get(text);
            return size ? [[id, size]] : [];
          }),
        ),
      ),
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
      const badge = elements.badges.get(component.id);
      if (badge && channel) {
        const current = badgeOf(channel);
        const text = channel.stageLabel || (current ? formatBadge(current) : "");
        const tone = channel.stageLabel ? "stage" : channel.status;
        if (badge.textContent !== text) badge.textContent = text;
        if (badge.dataset.tone !== tone) badge.dataset.tone = tone;
        badge.hidden = text === "";
      }

      const spot =
        elements.spots.get(component.id) ?? DEFAULT_SPOTS[component.labelPlacement ?? "above"];
      // Transforms do not affect layout, so reading the size only causes a reflow when a badge
      // has changed.
      const anchor = toScreen(labelAnchor(component, spot.anchor), camera, size);
      const [x, y] = labelCorner(spot, anchor, sizeOf(element), size.width);
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      element.style.alignItems =
        spot.anchor === "right" ? "flex-start" : spot.anchor === "left" ? "flex-end" : "center";
    }
  });
  return null;
}

/**
 * DOM layer for scene labels. Place it over the canvas, same size. Decorative for assistive
 * technology: the scene outline and the inspector carry the same information.
 */
export function LabelLayer({
  labels,
  elementsRef,
}: {
  labels: readonly SceneLabel[];
  elementsRef: RefObject<LabelElements>;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {labels.map(({ component, tone }) => (
        <span
          key={component.id}
          ref={(element) => {
            if (element) elementsRef.current.labels.set(component.id, element);
            else elementsRef.current.labels.delete(component.id);
          }}
          // Off-screen until the first frame positions it.
          style={{ transform: "translate3d(-9999px, 0, 0)" }}
          className="absolute top-0 left-0 flex w-max flex-col gap-1 whitespace-nowrap select-none"
        >
          <span
            ref={(element) => {
              if (element) elementsRef.current.badges.set(component.id, element);
              else elementsRef.current.badges.delete(component.id);
            }}
            hidden
            data-tone="none"
            className={cn(
              "w-max max-w-52 rounded-md bg-key px-2 py-1 text-center text-caption leading-[1.2] font-bold whitespace-normal text-on-key tabular-nums",
              "data-[tone=warning]:bg-badge-warning data-[tone=warning]:text-on-badge-warning",
              "data-[tone=error]:bg-badge-error data-[tone=error]:text-on-badge-error",
              "data-[tone=down]:bg-badge-error data-[tone=down]:text-on-badge-error",
            )}
          />
          <span
            ref={(element) => {
              if (element) elementsRef.current.names.set(component.id, element);
              else elementsRef.current.names.delete(component.id);
            }}
            className={cn(
              "rounded-sm px-1 text-caption transition-colors duration-200",
              tone === "selected"
                ? "bg-key font-bold text-on-key"
                : "[text-shadow:0_0_3px_var(--ink),0_0_6px_var(--ink)]",
              tone === "normal" && "font-bold text-paper",
              tone === "dimmed" && "text-graphite",
            )}
          >
            {component.label}
          </span>
        </span>
      ))}
    </div>
  );
}
