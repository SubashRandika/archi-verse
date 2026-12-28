"use client";

/*
 * The 2D board of a learning module (ADR-0013). Loaded lazily (next/dynamic) by `StudioStage`:
 * the entry point of the board chunk, which has no 3D code in it.
 */
import { Scan } from "lucide-react";
import { useCallback, useMemo, useRef } from "react";
import { IconButton } from "@/components/icon-button";
import { BoardView, type BoardViewHandle } from "@/engine/board/board-view";
import { useStrings } from "@/features/locale/use-strings";
import { useResolvedTheme } from "@/features/preferences/use-resolved-theme";
import type { BoardLayout } from "@/lib/scene-spec";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { boardPadding, framedParts } from "./step-frame";
import { useStudioSession, useStudioSessionStore } from "./studio-session";
import { useStage } from "./use-stage";
import { useTimelineDriver } from "./use-timeline-driver";

export default function StudioBoard({ layout }: { layout: BoardLayout }) {
  const selectedId = useStudioSession((session) => session.selectedId);
  const hoveredId = useStudioSession((session) => session.hoveredId);
  const seekCount = useStudioSession((session) => session.seekCount);
  const select = useStudioSession((session) => session.select);
  const hover = useStudioSession((session) => session.hover);
  const store = useStudioSessionStore();
  const reducedMotion = useReducedMotion();
  const theme = useResolvedTheme();
  const t = useStrings();

  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<BoardViewHandle>(null);
  const { learningModule, compiled, step, ...shown } = useStage(layout.components, stage);
  const frame = useMemo(
    () => framedParts(layout.components, step).map((part) => part.box),
    [layout, step],
  );
  const draw = useCallback(() => board.current?.draw(), []);
  useTimelineDriver(compiled, learningModule, draw);

  return (
    <div ref={stage} className="absolute inset-0 bg-ink" data-scene-stage="">
      <BoardView
        ref={board}
        layout={layout}
        channels={compiled.channels}
        theme={theme}
        dimmed={shown.dimmed}
        flowing={shown.flowing}
        labels={shown.labels}
        states={shown.states}
        formatBadge={shown.formatBadge}
        controls={shown.controls}
        selectedId={selectedId}
        hoveredId={hoveredId}
        resting={!step}
        smooth={!reducedMotion}
        frame={frame}
        arrival={seekCount}
        padding={boardPadding}
        description={`Diagram of ${layout.components.map((part) => part.label).join(", ")}.`}
        lensLabel={t.lens}
        onSelect={(id) => select(id === selectedId ? null : id)}
        onHover={hover}
        onInspectMessage={(messageId) => {
          store.getState().pause();
          store.getState().inspectMessage(messageId);
        }}
        onLensGrab={() => store.getState().pause()}
      />
      <div data-canvas-control="" className="absolute right-3 bottom-3 z-20">
        <IconButton
          label="Reset view"
          icon={<Scan />}
          tooltipSide="left"
          className="bg-hull text-graphite hover:text-paper"
          onClick={() => board.current?.reset()}
        />
      </div>
    </div>
  );
}
