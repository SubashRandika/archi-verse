"use client";

import { type RefObject, useEffect, useRef } from "react";
import type { LearningModule } from "@/content/modules";
import { type CompiledTimeline, TimelineController } from "@/engine/timeline";
import { usePreferencesStore } from "@/features/preferences/preferences-store";
import type { StudioSessionState } from "./session-store";
import { useStepProgress, useStudioSessionStore } from "./studio-session";
import { globalStepIndex, locateStep } from "./tracks";

/**
 * Keeps the GSAP timeline in step with the session store: seeks on navigation (or to a clean
 * scene in explore mode), plays and pauses with the session, follows the playback speed
 * preference, and reports the end of a step back to the store. `onFrame` runs after every
 * change of the timeline: the place to draw. Used by the 3D scene and by the 2D board.
 */
export function useTimelineDriver(
  compiled: CompiledTimeline,
  learningModule: LearningModule,
  onFrame: () => void,
): RefObject<TimelineController | null> {
  const store = useStudioSessionStore();
  const progress = useStepProgress();
  const controllerRef = useRef<TimelineController | null>(null);

  useEffect(() => {
    const controller = new TimelineController(compiled, {
      onUpdate: (_, stepProgress) => {
        progress.set(stepProgress);
        store.getState().showBadges(controller.badgesShown);
        onFrame();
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
  }, [compiled, learningModule, store, progress, onFrame]);

  return controllerRef;
}
