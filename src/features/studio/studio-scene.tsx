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
  SceneView,
} from "@/engine/scene";
import { PerfOverlay } from "@/engine/scene/perf-overlay";
import type { CompiledTimeline } from "@/engine/timeline";
import { useResolvedTheme } from "@/features/preferences/use-resolved-theme";
import type { SceneLayout } from "@/lib/scene-spec";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { StudioSessionState } from "./session-store";
import { framePadding } from "./step-frame";
import { stepBounds, stepFraming, stepWires, ZOOM_RANGE } from "./step-view";
import { useStudioSession, useStudioSessionStore } from "./studio-session";
import { stageStep, useStage } from "./use-stage";
import { useTimelineDriver } from "./use-timeline-driver";

const noSubscription = () => () => {};
const readPerfFlag = () => new URLSearchParams(window.location.search).has("perf");

export default function StudioScene({
  layout,
  onContextLost,
}: {
  layout: SceneLayout;
  onContextLost: () => void;
}) {
  const selectedId = useStudioSession((session) => session.selectedId);
  const hoveredId = useStudioSession((session) => session.hoveredId);
  const select = useStudioSession((session) => session.select);
  const hover = useStudioSession((session) => session.hover);
  const reducedMotion = useReducedMotion();
  const showPerf = useSyncExternalStore(noSubscription, readPerfFlag, () => false);
  const store = useStudioSessionStore();

  const stage = useRef<HTMLDivElement>(null);
  const { learningModule, compiled, step, dimmed, flowing, labels, states, formatBadge, controls } =
    useStage(layout.components, stage);

  const { components } = layout;
  const sceneBounds = useMemo(() => componentsBounds(components)!, [components]);
  /** What the camera should frame: the step's components in guided mode, everything otherwise. */
  const boundsFor = useCallback(
    (state: Pick<StudioSessionState, "mode" | "trackId" | "stepIndex">) =>
      stepBounds(layout, stageStep(learningModule, state)),
    [layout, learningModule],
  );
  const frame = useCallback(
    (size: { width: number; height: number }) => stepFraming(layout, step, size),
    [layout, step],
  );
  const wires = useMemo(() => stepWires(layout, step), [layout, step]);
  const theme = useResolvedTheme();
  const rig = useRef<CameraRigHandle>(null);
  const labelElements = useRef<LabelElements>(createLabelElements());
  const description = `Isometric 3D diagram of ${components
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
            layout={layout}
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
            states={states}
            frame={frame}
            controls={controls}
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
 * Drives the timeline and renders while it plays. A seek requests one frame. While a step
 * plays, the render loop keeps itself running by invalidating from inside `useFrame`.
 * Invalidating only from GSAP's own ticker would restart R3F's on-demand loop a frame late each
 * time and render every other frame (30 fps instead of 60, measured in Phase 4).
 */
function TimelineDriver({
  compiled,
  learningModule,
}: {
  compiled: CompiledTimeline;
  learningModule: LearningModule;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const controllerRef = useTimelineDriver(compiled, learningModule, invalidate);

  useFrame(() => {
    if (controllerRef.current?.isPlaying) invalidate();
  });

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
