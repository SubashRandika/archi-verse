"use client";

import {
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { ModuleStep } from "@/content/modules";
import { useStrings } from "@/features/locale/use-strings";
import { useLayoutMode } from "@/features/shell/use-layout-mode";
import { useModuleLabels } from "@/features/studio/module-labels";
import { MAIN_TRACK } from "@/features/studio/session-store";
import {
  useCurrentStep,
  useStepProgress,
  useStudioModule,
  useStudioSession,
} from "@/features/studio/studio-session";
import { cn } from "@/lib/utils";
import { type BranchLayout, LINE_TOP, layoutLine, stopX, TITLE_GAP } from "./line-layout";

/** Before the first measurement: the map's width in a 1440 px window with both panels open. */
const INITIAL_WIDTH = 732;
/** Size of the bend where a branch leaves the line. */
const BEND = 14;
/** Height of the line in the simple form, which has no chapter names above it. */
const SIMPLE_TOP = 24;

type StopState = "past" | "now" | "next";

/**
 * The lesson as a railway line: steps are stops, chapters are zones, and every scenario is a
 * branch that leaves the line at the step where it starts. On a phone or a narrow studio it
 * becomes one line with the scenarios as buttons below it.
 *
 * The list of the path being played is always the one named "Timeline".
 */
export function LineMap() {
  const learningModule = useStudioModule();
  const { scenario, index, steps: trackSteps } = useCurrentStep();
  const complete = useStudioSession((session) => session.stepComplete);
  const goToStep = useStudioSession((session) => session.goToStep);
  const switchTrack = useStudioSession((session) => session.switchTrack);
  const labels = useModuleLabels();
  const t = useStrings();

  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(INITIAL_WIDTH);
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const mainSteps = learningModule.steps;
  // A phone held sideways has the width for branches, but not the height.
  const phone = useLayoutMode() === "mobile";
  const { unit, height, branches, narrow } = layoutLine(
    width,
    mainSteps.length,
    learningModule.scenarios.map((candidate) => ({
      id: candidate.id,
      from: mainSteps.findIndex((step) => step.id === candidate.branchesFromStepId),
      stepCount: candidate.steps.length,
      title: labels.scenarios[candidate.id]?.title ?? "",
    })),
  );
  const simple = narrow || phone;
  const active = branches.find((branch) => branch.id === scenario?.id);
  const isLast = index === trackSteps.length - 1;
  // One spacing for the main path and the scenarios, so the stops stay put between them.
  const spacing = simple
    ? (width - 2 * SIMPLE_TOP) / Math.max(mainSteps.length - 1, trackSteps.length - 1, 1)
    : unit;
  const x = (step: number) => stopX(spacing, step);

  const open = (trackId: string, step: number) => {
    if (trackId === (scenario?.id ?? MAIN_TRACK)) goToStep(step);
    else switchTrack(trackId, step);
  };
  const stopsOf = (
    trackId: string,
    steps: readonly ModuleStep[],
    place: (step: number) => { left: number; top: number },
    chapterOf?: (step: number) => ReactElement | null,
  ) => {
    const isCurrent = trackId === (scenario?.id ?? MAIN_TRACK);
    // On a branch, the main line has been travelled up to the stop the branch leaves from.
    const reached = isCurrent ? index : trackId === MAIN_TRACK && active ? active.from + 1 : 0;
    const listName =
      trackId === MAIN_TRACK ? t.mainPath : t.scenarioTitle(labels.scenarios[trackId]?.title ?? "");
    return (
      <ol aria-label={isCurrent ? t.timeline : listName}>
        {steps.map((step, i) => (
          <li key={step.id}>
            {chapterOf?.(i)}
            <Stop
              number={i + 1}
              title={labels.steps[step.id] ?? step.id}
              state={i < reached ? "past" : isCurrent && i === index ? "now" : "next"}
              branch={trackId !== MAIN_TRACK}
              arriving={isCurrent && i === index && isLast}
              complete={complete}
              unit={spacing}
              style={place(i)}
              onClick={() => open(trackId, i)}
            />
          </li>
        ))}
      </ol>
    );
  };

  if (simple) {
    return (
      <div ref={box}>
        <div className="relative" style={{ height: 2 * SIMPLE_TOP }}>
          <Rails width={width} height={2 * SIMPLE_TOP}>
            <path
              className={scenario ? "stroke-flow-error/45" : "stroke-rule-strong"}
              d={`M${x(0)} ${SIMPLE_TOP}H${x(trackSteps.length - 1)}`}
            />
            <path
              className={scenario ? "stroke-flow-error" : "stroke-key"}
              d={`M${x(0)} ${SIMPLE_TOP}H${x(index)}`}
            />
          </Rails>
          {!isLast && (
            <Playhead
              branch={Boolean(scenario)}
              style={{ left: x(index), top: SIMPLE_TOP, width: spacing }}
            />
          )}
          {stopsOf(scenario?.id ?? MAIN_TRACK, trackSteps, (step) => ({
            left: x(step),
            top: SIMPLE_TOP,
          }))}
        </div>
        <ul className="flex flex-wrap gap-2 pt-1 pb-2">
          <li>
            {/* Back to the stop the scenario left from. */}
            <button
              type="button"
              aria-current={active ? undefined : "true"}
              onClick={() => active && switchTrack(MAIN_TRACK, active.from)}
              className="min-h-10 rounded-md bg-well px-3 py-1.5 text-caption font-bold text-paper hover:bg-hull-hover aria-current:underline aria-current:underline-offset-3"
            >
              {t.mainPath}
            </button>
          </li>
          {learningModule.scenarios.map((candidate) => (
            <li key={candidate.id} className="min-w-0">
              <ScenarioButton
                id={candidate.id}
                active={candidate.id === scenario?.id}
                className="min-h-10 rounded-md bg-well px-3 py-1.5 hover:bg-hull-hover"
              />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const fork = (branch: BranchLayout, to: number) =>
    `M${x(branch.from)} ${LINE_TOP}V${branch.y - BEND}L${x(branch.from) + BEND} ${branch.y}H${to}`;
  const at = active ? active.from + 1 + index : index;
  const chapterStarts = learningModule.chapters.map((chapter) =>
    mainSteps.findIndex((step) => step.chapterId === chapter.id),
  );

  return (
    <div ref={box} className="relative" style={{ height }}>
      <Rails width={width} height={height}>
        {branches.map((branch) => (
          <path
            key={branch.id}
            className="stroke-flow-error/45"
            d={fork(branch, x(branch.from + branch.stepCount))}
          />
        ))}
        <path
          className="stroke-rule-strong"
          d={`M${x(0)} ${LINE_TOP}H${x(mainSteps.length - 1)}`}
        />
        <path
          className="stroke-key"
          d={`M${x(0)} ${LINE_TOP}H${x(active ? active.from : index)}`}
        />
        {active && <path className="stroke-flow-error" d={fork(active, x(at))} />}
      </Rails>
      {!isLast && (
        <Playhead
          branch={Boolean(active)}
          style={{ left: x(at), top: active?.y ?? LINE_TOP, width: unit }}
        />
      )}

      {stopsOf(
        MAIN_TRACK,
        mainSteps,
        (step) => ({ left: x(step), top: LINE_TOP }),
        (step) => {
          const chapter = chapterStarts.indexOf(step);
          if (chapter < 0) return null;
          const end = chapterStarts[chapter + 1];
          const here = !active && index >= step && (end === undefined || index < end);
          return (
            <span
              className={cn(
                "absolute top-0 truncate text-label font-bold",
                here ? "text-paper" : "text-graphite",
              )}
              style={{
                left: x(step) - 12,
                width: end === undefined ? width - x(step) + 12 : (end - step) * unit - 8,
              }}
            >
              {labels.chapters[learningModule.chapters[chapter]!.id]}
            </span>
          );
        },
      )}

      {branches.map((branch) => {
        const titleX = x(branch.from + branch.stepCount) + TITLE_GAP;
        return (
          <div key={branch.id}>
            {stopsOf(
              branch.id,
              learningModule.scenarios.find((candidate) => candidate.id === branch.id)!.steps,
              (step) => ({ left: x(branch.from + 1 + step), top: branch.y }),
            )}
            <div
              className="absolute flex -translate-y-1/2"
              style={{ left: titleX, top: branch.y, maxWidth: width - titleX }}
            >
              <ScenarioButton
                id={branch.id}
                active={branch === active}
                className="line-clamp-2 rounded-sm px-1 hover:underline hover:underline-offset-3"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Rails({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      className="pointer-events-none absolute inset-0 fill-none"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
    </svg>
  );
}

/** Starts a scenario from its first step. */
function ScenarioButton({
  id,
  active,
  className,
}: {
  id: string;
  active: boolean;
  className: string;
}) {
  const switchTrack = useStudioSession((session) => session.switchTrack);
  const labels = useModuleLabels();
  const t = useStrings();
  const { title = id, summary } = labels.scenarios[id] ?? {};
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={t.scenarioButton(title)}
            aria-current={active ? "true" : undefined}
            onClick={() => switchTrack(id)}
            className={cn(
              "text-left text-caption leading-[1.15] font-bold text-flow-error aria-current:underline aria-current:underline-offset-3",
              className,
            )}
          />
        }
      >
        {title}
      </TooltipTrigger>
      {summary && <TooltipContent side="top">{summary}</TooltipContent>}
    </Tooltip>
  );
}

interface StopProps {
  number: number;
  title: string;
  state: StopState;
  branch: boolean;
  /** The current stop is the last one: the playhead fills the stop itself. */
  arriving: boolean;
  complete: boolean;
  unit: number;
  style: { left: number; top: number };
  onClick: () => void;
}

function Stop({
  number,
  title,
  state,
  branch,
  arriving,
  complete,
  unit,
  style,
  onClick,
}: StopProps) {
  const t = useStrings();
  const filled = state === "past" || (arriving && complete);
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={t.stepLabel(number, title)}
            aria-current={state === "now" ? "step" : undefined}
            onClick={onClick}
            className="group absolute grid h-9 -translate-1/2 place-items-center"
            style={{ ...style, width: Math.min(40, Math.max(unit, 24)) }}
          />
        }
      >
        <span
          className={cn(
            "relative grid place-items-center overflow-hidden rounded-full border-3 bg-hull text-label leading-none font-bold text-paper tabular-nums transition-transform duration-200",
            branch ? "size-4.5 border-flow-error" : "size-6 border-rule-strong",
            state === "now" ? "scale-[1.35]" : "group-hover:scale-115",
            !branch && state !== "next" && "border-key",
            filled && (branch ? "bg-flow-error" : "bg-key text-on-key"),
          )}
        >
          {arriving && (
            <Playhead branch={branch} inside style={{ left: 0, top: 0, width: "100%" }} />
          )}
          {!branch && <span className="relative">{number}</span>}
        </span>
      </TooltipTrigger>
      <TooltipContent side="top">{title}</TooltipContent>
    </Tooltip>
  );
}

/** The part of the way to the next stop (or, at the last stop, of the stop) already played. */
function Playhead({
  branch,
  inside = false,
  style,
}: {
  branch: boolean;
  inside?: boolean;
  style: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute",
        inside ? "h-full opacity-40" : "h-1.5 -translate-y-1/2",
      )}
      style={style}
    >
      <StepProgress className={branch ? "bg-flow-error" : "bg-key"} />
    </span>
  );
}

/**
 * Follows the playhead through the progress channel, writing a transform directly: no React
 * render per frame.
 */
function StepProgress({ className }: { className: string }) {
  const progress = useStepProgress();
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const apply = (value: number) => {
      if (fill.current) fill.current.style.transform = `scaleX(${value})`;
    };
    apply(progress.get());
    return progress.subscribe(apply);
  }, [progress]);
  return (
    <span
      ref={fill}
      data-testid="step-progress"
      className={cn("absolute inset-0 origin-left", className)}
      style={{ transform: "scaleX(0)" }}
    />
  );
}
