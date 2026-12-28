import type { Beat, StatusBadge, StepScene } from "@/lib/scene-spec";
import type { TimelineLayout } from "./compile";

/** What stands above the names at one moment: a badge, or the label of the busy stage. */
export type LabelState = Readonly<Record<string, StatusBadge | string>>;

/** False when the next beat starts at once, so nothing shown now is ever seen. */
function takesTime(beat: Beat): boolean {
  if (beat.type === "packet") return beat.next !== 0;
  return beat.type !== "status" && beat.type !== "link" && beat.type !== "look";
}

/**
 * Every set of badges a step shows, in order, without playing it. The scene uses it to give
 * each label a place that works for the whole step. Badges that change at the same instant
 * count once: only time-taking beats show what is there.
 */
export function labelStates(layout: TimelineLayout, scene: StepScene): LabelState[] {
  let badges: Record<string, StatusBadge> = {};
  for (const [id, status] of Object.entries(scene.initial?.status ?? {})) {
    if (status?.badge) badges[id] = status.badge;
  }
  const states: LabelState[] = [badges];
  for (const beat of scene.beats) {
    if (beat.type === "status") {
      const { [beat.component]: _, ...others } = badges;
      badges = beat.status?.badge ? { ...others, [beat.component]: beat.status.badge } : others;
    } else if (beat.type === "process" && beat.stage) {
      const stage = layout.components
        .find((component) => component.id === beat.component)
        ?.stages?.find((candidate) => candidate.id === beat.stage);
      states.push({ ...badges, [beat.component]: stage?.label ?? beat.stage });
    } else if (takesTime(beat) && states.at(-1) !== badges) {
      states.push(badges);
    }
  }
  return [...states, badges];
}
