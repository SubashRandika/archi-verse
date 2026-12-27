"use client";

import { type Ref, useId } from "react";
import type { LocaleText } from "@/content/modules";
import type { StudioStrings } from "@/features/locale/strings";
import { CompletionToggle } from "@/features/progress/completion-toggle";
import { useCurrentConcept } from "@/features/studio/current-concept";
import { MAIN_TRACK } from "@/features/studio/session-store";
import {
  useCurrentStep,
  useStudioModule,
  useStudioSession,
} from "@/features/studio/studio-session";

/**
 * After the last step of the main path or of a scenario: the scenarios still to see, and
 * marking the concept complete or going back to the step the scenario branched from.
 */
export function WhatNext({
  ref,
  copy,
  strings: t,
}: {
  ref: Ref<HTMLElement>;
  copy: LocaleText;
  strings: StudioStrings;
}) {
  const { scenarios, steps } = useStudioModule();
  const { scenario } = useCurrentStep();
  const { concept } = useCurrentConcept();
  const switchTrack = useStudioSession((session) => session.switchTrack);
  const headingId = useId();
  // The scenarios after this one, then the ones before it.
  const position = scenarios.findIndex((candidate) => candidate.id === scenario?.id);
  const others = [...scenarios.slice(position + 1), ...scenarios.slice(0, Math.max(position, 0))];
  const next = scenario && scenarios[position + 1];

  return (
    <section
      ref={ref}
      aria-labelledby={headingId}
      className="flex flex-col gap-2 rounded-lg bg-well p-3.5"
    >
      <h3 id={headingId} className="text-ui font-bold text-paper">
        {scenario ? t.scenarioEndTitle : t.finishTitle}
      </h3>
      <p className="mb-1 text-caption text-graphite">
        {scenario ? t.scenarioEndText : t.finishText}
      </p>
      {others.map(({ id }) => {
        const title = copy.scenarios[id]?.title ?? id;
        return (
          <button
            key={id}
            type="button"
            aria-label={id === next?.id ? t.nextScenario(title) : t.tryScenario(title)}
            aria-describedby={`${headingId}-${id}`}
            onClick={() => switchTrack(id)}
            className="flex flex-col rounded-md bg-hull px-3 py-2.5 text-left transition-colors hover:bg-hull-hover"
          >
            <span className="text-ui font-semibold text-paper">{title}</span>
            <span id={`${headingId}-${id}`} className="text-caption text-graphite">
              {copy.scenarios[id]?.summary}
            </span>
          </button>
        );
      })}
      {scenario ? (
        <button
          type="button"
          onClick={() =>
            switchTrack(
              MAIN_TRACK,
              steps.findIndex((step) => step.id === scenario.branchesFromStepId),
            )
          }
          className="min-h-11 rounded-md bg-key px-3 text-left text-ui font-semibold text-on-key transition-opacity hover:opacity-90"
        >
          {t.backToMainPath}
        </button>
      ) : (
        <div className="mt-1 flex items-center justify-between gap-3">
          <p className="text-caption text-paper">{t.doneWithConcept}</p>
          <CompletionToggle conceptId={concept.id} />
        </div>
      )}
    </section>
  );
}
