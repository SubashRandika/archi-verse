"use client";

/*
 * The interactive 3D scene of a learning module. Loaded lazily (next/dynamic) by
 * `StudioStage`: this file is the entry point of the 3D chunk (three.js, R3F, GSAP), which
 * never ships to pages without a module.
 */
import { useFrame, useThree } from "@react-three/fiber";
import { Scan } from "lucide-react";
import {
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { IconButton } from "@/components/icon-button";
import type { LearningModule } from "@/content/modules";
import { type Bounds, componentsBounds } from "@/engine/primitives";
import {
  CameraRig,
  type CameraRigHandle,
  createLabelElements,
  LabelLayer,
  type LabelElements,
  LabelPlacer,
  LabelProjector,
  SceneCanvas,
  type SceneLabel,
  SceneView,
} from "@/engine/scene";
import { PerfOverlay } from "@/engine/scene/perf-overlay";
import {
  type CompiledTimeline,
  compileTimeline,
  labelStates,
  TimelineController,
} from "@/engine/timeline";
import { usePreferencesStore } from "@/features/preferences/preferences-store";
import { useResolvedTheme } from "@/features/preferences/use-resolved-theme";
import type { StatusBadge } from "@/lib/scene-spec";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { StudioSessionState } from "./session-store";
import {
  useStepProgress,
  useStudioModule,
  useStudioSession,
  useStudioSessionStore,
} from "./studio-session";
import { badgeText, useModuleLabels } from "./module-labels";
import {
  badgeTexts,
  framePadding,
  stepBounds,
  stepFraming,
  stepWires,
  ZOOM_RANGE,
} from "./step-view";
import { allSteps, globalStepIndex, locateStep, trackSteps } from "./tracks";

const noSubscription = () => () => {};
const readPerfFlag = () => new URLSearchParams(window.location.search).has("perf");

/** The step the scene shows for a session state (none in explore mode). */
function sceneStep(
  learningModule: LearningModule,
  state: Pick<StudioSessionState, "mode" | "trackId" | "stepIndex">,
) {
  if (state.mode !== "guided") return undefined;
  return trackSteps(learningModule, state.trackId)[state.stepIndex];
}

export default function StudioScene({ onContextLost }: { onContextLost: () => void }) {
  const learningModule = useStudioModule();
  const trackId = useStudioSession((session) => session.trackId);
  const stepIndex = useStudioSession((session) => session.stepIndex);
  const mode = useStudioSession((session) => session.mode);
  const selectedId = useStudioSession((session) => session.selectedId);
  const hoveredId = useStudioSession((session) => session.hoveredId);
  const select = useStudioSession((session) => session.select);
  const hover = useStudioSession((session) => session.hover);
  const reducedMotion = useReducedMotion();
  const showPerf = useSyncExternalStore(noSubscription, readPerfFlag, () => false);
  const store = useStudioSessionStore();

  const compiled = useMemo(
    () => compileTimeline(learningModule.layout, allSteps(learningModule), { reducedMotion }),
    [learningModule, reducedMotion],
  );

  const step = sceneStep(learningModule, { mode, trackId, stepIndex });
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

  const labels = useMemo<SceneLabel[]>(
    () =>
      learningModule.layout.components
        .filter((component) => !component.decorative)
        .map((component) => ({
          component,
          channel: compiled.channels.components[component.id],
          tone:
            component.id === selectedId
              ? "selected"
              : dimmed.has(component.id)
                ? "dimmed"
                : "normal",
        })),
    [learningModule, compiled, selectedId, dimmed],
  );

  const { components } = learningModule.layout;
  const sceneBounds = useMemo(() => componentsBounds(components)!, [components]);
  /** What the camera should frame: the step's components in guided mode, everything otherwise. */
  const boundsFor = useCallback(
    (state: Pick<StudioSessionState, "mode" | "trackId" | "stepIndex">) =>
      stepBounds(learningModule.layout, sceneStep(learningModule, state)),
    [learningModule],
  );
  const stage = useRef<HTMLDivElement>(null);
  /** The badge texts of the step, for finding a place for every label. */
  const stepBadges = useMemo(
    () => (step ? badgeTexts(labelStates(learningModule.layout, step.scene), texts) : [{}]),
    [learningModule, step, texts],
  );
  const frame = useCallback(
    (size: { width: number; height: number }) => stepFraming(learningModule.layout, step, size),
    [learningModule, step],
  );
  const wires = useMemo(() => stepWires(learningModule.layout, step), [learningModule, step]);
  /** The sign and the buttons that float over the canvas. */
  const canvasControls = useCallback(() => {
    const canvas = stage.current?.getBoundingClientRect();
    if (!canvas) return [];
    const controls = stage.current?.parentElement?.querySelectorAll("[data-canvas-control]") ?? [];
    return [...controls].map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x: x - canvas.x, y: y - canvas.y, width, height };
    });
  }, []);

  const theme = useResolvedTheme();
  const rig = useRef<CameraRigHandle>(null);
  const labelElements = useRef<LabelElements>(createLabelElements());
  const description = `Isometric 3D diagram of ${learningModule.layout.components
    .filter((c) => !c.decorative)
    .map((c) => c.label)
    .join(", ")}.`;

  return (
    <div ref={stage} className="absolute inset-0 bg-ink" data-scene-stage="">
      <div role="img" aria-label={description} className="absolute inset-0">
        <SceneCanvas
          onPointerMissed={() => select(null)}
          onContextLost={onContextLost}
          statsRef={stage}
          theme={theme}
        >
          <SceneView
            layout={learningModule.layout}
            channels={compiled.channels}
            dimmed={dimmed}
            flowing={flowing}
            selectedId={selectedId}
            hoveredId={hoveredId}
            smooth={!reducedMotion}
            onSelect={(id) => select(id === selectedId ? null : id)}
            onHover={hover}
            onInspectMessage={(messageId) => {
              store.getState().pause();
              store.getState().inspectMessage(messageId);
            }}
          />
          <CameraRig
            ref={rig}
            sceneBounds={sceneBounds}
            padding={framePadding}
            zoomRange={ZOOM_RANGE}
          />
          <CameraDirector rig={rig} boundsFor={boundsFor} animate={!reducedMotion} />
          <TimelineDriver compiled={compiled} learningModule={learningModule} />
          <LabelPlacer
            labels={labels}
            dimmed={dimmed}
            elementsRef={labelElements}
            states={stepBadges}
            frame={frame}
            controls={canvasControls}
            wires={wires}
          />
          <LabelProjector labels={labels} elementsRef={labelElements} formatBadge={formatBadge} />
        </SceneCanvas>
      </div>
      <LabelLayer labels={labels} elementsRef={labelElements} />

      <div data-canvas-control="" className="absolute right-3 bottom-3 z-20">
        <IconButton
          label="Reset view"
          icon={<Scan />}
          tooltipSide="left"
          className="bg-hull text-graphite hover:text-paper"
          onClick={() => rig.current?.frame(boundsFor(store.getState()), !reducedMotion)}
        />
      </div>
      {showPerf && <PerfOverlay statsRef={stage} />}
    </div>
  );
}

/**
 * Keeps the GSAP timeline in step with the session store: seeks on navigation (or to a clean
 * scene in explore mode), plays and pauses with the session, follows the playback speed
 * preference, and reports the end of a step back to the store.
 *
 * Rendering: a seek requests one frame. While a step plays, the render loop keeps itself
 * running by invalidating from inside `useFrame`. Invalidating only from GSAP's own ticker
 * would restart R3F's on-demand loop a frame late each time and render every other frame
 * (30 fps instead of 60, measured in Phase 4).
 */
function TimelineDriver({
  compiled,
  learningModule,
}: {
  compiled: CompiledTimeline;
  learningModule: LearningModule;
}) {
  const store = useStudioSessionStore();
  const progress = useStepProgress();
  const invalidate = useThree((state) => state.invalidate);
  const controllerRef = useRef<TimelineController | null>(null);

  useFrame(() => {
    if (controllerRef.current?.isPlaying) invalidate();
  });

  useEffect(() => {
    const controller = new TimelineController(compiled, {
      onUpdate: (_, stepProgress) => {
        progress.set(stepProgress);
        store.getState().showBadges(controller.badgesShown);
        invalidate();
      },
      onStepEnd: (globalIndex) => {
        const { trackId, index } = locateStep(learningModule, globalIndex);
        const state = store.getState();
        if (state.trackId === trackId) state.completeStep(index);
      },
    });
    controller.setSpeed(usePreferencesStore.getState().playbackSpeed);
    controllerRef.current = controller;

    const sync = (state: StudioSessionState, previous?: StudioSessionState) => {
      const moved =
        !previous ||
        state.seekCount !== previous.seekCount ||
        state.trackId !== previous.trackId ||
        state.mode !== previous.mode;
      if (moved) {
        // Explore shows the clean scene: the start of the timeline, before any beat.
        controller.seek(
          state.mode === "guided"
            ? globalStepIndex(learningModule, state.trackId, state.stepIndex)
            : 0,
        );
      }
      const shouldPlay = state.playing && state.mode === "guided";
      if (shouldPlay && !controller.isPlaying) {
        // A finished step cannot play further: tell the store, which stops playback.
        if (!controller.play()) store.getState().completeStep(state.stepIndex);
      } else if (!shouldPlay && controller.isPlaying) {
        controller.pause();
      }
    };
    sync(store.getState());
    const unsubscribeSession = store.subscribe(sync);
    const unsubscribeSpeed = usePreferencesStore.subscribe((state) =>
      controller.setSpeed(state.playbackSpeed),
    );
    return () => {
      unsubscribeSession();
      unsubscribeSpeed();
      controller.dispose();
      controllerRef.current = null;
    };
  }, [compiled, learningModule, store, progress, invalidate]);

  return null;
}

/** Frames the current step (or the whole scene) on load, on navigation and on resize. */
function CameraDirector({
  rig,
  boundsFor,
  animate,
}: {
  rig: RefObject<CameraRigHandle | null>;
  boundsFor: (state: StudioSessionState) => Bounds[];
  animate: boolean;
}) {
  const store = useStudioSessionStore();
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);

  useEffect(
    () =>
      store.subscribe((state, previous) => {
        if (
          state.seekCount !== previous.seekCount ||
          state.stepIndex !== previous.stepIndex ||
          state.trackId !== previous.trackId ||
          state.mode !== previous.mode
        ) {
          rig.current?.frame(boundsFor(state), animate);
        }
      }),
    [store, rig, boundsFor, animate],
  );

  // First frame, and whenever the plate is resized (panels, window): fit without animating.
  useEffect(() => {
    if (width > 0 && height > 0) rig.current?.frame(boundsFor(store.getState()), false);
  }, [width, height, store, rig, boundsFor]);

  return null;
}
