"use client";

import dynamic from "next/dynamic";
import { lazy, Suspense, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { isWebGLAvailable } from "@/engine/scene/webgl";
import { useStrings } from "@/features/locale/use-strings";
import { useResolvedTheme } from "@/features/preferences/use-resolved-theme";
import { isBoard, type SceneLayout } from "@/lib/scene-spec";
import { useCurrentStep, useStudioModule, useStudioSessionStore } from "./studio-session";

function SceneLoading() {
  const t = useStrings();
  return (
    <p
      role="status"
      className="absolute inset-0 grid place-items-center text-caption text-graphite"
    >
      {t.loadingScene}
    </p>
  );
}

// The 3D chunk (three.js, React Three Fiber, GSAP) loads only here, after the page is usable.
const StudioScene = dynamic(() => import("./studio-scene"), {
  ssr: false,
  loading: SceneLoading,
});

// The 2D board loads only for lessons that use it, and needs no 3D code (ADR-0013).
const StudioBoard = dynamic(() => import("./studio-board"), {
  ssr: false,
  loading: SceneLoading,
});

// The fallback drawing is only needed without WebGL, so it loads only then.
const IsometricDrawing = lazy(() =>
  import("@/engine/static/isometric-drawing").then((m) => ({ default: m.IsometricDrawing })),
);

const noSubscription = () => () => {};

/** The visual window of the studio: a 3D scene or a 2D board, whichever the lesson uses. */
export function StudioStage() {
  const { layout } = useStudioModule();
  return isBoard(layout) ? <StudioBoard layout={layout} /> : <SceneStage layout={layout} />;
}

/**
 * The interactive 3D scene when WebGL works, otherwise a static isometric drawing (and the same
 * steps, explanations and controls).
 */
function SceneStage({ layout }: { layout: SceneLayout }) {
  const webgl = useSyncExternalStore(noSubscription, isWebGLAvailable, () => null);
  const [contextLost, setContextLost] = useState(false);
  const handleContextLost = useCallback(() => setContextLost(true), []);

  if (webgl === null) return <SceneLoading />;
  if (!webgl || contextLost)
    return <StaticStage layout={layout} reason={contextLost ? "lost" : "unsupported"} />;
  return <StudioScene layout={layout} onContextLost={handleContextLost} />;
}

function StaticStage({ layout, reason }: { layout: SceneLayout; reason: "unsupported" | "lost" }) {
  const store = useStudioSessionStore();
  const { step } = useCurrentStep();
  const t = useStrings();
  const theme = useResolvedTheme();
  const parts = layout.components
    .filter((component) => !component.decorative)
    .map((component) => component.label)
    .join(", ");

  // Without a timeline there is nothing to play: a step "plays" instantly to its end state.
  useEffect(() => {
    const finishPlayback = () => {
      const { playing, stepIndex, completeStep } = store.getState();
      if (playing) completeStep(stepIndex);
    };
    finishPlayback();
    return store.subscribe(finishPlayback);
  }, [store]);

  return (
    <>
      <div className="absolute inset-x-0 top-28 bottom-14 flex items-center justify-center px-6 @xl:top-18">
        <Suspense fallback={null}>
          <IsometricDrawing
            layout={layout}
            theme={theme}
            focus={step.scene.focus}
            used={step.scene.beats.flatMap((beat) =>
              "connection" in beat ? [beat.connection] : [],
            )}
            label={t.staticDrawing(parts)}
            className="h-full max-h-136 w-full max-w-240"
          />
        </Suspense>
      </div>
      <p
        role="note"
        className="absolute bottom-3 left-1/2 z-20 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-md bg-hull px-3 py-1.5 text-center text-caption text-graphite"
      >
        {reason === "lost" ? t.webglLost : t.noWebgl}
      </p>
    </>
  );
}
