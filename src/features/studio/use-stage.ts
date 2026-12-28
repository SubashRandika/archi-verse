"use client";

import { type RefObject, useCallback, useMemo } from "react";
import type { LearningModule, ModuleStep } from "@/content/modules";
import type { PartLabel } from "@/engine/scene/label-layer";
import type { Rect } from "@/engine/scene/label-layout";
import { type CompiledTimeline, compileTimeline, labelStates } from "@/engine/timeline";
import type { LayoutPart, StatusBadge } from "@/lib/scene-spec";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { badgeText, badgeTexts, useModuleLabels } from "./module-labels";
import type { StudioSessionState } from "./session-store";
import { useStudioModule, useStudioSession } from "./studio-session";
import { allSteps, trackSteps } from "./tracks";

/** The step the visual window shows for a session state (none in explore mode). */
export function stageStep(
  learningModule: LearningModule,
  state: Pick<StudioSessionState, "mode" | "trackId" | "stepIndex">,
): ModuleStep | undefined {
  if (state.mode !== "guided") return undefined;
  return trackSteps(learningModule, state.trackId)[state.stepIndex];
}

export interface Stage<Part extends LayoutPart> {
  readonly learningModule: LearningModule;
  readonly compiled: CompiledTimeline;
  readonly step: ModuleStep | undefined;
  /** Parts outside the step's focus. */
  readonly dimmed: ReadonlySet<string>;
  /** Connections that packets use in the step. */
  readonly flowing: ReadonlySet<string>;
  readonly labels: readonly (PartLabel & { readonly component: Part })[];
  /** The badge texts of the step, for finding a place for every label. */
  readonly states: readonly Readonly<Record<string, string>>[];
  readonly formatBadge: (badge: StatusBadge) => string;
  /** The areas of the sign and the buttons that float over the canvas. */
  readonly controls: () => Rect[];
}

/** What the 3D scene and the 2D board both need to show the current step. */
export function useStage<Part extends LayoutPart>(
  parts: readonly Part[],
  canvasRef: RefObject<HTMLElement | null>,
): Stage<Part> {
  const learningModule = useStudioModule();
  const trackId = useStudioSession((session) => session.trackId);
  const stepIndex = useStudioSession((session) => session.stepIndex);
  const mode = useStudioSession((session) => session.mode);
  const selectedId = useStudioSession((session) => session.selectedId);
  const reducedMotion = useReducedMotion();

  const compiled = useMemo(
    () => compileTimeline(learningModule.layout, allSteps(learningModule), { reducedMotion }),
    [learningModule, reducedMotion],
  );

  const step = stageStep(learningModule, { mode, trackId, stepIndex });
  const dimmed = useMemo(() => {
    if (!step) return new Set<string>();
    const focus = new Set(step.scene.focus);
    return new Set(
      learningModule.layout.components.filter((c) => !focus.has(c.id)).map((c) => c.id),
    );
  }, [learningModule, step]);
  const flowing = useMemo(() => {
    const result = new Set<string>();
    for (const beat of step?.scene.beats ?? []) {
      if (beat.type === "packet") result.add(beat.connection);
    }
    return result;
  }, [step]);

  // Badge texts follow the learner's language; the timeline only holds badge references.
  const texts = useModuleLabels().badges;
  const formatBadge = useCallback((badge: StatusBadge) => badgeText(texts, badge), [texts]);

  const labels = useMemo(
    () =>
      parts
        .filter((component) => !component.decorative)
        .map((component) => {
          const tone: PartLabel["tone"] =
            component.id === selectedId
              ? "selected"
              : dimmed.has(component.id)
                ? "dimmed"
                : "normal";
          return { component, channel: compiled.channels.components[component.id], tone };
        }),
    [parts, compiled, selectedId, dimmed],
  );

  const states = useMemo(
    () => (step ? badgeTexts(labelStates(learningModule.layout, step.scene), texts) : [{}]),
    [learningModule, step, texts],
  );
  const controls = useCallback(() => {
    const canvas = canvasRef.current?.getBoundingClientRect();
    if (!canvas) return [];
    const floating =
      canvasRef.current?.parentElement?.querySelectorAll("[data-canvas-control]") ?? [];
    return [...floating].map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x: x - canvas.x, y: y - canvas.y, width, height };
    });
  }, [canvasRef]);

  return {
    learningModule,
    compiled,
    step,
    dimmed,
    flowing,
    labels,
    states,
    formatBadge,
    controls,
  };
}
