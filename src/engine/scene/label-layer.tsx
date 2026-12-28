"use client";

/*
 * The labels over the visual window: a part's name and its badge. Plain DOM without three.js,
 * so the 3D scene and the 2D board share it.
 */
import type { RefObject } from "react";
import type { StatusBadge } from "@/lib/scene-spec";
import { cn } from "@/lib/utils";
import { badgeOf, type ComponentChannel } from "../timeline";
import { labelCorner, type LabelSpot, type TextSize } from "./label-layout";

export interface PartLabel {
  readonly component: { readonly id: string; readonly label: string };
  readonly tone: "normal" | "dimmed" | "selected";
  /** Per-frame state: its badge (status or busy stage) is shown over the name. */
  readonly channel?: ComponentChannel;
}

/** Shared between the DOM layer and the code that moves it, all by component id. */
export interface LabelElements {
  readonly labels: Map<string, HTMLElement>;
  readonly badges: Map<string, HTMLElement>;
  readonly names: Map<string, HTMLElement>;
  /** Where each label sits in the current step (`placeLabels`). */
  spots: ReadonlyMap<string, LabelSpot>;
}

export function createLabelElements(): LabelElements {
  return { labels: new Map(), badges: new Map(), names: new Map(), spots: new Map() };
}

export const sizeOf = (element: HTMLElement): TextSize => ({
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

/** The sizes of the badges at each moment of a step, by component id. */
export function measureStates(
  elements: LabelElements,
  states: readonly Readonly<Record<string, string>>[],
): Record<string, TextSize>[] {
  const sizes = new Map<string, Map<string, TextSize>>();
  for (const [id, badge] of elements.badges) {
    const texts = new Set(states.flatMap((state) => state[id] ?? []));
    if (texts.size > 0) sizes.set(id, measureBadge(badge, texts));
  }
  return states.map((state) =>
    Object.fromEntries(
      Object.entries(state).flatMap(([id, text]) => {
        const size = sizes.get(id)?.get(text);
        return size ? [[id, size]] : [];
      }),
    ),
  );
}

/** Shows what the timeline says on a part's badge. */
export function updateBadge(
  badge: HTMLElement | undefined,
  channel: ComponentChannel | undefined,
  formatBadge: (badge: StatusBadge) => string,
) {
  if (!badge || !channel) return;
  const current = badgeOf(channel);
  const text = channel.stageLabel || (current ? formatBadge(current) : "");
  const tone = channel.stageLabel ? "stage" : channel.status;
  if (badge.textContent !== text) badge.textContent = text;
  if (badge.dataset.tone !== tone) badge.dataset.tone = tone;
  badge.hidden = text === "";
}

/** Moves a label to its spot at `anchor`, a point of the part on the screen. */
export function moveLabel(
  element: HTMLElement,
  spot: LabelSpot,
  anchor: readonly [x: number, y: number],
  viewWidth: number,
) {
  // Transforms do not affect layout, so reading the size only causes a reflow when a badge
  // has changed.
  const [x, y] = labelCorner(spot, anchor, sizeOf(element), viewWidth);
  element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  element.style.alignItems =
    spot.anchor === "right" ? "flex-start" : spot.anchor === "left" ? "flex-end" : "center";
}

/**
 * DOM layer for scene labels. Place it over the canvas, same size. Decorative for assistive
 * technology: the scene outline and the inspector carry the same information.
 */
export function LabelLayer({
  labels,
  elementsRef,
}: {
  labels: readonly PartLabel[];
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
