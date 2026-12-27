"use client";

import { useEffect, useMemo, useRef } from "react";
import type { LocaleText } from "@/content/modules";
import { badgeText } from "@/features/studio/module-labels";
import { useCurrentStep, useStudioSession } from "@/features/studio/studio-session";
import type { StatusTone } from "@/lib/scene-spec";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { currentMoment, splitMoments } from "./moments";
import { PartNames } from "./part-names";

const CHIP_TONES: Record<StatusTone, string> = {
  info: "text-paper",
  warning: "text-flow-warning",
  error: "text-flow-error",
  down: "text-flow-error",
};

/** What to watch in the scene, as stops on a line that fills in as the animation plays. */
export function WatchList({ watch, badges }: { watch: string; badges: LocaleText["badges"] }) {
  const { step } = useCurrentStep();
  const playing = useStudioSession((session) => session.playing);
  const complete = useStudioSession((session) => session.stepComplete);
  const badgesShown = useStudioSession((session) => session.badgesShown);
  const reducedMotion = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);

  const { moments, sequence } = useMemo(() => {
    const sequence: string[] = [];
    const tones = new Map<string, StatusTone>();
    for (const beat of step.scene.beats) {
      if (beat.type !== "status" || !beat.status?.badge) continue;
      const text = badgeText(badges, beat.status.badge);
      sequence.push(text);
      tones.set(text, beat.status.tone);
    }
    return { moments: splitMoments(watch, tones), sequence };
  }, [step, watch, badges]);

  const reached = currentMoment(moments, sequence.slice(0, badgesShown));
  // The first moment starts with the animation, before its badge shows.
  const current = complete ? moments.length : playing ? Math.max(reached, 0) : reached;

  // Follow the animation only while the list is on screen: never pull the reader away from
  // other text.
  useEffect(() => {
    const viewport = list.current?.closest("[data-slot=scroll-area-viewport]");
    if (!playing || current < 1 || !list.current || !viewport) return;
    const bounds = list.current.getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    if (bounds.top > view.bottom - 40 || bounds.bottom < view.top + 40) return;
    list.current.children[current]?.scrollIntoView({
      block: "nearest",
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [current, playing, reducedMotion]);

  return (
    <ol ref={list} className="flex flex-col">
      {moments.map((moment, index) => {
        const past = index < current;
        const now = index === current;
        return (
          <li
            key={index}
            aria-current={now ? "step" : undefined}
            data-when={past ? "past" : now ? "now" : "next"}
            className={cn(
              "relative py-1.5 pl-7 text-reading transition-colors",
              past || now ? "text-paper" : "text-graphite",
            )}
          >
            {index < moments.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-4.5 -bottom-4.5 left-1.75 w-1 transition-colors",
                  past ? "bg-key" : "bg-rule-strong",
                )}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-4.5 left-2.25 -translate-1/2 rounded-full border-key bg-hull",
                now ? "size-4.5 border-4" : "size-3 border-3",
                past && "bg-key",
                !past && !now && "border-rule-strong",
              )}
            />
            {moment.parts.map((part, key) =>
              part.tone ? (
                <span
                  key={key}
                  className={cn(
                    "inline-block rounded-sm bg-well px-1.75 text-caption font-semibold",
                    CHIP_TONES[part.tone],
                  )}
                >
                  {part.text}
                </span>
              ) : (
                <PartNames key={key} text={part.text} />
              ),
            )}
          </li>
        );
      })}
    </ol>
  );
}
