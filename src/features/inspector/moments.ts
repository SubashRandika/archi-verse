import type { StatusTone } from "@/lib/scene-spec";

/*
 * The "Watch in the scene" text as a list of moments that light up as the scene plays.
 *
 * The text quotes what the scene shows (“401”), and the scene reports which badges have
 * appeared, so the quotes are the link between the two: no timings in the content.
 */

export interface Moment {
  /** The moment's text; a part with a `tone` is a badge of the scene. */
  readonly parts: readonly { readonly text: string; readonly tone?: StatusTone }[];
  readonly badges: readonly string[];
}

/** Splits into sentences, except inside quotes and brackets (“Paid. Thanks!”). */
function sentences(text: string): string[] {
  const result: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text[i]!;
    if (char === "“" || char === "(") depth++;
    else if (char === "”" || char === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0 && /[.!?]/.test(char) && /\s/.test(text[i + 1] ?? " ")) {
      result.push(text.slice(start, i + 1).trim());
      start = i + 1;
    }
  }
  const rest = text.slice(start).trim();
  return rest ? [...result, rest] : result;
}

function toMoment(text: string, tones: ReadonlyMap<string, StatusTone>): Moment {
  const parts: { text: string; tone?: StatusTone }[] = [];
  const badges: string[] = [];
  let last = 0;
  // A badge is drawn as a chip, so its quotes (and brackets around it alone) are not needed.
  for (const match of text.matchAll(/\(“([^”]+)”\)|“([^”]+)”/g)) {
    const badge = match[1] ?? match[2]!;
    const tone = tones.get(badge);
    if (!tone) continue;
    parts.push({ text: text.slice(last, match.index) }, { text: badge, tone });
    badges.push(badge);
    last = match.index + match[0].length;
  }
  parts.push({ text: text.slice(last) });
  // A full stop alone after a chip would hang in the air.
  return { parts: parts.filter((part) => part.tone || !/^[.\s]*$/.test(part.text)), badges };
}

/** `tones`: the step's badges by their text. */
export function splitMoments(watch: string, tones: ReadonlyMap<string, StatusTone>): Moment[] {
  const moments: Moment[] = [];
  let pending = "";
  for (const sentence of sentences(watch)) {
    pending = pending ? `${pending} ${sentence}` : sentence;
    const moment = toMoment(pending, tones);
    // A sentence without a badge belongs to the moment before the next badge appears.
    if (moment.badges.length === 0) continue;
    moments.push(moment);
    pending = "";
  }
  if (pending) moments.push(toMoment(pending, tones));
  return moments;
}

/** The moment the scene has reached, given the badges shown so far; -1 before the first. */
export function currentMoment(moments: readonly Moment[], shown: readonly string[]): number {
  let current = -1;
  // Walk forward only: the same badge may appear in more than one moment.
  for (const badge of shown) {
    const next = moments.findIndex(
      (moment, index) => index >= current && moment.badges.includes(badge),
    );
    if (next !== -1) current = next;
  }
  return current;
}
