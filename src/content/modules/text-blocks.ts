import type { CodeLanguage, ExplanationBlock, LevelExplanation, StepCopy } from "./types";

/** Small builders that keep module text files readable. Server-only, like the text itself. */

export const p = (text: string): ExplanationBlock => ({ type: "paragraph", text });

export const callout = (text: string): ExplanationBlock => ({ type: "callout", text });

type ListInput = string | [term: string, text: string];

/**
 * A list whose headings run into their sentence, so they're shown exactly as written:
 * `["A service", "lists methods."]` reads "A service lists methods."
 */
export const leadInList = (...items: ListInput[]): ExplanationBlock => ({
  type: "list",
  items: items.map((item) =>
    typeof item === "string" ? { text: item } : { term: item[0], text: item[1] },
  ),
});

/** Ends a heading with a colon, unless it already ends in punctuation. */
const withColon = (term: string) => (/[.,:;?!]$/.test(term) ? term : `${term}:`);

/**
 * A list whose headings stand apart from their text: `["Safe methods", "GET and HEAD."]` reads
 * "Safe methods: GET and HEAD."
 */
export const list = (...items: ListInput[]): ExplanationBlock =>
  leadInList(
    ...items.map((item): ListInput =>
      typeof item === "string" ? item : [withColon(item[0]), item[1]],
    ),
  );

export const code = (
  language: CodeLanguage,
  caption: string,
  lines: readonly string[],
): ExplanationBlock => ({ type: "code", language, caption, lines });

interface LevelInput {
  body: ExplanationBlock[];
  example: ExplanationBlock[];
}

const level = ({ body, example }: LevelInput): LevelExplanation => ({ body, example });

/** A step's copy: title, what to watch, then each level's body and example. */
export const step = (
  title: string,
  watch: string,
  beginner: LevelInput,
  advanced: LevelInput,
): StepCopy => ({
  title,
  watch,
  explanation: { beginner: level(beginner), advanced: level(advanced) },
});
