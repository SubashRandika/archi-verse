"use client";

import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { IconButton } from "@/components/icon-button";
import { lazyMenu } from "@/components/lazy-menu";
import { Button } from "@/components/ui/button";
import { useLocale, useStrings } from "@/features/locale/use-strings";
import { usePreferencesStore } from "@/features/preferences/preferences-store";
import { useModuleLabels } from "@/features/studio/module-labels";
import { useCurrentStep, useStudioSession } from "@/features/studio/studio-session";
import { formatSpeed } from "./format";
import { LineMap } from "./line-map";

const SpeedMenu = lazyMenu(() => import("./speed-menu").then((menu) => menu.SpeedMenu));

/**
 * Playback controls under the canvas: transport, where the learner is, speed, and the lesson
 * map. Drives the studio session; the scene's GSAP timeline follows it (ADR-0003).
 */
export function PlaybackDock() {
  const { step, chapterId, scenario, index, count } = useCurrentStep();
  const playing = useStudioSession((session) => session.playing);
  const stepComplete = useStudioSession((session) => session.stepComplete);
  const togglePlaying = useStudioSession((session) => session.togglePlaying);
  const previousStep = useStudioSession((session) => session.previousStep);
  const nextStep = useStudioSession((session) => session.nextStep);
  const restart = useStudioSession((session) => session.restart);
  const speed = usePreferencesStore((state) => state.playbackSpeed);
  const setSpeed = usePreferencesStore((state) => state.setPlaybackSpeed);
  const t = useStrings();
  const locale = useLocale();
  const labels = useModuleLabels();
  const title = labels.steps[step.id] ?? step.id;
  const isLast = index === count - 1;
  const playLabel = playing ? t.pause : stepComplete && isLast ? t.replayStep : t.play;

  return (
    <section
      aria-label={t.playbackControls}
      lang={locale}
      className="@container shrink-0 bg-hull px-4.5 pt-3 pb-1.5"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 @lg:flex-nowrap">
        <div className="flex shrink-0 items-center gap-1">
          <IconButton
            label={t.restart}
            icon={<RotateCcw />}
            tooltipSide="top"
            className="text-graphite hover:text-paper"
            onClick={restart}
          />
          <IconButton
            label={t.previousStep}
            icon={<SkipBack />}
            tooltipSide="top"
            className="text-graphite hover:text-paper"
            disabled={index === 0}
            onClick={previousStep}
          />
          <IconButton
            label={playLabel}
            icon={playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
            tooltipSide="top"
            variant="default"
            className="mx-1 size-13 rounded-full [&_svg]:size-5.5!"
            onClick={togglePlaying}
          />
          <IconButton
            label={t.nextStep}
            icon={<SkipForward />}
            tooltipSide="top"
            className="text-graphite hover:text-paper"
            disabled={isLast}
            onClick={nextStep}
          />
        </div>

        <div className="order-first min-w-0 basis-full @lg:order-none @lg:flex-1 @lg:basis-0">
          <p aria-hidden="true" className="truncate text-reading leading-6 font-bold text-paper">
            {title}
          </p>
          <p className="truncate text-label text-graphite">
            <span className="tabular-nums">{t.stepOf(index + 1, count)}</span>
            {", "}
            {scenario ? labels.scenarios[scenario.id]?.title : labels.chapters[chapterId]}
          </p>
          {/* Announces each step change, e.g. "Step 5 of 12: Authentication". */}
          <span className="sr-only" aria-live="polite">
            {`${t.stepOf(index + 1, count)}: ${title}`}
          </span>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1 text-label text-graphite">
          <span aria-hidden="true">{t.speed}</span>
          <SpeedMenu
            trigger={
              <Button
                variant="ghost"
                aria-label={t.speedButton(formatSpeed(speed))}
                className="h-10 px-2.5 text-caption font-bold text-paper tabular-nums"
              >
                {formatSpeed(speed)}
              </Button>
            }
            speed={speed}
            onChange={setSpeed}
          />
        </div>
      </div>
      <LineMap />
    </section>
  );
}
