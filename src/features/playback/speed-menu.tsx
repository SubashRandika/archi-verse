"use client";

import { type LazyMenuProps, useLazyMenuState } from "@/components/lazy-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PLAYBACK_SPEEDS, type PlaybackSpeed } from "@/features/preferences/preferences-store";
import { formatSpeed } from "./format";

export interface SpeedMenuProps {
  speed: PlaybackSpeed;
  onChange: (speed: PlaybackSpeed) => void;
}

/** Loaded on first use (see `lazyMenu`). */
export function SpeedMenu({
  speed,
  onChange,
  trigger,
  defaultOpen,
}: SpeedMenuProps & LazyMenuProps) {
  const { open, onOpenChange, triggerRef } = useLazyMenuState(defaultOpen);
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger ref={triggerRef} render={trigger} />
      <DropdownMenuContent side="top" align="end" className="w-28">
        <DropdownMenuRadioGroup
          value={speed}
          onValueChange={(value) => onChange(value as PlaybackSpeed)}
        >
          {PLAYBACK_SPEEDS.map((option) => (
            <DropdownMenuRadioItem
              key={option}
              value={option}
              closeOnClick
              className="tabular-nums"
            >
              {formatSpeed(option)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
