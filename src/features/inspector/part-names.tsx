"use client";

import { type CSSProperties, Fragment } from "react";
import { useStudioModule, useStudioSession } from "@/features/studio/studio-session";
import type { SceneComponent } from "@/lib/scene-spec";
import { usePartButton } from "./part-selection";
import { splitNames } from "./split-names";

/** Text in which the names of the scene's parts are buttons, underlined in the part's colour. */
export function PartNames({ text }: { text: string }) {
  const { components } = useStudioModule().layout;
  const selectedId = useStudioSession((session) => session.selectedId);
  const byName = new Map(
    components
      // Inside a part's own view its name leads nowhere.
      .filter((component) => !component.decorative && component.id !== selectedId)
      .map((component) => [component.label, component]),
  );
  return splitNames(text, [...byName.keys()]).map((piece, index) => {
    const part = byName.get(piece);
    return part ? <PartName key={index} part={part} /> : <Fragment key={index}>{piece}</Fragment>;
  });
}

function PartName({ part }: { part: SceneComponent }) {
  return (
    <button
      type="button"
      {...usePartButton(part.id)}
      style={{ "--part": `var(--kind-${part.kind})` } as CSSProperties}
      className="rounded-sm text-left font-semibold text-paper underline decoration-(color:--part) decoration-3 underline-offset-3 transition-colors hover:bg-[color-mix(in_oklab,var(--part)_30%,transparent)]"
    >
      {part.label}
    </button>
  );
}
