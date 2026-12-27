"use client";

import { Check } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useStrings } from "@/features/locale/use-strings";
import { cn } from "@/lib/utils";
import { useProgressStore } from "./progress-store";

interface CompletionToggleProps {
  conceptId: string;
  /** Shows only the icon in a narrow studio (the accessible name stays "Completed"). */
  compact?: boolean;
}

/**
 * Manual completion (Phase 0, Q3). A toggle button with a constant label, so its pressed
 * state is what changes — the accessible pattern for on/off buttons.
 */
export function CompletionToggle({ conceptId, compact = false }: CompletionToggleProps) {
  const completed = useProgressStore((state) => state.concepts[conceptId]?.status === "completed");
  const markCompleted = useProgressStore((state) => state.markCompleted);
  const markNotStarted = useProgressStore((state) => state.markNotStarted);
  const t = useStrings();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Toggle
            pressed={completed}
            onPressedChange={(pressed) =>
              pressed ? markCompleted(conceptId) : markNotStarted(conceptId)
            }
            aria-label={compact ? t.completed : undefined}
            className={cn(
              "h-10 gap-2 px-3 text-caption font-semibold aria-pressed:bg-transparent aria-pressed:hover:bg-muted",
              compact && "px-2.5 @[44rem]:px-3",
            )}
          />
        }
      >
        {/* Reads like a checkbox: empty circle when off, check when on. */}
        <span
          aria-hidden="true"
          className={cn(
            "grid size-5 shrink-0 place-items-center rounded-full border-2",
            completed ? "border-key bg-key text-on-key" : "border-graphite",
          )}
        >
          {completed && <Check className="size-3 stroke-[4]" />}
        </span>
        <span className={compact ? "hidden @[44rem]:inline" : undefined}>{t.completed}</span>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {completed ? t.markNotStarted : t.markCompleted}
      </TooltipContent>
    </Tooltip>
  );
}
