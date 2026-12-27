"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

interface SegmentedProps<T extends string> {
  /** Accessible name of the group. */
  label: string;
  value: T;
  options: readonly { readonly value: T; readonly label: string; readonly lang?: string }[];
  onChange: (value: T) => void;
  className?: string;
}

/** One choice out of a few, always visible: language, explanation level, learning mode. */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: SegmentedProps<T>) {
  return (
    <ToggleGroup
      aria-label={label}
      spacing={0}
      value={[value]}
      onValueChange={(next) => {
        // Pressing the chosen option again would clear it; keep the choice instead.
        if (next[0]) onChange(next[0] as T);
      }}
      className={cn("rounded-lg bg-well p-[3px]", className)}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          lang={option.lang}
          className="h-8.5 rounded-md! px-3! text-caption font-semibold"
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
