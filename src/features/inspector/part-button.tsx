"use client";

import type { SceneComponent } from "@/lib/scene-spec";
import { PartPicture } from "./part-picture";
import { usePartButton } from "./part-selection";

/** A part as a button: its picture and its name. Opens the part's details. */
export function PartButton({ part }: { part: SceneComponent }) {
  return (
    <button
      type="button"
      data-part-button={part.id}
      {...usePartButton(part.id)}
      className="flex min-h-11 items-center gap-2 rounded-md bg-well py-1 pr-3 pl-1.5 text-left text-caption font-semibold text-paper transition-colors hover:bg-hull-hover"
    >
      <PartPicture kind={part.kind} className="size-8.5" />
      {part.label}
    </button>
  );
}
